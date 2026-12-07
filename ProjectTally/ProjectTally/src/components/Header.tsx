import { Image, StyleSheet, Text, View } from "react-native";

type Props = {
  pageTitle: string;
};
export default function Header({ pageTitle }: Props) {
  const titleLines = pageTitle.split(" ").join("\n");

  return (
    <View style={styles.header}>
      <View style={styles.side}>
        <Image
          source={require("@/assets/HeaderImages/Cards.png")}
          style={styles.cards}
        />
      </View>
      <Text style={styles.headertext} accessibilityRole="header">
        {titleLines}
      </Text>
      <View style={[styles.side, styles.rightSide]}>
        <Image
          source={require("@/assets/HeaderImages/Chips.png")}
          style={styles.chips}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    height: 104,
  },
  side: {
    width: 105,
    alignItems: "flex-start",
  },
  rightSide: {
    alignItems: "flex-end",
  },
  headertext: {
    flex: 1,
    textAlign: "center",
    fontFamily: "BigShoulders",
    fontSize: 40,
    lineHeight: 52,
    color: "#f5c400",
  },
  cards: {
    width: 117,
    height: 102,
    marginLeft: -12,
  },
  chips: {
    width: 86,
    height: 74,
    marginRight: -6,
  },
});
