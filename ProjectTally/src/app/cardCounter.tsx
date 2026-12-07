import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Footer from "../components/Footer";
import Header from "../components/Header";

export default function CardCounter() {
  const [count, setCount] = useState(0);

  return (
    <SafeAreaView style={styles.screen}>
      <Header pageTitle="Card Counter" />
      <View style={styles.content}>
        <View style={styles.countBox} accessibilityLiveRegion="polite">
          <Text style={styles.countNumber}>{count}</Text>
          <Text style={styles.countLabel}>Current Count</Text>
        </View>

        <View style={styles.buttonRow}>
          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.countButton,
              pressed && styles.pressed,
            ]}
            onPress={() => setCount((current) => current - 1)}
          >
            <Text style={styles.countButtonValue}>-1</Text>
            <Text style={styles.countButtonText}>For Cards</Text>
            <Text style={styles.countButtonText}>10, J, Q, K, A</Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.countButton,
              pressed && styles.pressed,
            ]}
            onPress={() => setCount((current) => current + 1)}
          >
            <Text style={[styles.countButtonValue, styles.plus]}>+1</Text>
            <Text style={[styles.countButtonText, styles.plus]}>For Cards</Text>
            <Text style={[styles.countButtonText, styles.plus]}>
              2, 3, 4, 5, 6
            </Text>
          </Pressable>
        </View>

        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.resetButton,
            pressed && styles.pressed,
          ]}
          onPress={() => setCount(0)}
        >
          <Text style={styles.resetText}>Reset Count</Text>
        </Pressable>
      </View>
      <Footer />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: "#235014",
  },
  content: {
    flex: 1,
    width: "100%",
    alignItems: "center",
    justifyContent: "space-evenly",
  },
  resetButton: {
    width: "46%",
    height: 55,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: "#990000",
  },
  resetText: {
    fontFamily: "BigShoulders",
    fontSize: 21,
    color: "#ffffff",
  },
  pressed: {
    transform: [{ scale: 0.95 }],
  },
  countBox: {
    width: "100%",
    height: 195,
    alignItems: "center",
    justifyContent: "space-evenly",
    borderRadius: 20,
    backgroundColor: "#1f3320",
  },
  countNumber: {
    fontFamily: "BigShoulders",
    fontSize: 82,
    color: "#f5c400",
  },
  countLabel: {
    fontFamily: "BigShoulders",
    fontSize: 40,
    color: "#f5c400",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 15,
    width: "100%",
  },
  countButton: {
    flex: 1,
    height: 106,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    borderRadius: 14,
    backgroundColor: "#d9d9d9",
  },
  countButtonValue: {
    fontFamily: "BigShoulders",
    fontSize: 35,
    lineHeight: 38,
    color: "#444444",
  },
  countButtonText: {
    fontFamily: "BigShoulders",
    fontSize: 21,
    lineHeight: 24,
    color: "#444444",
  },

  plus: {
    color: "#e8131a",
  },
});
