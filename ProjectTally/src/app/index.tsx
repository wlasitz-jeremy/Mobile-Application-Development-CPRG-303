import Header from "@/components/Header";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={{ paddingTop: 50 }}>
        <Header pageTitle="" />
      </View>
      <View style={styles.buttoncontainer}>
        <View style={styles.titlecontainer}>
          <Text style={styles.text}>Welcome</Text>
          <Text style={styles.text}>to Tally</Text>
        </View>
        <Pressable
          style={styles.button}
          onPress={() => router.replace("/cardCounter")}
        >
          <Text style={styles.buttontext}>Use with out account</Text>
        </Pressable>
        <Pressable
          style={styles.button}
          onPress={() => router.replace("/Sign-up")}
        >
          <Text style={styles.buttontext}>Sign-up</Text>
        </Pressable>
        <Pressable
          style={styles.button}
          onPress={() => router.replace("/Sign-In")}
        >
          <Text style={styles.buttontext}>Sign-In</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  buttoncontainer: {
    flex: 1,
    justifyContent: "space-evenly",
    padding: 20,
  },
  buttonBar: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    padding: 8,
    borderRadius: 24,
    backgroundColor: "#e8e8e8",
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 18,
    backgroundColor: "#fff",
  },
  buttontext: {
    fontFamily: "Bitcount",
    fontSize: 20,
    color: "black",
  },
  titlecontainer: {
    alignItems: "center",
    marginTop: 0,
  },
  text: {
    textAlign: "center",
    color: "#E4D71B",
    fontFamily: "BigShoulders",
    fontSize: 50,
    lineHeight: 58,
  },
});
