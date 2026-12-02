import { useEffect, useState } from "react";

// StatusBar controls the top status bar; StyleSheet creates the style object below
import { StatusBar, StyleSheet } from "react-native";

// Provides safe-area insets so content avoids notches/home indicators
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

// Session type describes the Supabase auth session (user + tokens)
import type { Session } from "@supabase/supabase-js";
import AuthForm from "./components/AuthForm";
import CoursesScreen from "./components/CourseScreen";
import { supabase } from "./lib/supabase";

export default function App() {
  // Holds the current Supabase session; null = not signed in
  const [session, setSession] = useState<Session | null>(null);

  // Sets up auth state tracking once on mount
  useEffect(() => {
    // Fetches any existing (persisted) session on first load
    supabase.auth.getSession().then(({ data }) => setSession(data.session));

    // Subscribes to future sign-in / sign-out / token-refresh events
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, nextSession) => setSession(nextSession),
    );
    // Cleanup: unsubscribes when the component unmounts to avoid leaks
    return () => listener.subscription.unsubscribe();
  }, []);

  return (
    // Provides safe-area values to all children
    <SafeAreaProvider>
      {/* Applies the safe-area padding to the whole screen */}
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />
        {/* If a user is signed in show the courses screen, otherwise the auth form */}
        {session?.user ? <CoursesScreen user={session.user} /> : <AuthForm />}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // Fill the entire screen
    backgroundColor: "#F3F4F6", // Light gray background
    alignItems: "center", // Center children horizontally
    justifyContent: "center", // Center children vertically
  },
});
