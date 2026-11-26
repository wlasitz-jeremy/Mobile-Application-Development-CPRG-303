// File: index.tsx
// Folder: app/(tab)/settings/

import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useAuth } from "../../../../context/AuthContext";
// Settings screen that lets the user sign out of their account
export default function SettingsScreen() {
  // Sign-out function from the auth context
  const { signOut } = useAuth();
  // Holds any sign-out error message
  const [error, setError] = useState<string | null>(null);
  // Tracks whether a sign-out request is in progress
  const [isSigningOut, setIsSigningOut] = useState(false);
  // Signs the user out and captures any error
  const handleSignOut = async () => {
    try {
      setError(null);
      setIsSigningOut(true);
      await signOut();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Sign out failed.");
      setIsSigningOut(false);
    }
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      {/* Shows the sign-out error if present */}
      {error && <Text style={styles.error}>{error}</Text>}
      {/* Sign-out button disabled while the request is in flight */}
      <Pressable
        style={styles.button}
        disabled={isSigningOut}
        onPress={handleSignOut}
      >
        {isSigningOut ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Sign Out</Text>
        )}
      </Pressable>
    </View>
  );
}
// Styles for the settings screen layout and components
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#f8fafc",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 24,
  },
  error: { color: "#b91c1c", marginBottom: 12 },
  button: {
    backgroundColor: "#dc2626",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: { color: "white", fontWeight: "700" },
});
