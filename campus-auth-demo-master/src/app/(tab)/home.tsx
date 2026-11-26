// File: home.tsx
// Folder: app/(tab)/

import { StyleSheet, Text, View } from "react-native";
import { useAuth } from "../../../context/AuthContext";
// Home screen that greets the signed-in user with their account details
export default function HomeScreen() {
  // Pull the current user from the auth context
  const { user } = useAuth();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus Hub</Text>
      <Text style={styles.caption}>Signed in as</Text>
      {/* Shows the user's email if available */}
      {user?.email && <Text style={styles.email}>{user.email}</Text>}
      <Text style={styles.id}>User ID: {user?.id}</Text>
    </View>
  );
}
// Styles for the home screen layout and text
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#f8fafc",
  },
  title: { fontSize: 30, fontWeight: "700", color: "#0f172a" },
  caption: { marginTop: 16, color: "#64748b" },
  email: { marginTop: 4, fontSize: 18, fontWeight: "700", color: "#2563eb" },
  id: { marginTop: 10, color: "#94a3b8", textAlign: "center" },
});
