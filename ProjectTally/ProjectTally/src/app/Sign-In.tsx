import Header from "@/components/Header";
import TextBox from "@/components/TextBox";
import { useUser } from "@/context/UserInfoContext";
import {
  AuthenticationForm,
  authenticationSchema,
} from "@/schema/authentacationSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Checkbox } from "expo-checkbox";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import * as storage from "../lib/storage";
import { STORAGE_KEYS } from "../lib/storage";

export default function SignIn() {
  const router = useRouter();
  const [checkedRememberMe, setCheckedRememberMe] = useState(false);
  const { setAccountUserName } = useUser();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthenticationForm>({
    resolver: zodResolver(authenticationSchema),
    defaultValues: {
      userName: "",
      passWord: "",
    },
    mode: "onBlur",
  });
  const onSubmit = async (data: AuthenticationForm) => {
    const savedInfo = await storage.get<{ username: string; password: string }>(
      STORAGE_KEYS.PROFILE,
    );
    if (!savedInfo) {
      Alert.alert("Account does not exist. Please sign up.");
      return;
    }

    if (
      data.userName === savedInfo.username &&
      data.passWord === savedInfo.password
    ) {
      setAccountUserName(savedInfo.username);
      router.replace("/cardCounter");
    } else {
      Alert.alert("Login failed", "Username or password is incorrect.");
    }
  };
  return (
    <View style={styles.container}>
      <Header pageTitle="Tally" />
      <View>
        <Controller
          control={control}
          name="userName"
          render={({ field: { onChange, value } }) => (
            <TextBox
              BoxText="Username"
              PlcaeHolderText="Username"
              AccountInformation={value}
              onChangeText={onChange}
              secureText={false}
            />
          )}
        />
        {errors.userName && (
          <Text style={{ color: "red", marginLeft: "10%" }}>
            {errors.userName.message}
          </Text>
        )}
      </View>
      <View>
        <Controller
          control={control}
          name="passWord"
          render={({ field: { onChange, value } }) => (
            <TextBox
              BoxText="Password"
              PlcaeHolderText="Password"
              AccountInformation={value}
              onChangeText={onChange}
              secureText={true}
            />
          )}
        />
        {errors.passWord && (
          <Text style={{ color: "red", marginLeft: "10%" }}>
            {errors.passWord.message}
          </Text>
        )}
      </View>
      <View style={styles.checkboxcontainer}>
        <View style={styles.singlecheckbox}>
          <Checkbox
            value={checkedRememberMe}
            onValueChange={setCheckedRememberMe}
          />
          <Text style={styles.checkboxtext}>Remember Me</Text>
        </View>
        <Pressable onPress={() => void handleSubmit(onSubmit)()}>
          <View style={styles.button}>
            <Text style={styles.buttontext}>Log In</Text>
          </View>
        </Pressable>
        <Pressable onPress={() => router.replace("/Sign-up")}>
          <View style={styles.signuptext}>
            <Text
              style={{
                color: "white",
                fontWeight: "bold",
                fontFamily: "BigShoulders",
                fontSize: 14,
              }}
            >
              Dont have an account?
            </Text>
            <Text
              style={{
                color: "red",
                fontWeight: "bold",
                fontFamily: "BigShoulders",
                fontSize: 14,
              }}
            >
              Sign Up
            </Text>
          </View>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    flexDirection: "column",
    justifyContent: "space-evenly",
    paddingHorizontal: 12,
    paddingVertical: 16,
  },
  buttontext: {
    fontWeight: "bold",
    fontFamily: "Bitcount",
    color: "black",
    borderRadius: 12,
    fontSize: 35,
  },
  button: {
    backgroundColor: "white",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 75,
    marginTop: 12,
    alignItems: "center",
  },
  checkboxcontainer: {
    width: 280,
    alignSelf: "center",
    alignItems: "center",
    marginTop: 20,
    marginBottom: 5,
  },
  singlecheckbox: {
    flexDirection: "row",
    gap: 6,
    alignItems: "center",
  },
  signuptext: {
    flexDirection: "row",
    gap: 5,
    justifyContent: "center",
    marginTop: 5,
  },
  checkboxtext: {
    fontFamily: "Bitcount",
    color: "white",
  },
});
