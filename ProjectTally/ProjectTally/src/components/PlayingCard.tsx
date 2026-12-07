import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { Card } from "../constants/cardDeck";

type Props = {
  card: Card;
};
const CARD_WIDTH = 87;
const CARD_HEIGHT = 136;
export default function PlayingCard({ card }: Props) {
  const window = useWindowDimensions();
  const heightFromWidth =
    ((window.width - 40) * 0.34 * CARD_HEIGHT) / CARD_WIDTH;
  const height = Math.max(
    CARD_HEIGHT,
    Math.min(heightFromWidth, window.height * 0.24),
  );
  const width = (height * CARD_WIDTH) / CARD_HEIGHT;
  const scale = width / CARD_WIDTH;
  const sizeStyle = { width, height };
  const suitColor = card.color === "Red" ? "#d62828" : "#444444";
  const textStyle = { color: suitColor, fontSize: 40 * scale };

  return (
    <View
      style={[styles.card, sizeStyle]}
      accessible
      accessibilityLabel={`${card.rank} ${card.suit}`}
    >
      <Text style={[styles.cardText, textStyle]}>{card.rank}</Text>
      <Text style={[styles.cardText, textStyle]}>{card.suit}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#d9d9d9",
    borderRadius: 4,
    boxShadow: "0px 6px 8px rgba(0, 0, 0, 0.35)",
  },
  cardText: {
    fontWeight: "bold",
  },
});
