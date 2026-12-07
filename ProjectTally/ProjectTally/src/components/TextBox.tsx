import { StyleSheet, Text, TextInput, View } from "react-native";

type props = {
  BoxText: string;
  PlcaeHolderText: string;
  AccountInformation: string;
  onChangeText?: (text: string) => void;
  secureText: boolean;
};

export default function TextBox({
  BoxText,
  PlcaeHolderText,
  AccountInformation,
  onChangeText,
  secureText,
}: props) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{BoxText}</Text>
      <TextInput
        accessibilityLabel={BoxText}
        placeholder={`Enter ${PlcaeHolderText}`}
        placeholderTextColor="#000000"
        underlineColorAndroid="transparent"
        value={AccountInformation}
        onChangeText={onChangeText}
        secureTextEntry={secureText}
        style={styles.box}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: 4,
  },
  text: {
    color: "#FFF6F6",
    fontSize: 30,
    fontFamily: "Bitcount",
    alignSelf: "flex-start",
  },
  box: {
    width: "100%",
    height: 50,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: "#000000",
    backgroundColor: "#d9d9d9",
    color: "#000000",
    paddingHorizontal: 14,
    fontFamily: "Bitcount",
  },
});
