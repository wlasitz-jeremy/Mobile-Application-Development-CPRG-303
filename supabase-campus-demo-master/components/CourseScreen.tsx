// React hooks we use:
//  - useCallback: memoize a function so its identity stays stable between renders
//  - useEffect:   run side effects (data fetch, subscriptions) after render
//  - useRef:      hold a mutable value that doesn't trigger re-renders
//  - useState:    component state that DOES trigger re-renders when changed
import { useCallback, useEffect, useRef, useState } from "react";

import {
  ActivityIndicator,  
  FlatList,  
  Pressable, 
  RefreshControl, // pull-to-refresh spinner for FlatList
  StyleSheet, 
  Text, 
  View, 
} from "react-native";

import type { User } from "@supabase/supabase-js";
// ^ Type-only import — gives us the Supabase User type without bundling code.

import { getEnrolledCourses } from "../lib/db"; // our own data-fetch helper
import { supabase } from "../lib/supabase"; // configured Supabase client
import type { EnrolledCourse } from "../types/database"; // shape of one course row

// `user` is passed in by a parent (e.g. the signed-in user from Supabase auth).
// We use user.id to filter data and user.email to display in the header.
export default function CoursesScreen({ user }: { user: User }) {
  // ----- State -----
  // courses:     the list we render. Starts empty, filled after fetch.
  // loading:     true during the FIRST load — shows a full-screen spinner.
  // refreshing:  true during pull-to-refresh — shows the small list spinner.
  //              Keeping these separate avoids flashing the whole screen away
  //              when the user just pulls down.
  // error:       a message to show in a red banner when a fetch fails.
  const [courses, setCourses] = useState<EnrolledCourse[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ----- The loader -----
  // useCallback memoizes this function so it only changes when user.id changes.
  // That stability matters because we later put this function into a useEffect
  // dependency-adjacent position (via a ref) and into event handlers.
  const loadCourses = useCallback(
    async (isRefresh = false) => {
      try {
        setError(null); // clear previous error before retrying
        // Choose which spinner to show:
        //  - pull-to-refresh → refreshing spinner
        //  - first load      → full-screen spinner
        isRefresh ? setRefreshing(true) : setLoading(true);

        // Hit the DB layer. `getEnrolledCourses` handles the 3-table join
        // (enrollments → courses → attendance, or similar) and returns rows.
        const result = await getEnrolledCourses(user.id);
        setCourses(result);
      } catch (e) {
        // Normalize any thrown error to a user-friendly message.
        setError(e instanceof Error ? e.message : "Could not load courses");
      } finally {
        // Always turn off both spinners, success or failure.
        setLoading(false);
        setRefreshing(false);
      }
    },
    [user.id], // ← rebuild this function only when the user changes
  );

  // ----- The "latest function" ref pattern -----
  // Why not just call `loadCourses` inside the realtime callback below?
  // Because that callback is created ONCE when the effect runs. If we closed
  // over `loadCourses` directly, the callback would keep calling the OLD
  // version forever (stale closure).
  // Solution: store the current function in a ref, and have the callback call
  // `loadCoursesRef.current()`. The ref always points to the newest version.
  const loadCoursesRef = useRef(loadCourses);
  useEffect(() => {
    loadCoursesRef.current = loadCourses; // update ref whenever function changes
  }, [loadCourses]);

  // ----- Initial load + realtime subscription -----
  useEffect(() => {
    loadCourses(); // fetch once on mount (and when user.id changes)

    // Subscribe to Postgres changes on the `enrollments` table, filtered to
    // this user. Whenever a row is INSERTed/UPDATEd/DELETEd for this user,
    // the callback fires and we re-fetch the list.
    const channel = supabase
      .channel(`enrollments-${user.id}`) // unique channel name per user
      .on(
        "postgres_changes",
        {
          event: "*", // listen to insert, update, and delete
          schema: "public", // database schema
          table: "enrollments", // table to watch
          filter: `user_id=eq.${user.id}`, // only this user's rows
        },
        () => loadCoursesRef.current(), // ← always calls latest loader
      )
      .subscribe();

    // Cleanup: when the component unmounts (or user.id changes), unsubscribe.
    // Skipping this would leak channels and keep firing after unmount.
    return () => {
      supabase.removeChannel(channel);
    };
  }, [user.id]); // re-run only when the user changes

  // ----- Initial-load spinner -----
  // Show a full-screen spinner only if we're loading AND have nothing to show.
  // If we already have cached courses, we prefer showing them (avoids a
  // jarring blank screen) — the RefreshControl handles the "still loading" hint.
  if (loading && courses.length === 0)
    return <ActivityIndicator size="large" color="#2563EB" />;

  // ----- Main render -----
  return (
    <View style={styles.container}>
      {/* Header: title + email on the left, sign-out on the right */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>My Courses</Text>
          <Text style={styles.email}>{user.email}</Text>
        </View>
        {/* Calling signOut directly is fine here — Supabase stores the session
            and the parent app (listening to auth state) will navigate away. */}
        <Pressable onPress={() => supabase.auth.signOut()}>
          <Text style={styles.signOut}>Sign Out</Text>
        </Pressable>
      </View>

      {/* Error banner — only rendered when error is non-null */}
      {error ? <Text style={styles.error}>{error}</Text> : null}

      {/* The list. FlatList virtualizes rows, so it stays fast with long lists. */}
      <FlatList
        data={courses}
        // keyExtractor: stable unique key per row → helps React reuse rows.
        // We use enrollmentId (not courseId) because a user could theoretically
        // have multiple enrollment rows pointing at the same course.
        keyExtractor={(item) => item.enrollmentId}
        // Pull-to-refresh: `refreshing` controls the spinner, `onRefresh`
        // fires the loader with isRefresh=true.
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => loadCourses(true)}
          />
        }
        // Shown when the list is empty (and not loading) — clearer than blank.
        ListEmptyComponent={
          <Text style={styles.empty}>
            No enrollment rows were found for this user.
          </Text>
        }
        renderItem={({ item }) => {
          // Compute attendance percentage safely — guard against divide-by-zero
          // when a course has no attendance records yet.
          const percent =
            item.attendanceTotal > 0
              ? Math.round(
                  (item.attendanceAttended / item.attendanceTotal) * 100,
                )
              : 0;

          return (
            <View style={styles.card}>
              <Text style={styles.code}>{item.code}</Text>
              <Text style={styles.courseTitle}>{item.title}</Text>
              <Text>{item.instructor}</Text>
              {/* Use `??` so null/undefined falls back to a friendly label
                  (unlike `||`, `??` won't replace legitimate falsy values). */}
              <Text style={styles.meta}>
                Grade: {item.grade ?? "Not posted"} | Attendance: {percent}%
              </Text>
              <Text style={styles.meta}>
                {item.schedule ?? "Schedule TBA"} | {item.room ?? "Room TBA"}
              </Text>
            </View>
          );
        }}
      />
    </View>
  );
}

// ----- Styles -----
// Registered once via StyleSheet.create; components reference them by ID.
const styles = StyleSheet.create({
  container: { flex: 1, width: "100%", padding: 20 },
  // Header row: title on the left, sign-out on the right.
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },
  title: { fontSize: 28, fontWeight: "700", color: "#111827" },
  email: { color: "#6B7280" },
  signOut: { color: "#DC2626", fontWeight: "700" }, // red to signal destructive
  // Course card look — white fill, light border, rounded corners.
  card: {
    backgroundColor: "white",
    borderRadius: 14,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  code: {
    color: "#2563EB",
    fontWeight: "700",
  }, // blue course code
  courseTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginVertical: 4,
  },
  meta: {
    color: "#4B5563",
    marginTop: 6,
  },
  // Error banner — red text on light red background.
  error: {
    color: "#B91C1C",
    backgroundColor: "#FEE2E2",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  empty: {
    textAlign: "center",
    color: "#6B7280",
    marginTop: 40,
  },
});
