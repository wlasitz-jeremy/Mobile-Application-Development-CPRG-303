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
          <Text style={styles.buttontext}>Use without account</Text>
        </Pressable>
        <Pressable
          style={styles.button}
          onPress={() => router.replace("/Sign-up")}
        >
          <Text style={styles.buttontext}>Sign-up</Text>
        </Pressable>
        <Pressable
          style={styles.signinButton}
          onPress={() => router.replace("/Sign-In")}
        >
          <Text style={styles.signinbuttontext}>Sign-In</Text>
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
  signinButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignSelf: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
    width: 200,
    gap: 8,
    borderRadius: 24,
    backgroundColor: "#e8e8e8",
  },
  signinbuttontext: {
    fontFamily: "Bitcount",
    fontSize: 20,
    color: "black",
  },
  button: {
    flexDirection: "row",
    justifyContent: "center",
    alignSelf: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
    width: 200,
    gap: 8,
    borderRadius: 24,
    backgroundColor: "#3A3A3A",
  },
  buttontext: {
    fontFamily: "Bitcount",
    fontSize: 20,
    color: "#FFF6F6",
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
