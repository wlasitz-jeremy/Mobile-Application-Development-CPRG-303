import { usePathname, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

const tabs = [
  { label: "Counter", path: "/cardCounter" },
  { label: "Count\nTrainer", path: "/countTrainer" },
  { label: "Mental\nTrainer", path: "/mentalTrainer" },
] as const;

export default function Footer() {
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
  pressed: {
    transform: [{ scale: 0.95 }],
  },
  nav: {
    flexDirection: "row",
    gap: 10,
    width: "100%",
  },
  tab: {
    flex: 1,
    height: 55,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
    borderRadius: 14,
    backgroundColor: "#fbf5f3",
  },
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
