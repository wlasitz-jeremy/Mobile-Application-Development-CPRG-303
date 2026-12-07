import { usePathname, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

const tabs = [
  { label: "Counter", path: "/cardCounter" },
  { label: "Count\nTrainer", path: "/countTrainer" },
  { label: "Mental\nTrainer", path: "/mentalTrainer" },
] as const;

// Footer component for the ProjectTally app with tabs for Counter, Count Trainer, and Mental Trainer
export default function Footer() {
  // Initialize the router and pathname hook to navigate between screens and display the current screen's tab as active via styling
  const router = useRouter();
  const pathname = usePathname();

  return (
    <View style={styles.nav}>
      {tabs.map((tab) => {
        const isCurrent = pathname === tab.path;
        return (
          <Pressable
            key={tab.path}
            accessibilityRole="button"
            accessibilityState={{ selected: isCurrent }}
            onPress={() => {
              // Replacing a screen with itself would reset its count/score, so skip it.
              if (!isCurrent) router.replace(tab.path);
            }}
            style={({ pressed }) => [
              styles.tab,
              isCurrent && styles.currentTab,
              pressed && styles.pressed,
            ]}
          >
            <Text style={[styles.tabText, isCurrent && styles.currentTabText]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  // button:active { transform: scale(0.95) } from styles.css
  pressed: {
    transform: [{ scale: 0.95 }],
  },
  // .nav
  nav: {
    flexDirection: "row",
    gap: 10,
    width: "100%",
  },
  // .nav a
  tab: {
    flex: 1,
    height: 55,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
    borderRadius: 14,
    backgroundColor: "#fbf5f3",
  },
  // .nav a.current
  currentTab: {
    backgroundColor: "#3d3d3d",
  },
  tabText: {
    fontFamily: "Bitcount",
    fontSize: 15,
    lineHeight: 17,
    textAlign: "center",
    color: "#333333",
  },
  currentTabText: {
    color: "#ffffff",
  },
});
