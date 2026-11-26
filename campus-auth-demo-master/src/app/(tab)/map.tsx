// File: map.tsx
// Folder: app/(tab)/

import { StyleSheet, Text, View } from "react-native";
// Protected Map screen shown only to signed-in users
export default function MapScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}> Protected Map Page</Text>
      <Text>Secured Map Content</Text>
    </View>
  );
}
// Styles for the map screen layout and text
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  title: { fontSize: 28, fontWeight: "700", marginBottom: 8 },
});
