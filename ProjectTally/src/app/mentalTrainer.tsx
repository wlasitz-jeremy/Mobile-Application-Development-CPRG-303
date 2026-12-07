import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Footer from "../components/Footer";
import Header from "../components/Header";
import PlayingCard from "../components/PlayingCard";
import { Card, cardDeck } from "../constants/cardDeck";

const shuffleDeck = (): Card[] => {
  const shuffledDeck = [...cardDeck];
  for (let i = shuffledDeck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = shuffledDeck[i];
    shuffledDeck[i] = shuffledDeck[j];
    shuffledDeck[j] = temp;
  }
  return shuffledDeck;
};

export default function MentalTrainer() {
  const [deck, setDeck] = useState<Card[]>(shuffleDeck);
  const [cardNumber, setCardNumber] = useState(1);
  const [card, setCard] = useState<Card>(() => deck[0]);
  const [runningCount, setRunningCount] = useState(() => deck[0].value);
  const [showCount, setShowCount] = useState(false);

  const dealNextCard = () => {
    let currentDeck = deck;
    let position = cardNumber;
    if (position >= currentDeck.length) {
      currentDeck = shuffleDeck();
      position = 0;
      setDeck(currentDeck);
    }
    const nextCard = currentDeck[position];
    setCard(nextCard);
    setCardNumber(position + 1);
    setRunningCount((count) => count + nextCard.value);
  };

  const resetTrainer = () => {
    const newDeck = shuffleDeck();
    setDeck(newDeck);
    setCardNumber(1);
    setCard(newDeck[0]);
    setRunningCount(newDeck[0].value);
    setShowCount(false);
  };

  return (
    <SafeAreaView style={styles.screen}>
      <Header pageTitle="Mental Trainer" />
      <View style={styles.content}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            showCount ? `Count is ${runningCount}. Tap to hide.` : "Show count"
          }
          onPress={() => setShowCount((shown) => !shown)}
          style={({ pressed }) => [
            styles.showCountBox,
            pressed && styles.pressed,
          ]}
        >
          {showCount ? (
            <>
              <Text style={styles.showCountText}>Count: {runningCount}</Text>
              <Text style={styles.hintText}>Tap to hide</Text>
            </>
          ) : (
            <Text style={styles.showCountText}>Show Count</Text>
          )}
        </Pressable>

        <PlayingCard card={card} />

        <Pressable
          accessibilityRole="button"
          onPress={dealNextCard}
          style={({ pressed }) => [
            styles.dealButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.dealText}>Deal Next</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          onPress={resetTrainer}
          style={({ pressed }) => [
            styles.resetButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.resetText}>Reset Trainer</Text>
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
  showCountBox: {
    width: "100%",
    height: 88,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
    backgroundColor: "#1f3320",
  },
  showCountText: {
    fontFamily: "BigShoulders",
    fontSize: 34,
    color: "#f5c400",
  },
  hintText: {
    fontFamily: "BigShoulders",
    fontSize: 16,
    color: "#f5c400",
    opacity: 0.8,
  },
  dealButton: {
    width: "46%",
    height: 56,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: "#d9d9d9",
  },
  dealText: {
    fontFamily: "BigShoulders",
    fontSize: 22,
    color: "#000000",
  },
});
