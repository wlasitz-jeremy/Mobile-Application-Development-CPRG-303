// File: _layout.tsx
// Folder: app/

import { Stack, useRouter, useSegments } from "expo-router";
import { PropsWithChildren, useEffect } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { AuthProvider, useAuth } from "../../context/AuthContext";

// Wraps the app and redirects users based on login state and current route
function AuthGuard({ children }: PropsWithChildren) {
  // Pull session and loading flag from the auth context
  const { session, isLoading } = useAuth();

  // Current route segments used to detect protected or public screens
  const segments = useSegments();

  // Router instance for programmatic navigation
  const router = useRouter();

  // Redirect between public and protected routes whenever auth state changes
  useEffect(() => {
    // Skip redirects while auth state is still loading
    if (isLoading) return;

    // True when the user is inside the protected tab group
    const inTabGroup = segments[0] === "(tab)";

    // True when the user is on a public login or signup screen
    const inPublicAuthScreen =
      segments[0] === "login" || segments[0] === "signup";

    // Send unauthenticated users away from protected screens
    if (!session && inTabGroup) router.replace("/login");
    // Send authenticated users away from public auth screens
    else if (session && inPublicAuthScreen) router.replace("/(tab)/home");
  }, [session, isLoading, segments, router]);

  // Show a spinner while auth state is being resolved
  if (isLoading)
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  // Render children once auth state is ready
  return <>{children}</>;
}

// Root layout that provides auth context and sets up the navigation stack
export default function RootLayout() {
  return (
    <AuthProvider>
      <AuthGuard>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="login" />
          <Stack.Screen name="signup" />
          <Stack.Screen name="(tab)" />
        </Stack>
      </AuthGuard>
    </AuthProvider>
  );
}

// Styles for the full-screen loading view
const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f8fafc",
  },
});
