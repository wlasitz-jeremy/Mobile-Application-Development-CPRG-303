// File: index.tsx
// Folder: app/

import { Redirect } from "expo-router";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { useAuth } from "../../context/AuthContext";

// Entry screen that redirects users based on their auth session
export default function IndexScreen() {
  // Pull session and loading flag from the auth context
  const { session, isLoading } = useAuth();
  // Show a spinner while the auth state is still loading
  if (isLoading)
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  // Redirect to home if signed in, otherwise to login
  return <Redirect href={session ? "/(tab)/home" : "/login"} />;
}

// Styles for the full-screen loading view
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f8fafc",
  },
});