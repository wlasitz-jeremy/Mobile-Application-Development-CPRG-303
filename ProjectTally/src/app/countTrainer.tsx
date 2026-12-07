import { Pressable, StyleSheet, Text, View } from "react-native";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Footer from "../components/Footer";
import Header from "../components/Header";
import PlayingCard from "../components/PlayingCard";
import { Card, cardDeck } from "../constants/cardDeck";

const choices = [
  { label: "-1", value: -1 },
  { label: "0", value: 0 },
  { label: "+1", value: 1 },
];

const getRandomCard = (): Card => {
  return cardDeck[Math.floor(Math.random() * cardDeck.length)];
};

export default function CountTrainer() {
  const [card, setCard] = useState<Card>(getRandomCard);
  const [rightCount, setRightCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);

  const pullNewCard = () => {
    let newCard = getRandomCard();
    while (newCard === card) {
      newCard = getRandomCard();
    }
    setCard(newCard);
  };
  const answerCard = (guess: number) => {
    if (guess === card.value) {
      setRightCount((count) => count + 1);
    } else {
      setWrongCount((count) => count + 1);
    }
    pullNewCard();
  };
  const resetTrainer = () => {
    setRightCount(0);
    setWrongCount(0);
    pullNewCard();
  };

  return (
    <SafeAreaView style={styles.screen}>
      <Header pageTitle="Value Trainer" />
      <View style={styles.content}>
        <View style={styles.scores}>
          <View style={styles.scoreBox} accessible>
            <Text style={styles.scoreText}>Right</Text>
            <Text style={styles.scoreText}>{rightCount}</Text>
          </View>
          <View style={styles.scoreBox} accessible>
            <Text style={styles.scoreText}>Wrong</Text>
            <Text style={styles.scoreText}>{wrongCount}</Text>
          </View>
        </View>

        <PlayingCard card={card} />

        <View style={styles.choices}>
          {choices.map((choice) => (
            <Pressable
              key={choice.label}
              accessibilityRole="button"
              onPress={() => answerCard(choice.value)}
              style={({ pressed }) => [
                styles.choiceButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.choiceText}>{choice.label}</Text>
            </Pressable>
          ))}
        </View>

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
  scores: {
    flexDirection: "row",
    gap: 20,
    width: "100%",
  },
  scoreBox: {
    flex: 1,
    height: 92,
    alignItems: "center",
    justifyContent: "center",
    gap: 14,
    borderRadius: 20,
    backgroundColor: "#1f3320",
  },
  scoreText: {
    fontFamily: "BigShoulders",
    fontSize: 22,
    lineHeight: 24,
    color: "#f5c400",
  },
  choices: {
    flexDirection: "row",
    gap: 22,
    width: "100%",
  },
  choiceButton: {
    flex: 1,
    height: 77,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: "#d9d9d9",
  },
  choiceText: {
    fontFamily: "BigShoulders",
    fontSize: 35,
    color: "#444444",
  },
});
