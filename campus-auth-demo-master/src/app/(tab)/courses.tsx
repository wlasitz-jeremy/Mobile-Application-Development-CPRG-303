// File: courses.tsx
// Folder: app/(tab)/

import { StyleSheet, Text, View } from "react-native";
// Protected Courses screen shown only to signed-in users
export default function CoursesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Courses</Text>
      <Text>This protected page is available after sign-in.</Text>
    </View>
  );
}
// Styles for the courses screen layout and text
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  title: { fontSize: 28, fontWeight: "700", marginBottom: 8 },
});
