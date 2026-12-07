import TextBox from "@/components/TextBox";
import { zodResolver } from "@hookform/resolvers/zod";
import DateTimePicker, {
  DateTimePickerAndroid,
} from "@react-native-community/datetimepicker";
import { Checkbox } from "expo-checkbox";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../components/Header";
import { useUser } from "../context/UserInfoContext";
import * as storage from "../lib/storage";
import { STORAGE_KEYS } from "../lib/storage";
import {
  RegistrationForm,
  RegistrationFormInput,
  registrationSchema,
} from "../schema/registrationSchema";

export default function SignUp() {
  const router = useRouter();
  const [checkedRememberMe, setCheckedRememberMe] = useState(false);
  const [checkedTerms, setCheckedTerms] = useState(false);
  const [dateOfBirth, setDateOfBirth] = useState<Date | null>(null);
  const {
    setAccountUserName,
    setPhone,
    setEmail,
    setRegisterdAccountUserName,
    setRegisterdAccountPassword,
    setRegisterdAccountPhone,
    setRegisterdAccountFirstName,
    setRegisterdAccountLastName,
    setRegisterdAccountEmail,
    setDateOfBirth: saveDateOfBirth,
  } = useUser();
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<RegistrationFormInput, any, RegistrationForm>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      userName: "",
      passWord: "",
      phoneNumber: "",
      email: "",
      firstName: "",
      lastName: "",
      dateOfBirth: null,
    },
    mode: "onBlur",
  });

  const onSubmit = async (data: RegistrationForm) => {
    await storage.set(STORAGE_KEYS.PROFILE, {
      username: data.userName,
      password: data.passWord,
    });
    setEmail(data.email);
    setPhone(data.phoneNumber);
    setRegisterdAccountEmail(data.email);
    setAccountUserName(data.userName);
    setRegisterdAccountUserName(data.userName);
    setRegisterdAccountPassword(data.passWord);
    setRegisterdAccountPhone(data.phoneNumber);
    setRegisterdAccountFirstName(data.firstName);
    setRegisterdAccountLastName(data.lastName);
    saveDateOfBirth(dateOfBirth);
    router.replace("/cardCounter");
  };
  const openAndroidDatePicker = () => {
    DateTimePickerAndroid.open({
      value: dateOfBirth ?? new Date(),
      mode: "date",
      display: "calendar",
      maximumDate: new Date(),
      onValueChange: (_event, selectedDate) => {
        if (selectedDate) {
          setDateOfBirth(selectedDate);
          setValue("dateOfBirth", selectedDate, { shouldValidate: true });
        }
      },
    });
  };
  return (
    <SafeAreaView style={styles.container}>
      <Header pageTitle="Tally" />
      <ScrollView>
        <View style={styles.textInputs}>
          <View>
            <Controller
              control={control}
              name="firstName"
              render={({ field: { onChange, value } }) => (
                <TextBox
                  BoxText="First Name"
                  PlcaeHolderText="First Name"
                  AccountInformation={value}
                  onChangeText={onChange}
                  secureText={false}
                />
              )}
            />
            {errors.firstName && (
              <Text style={{ color: "red", marginLeft: "10%" }}>
                {errors.firstName.message}
              </Text>
            )}
          </View>
          <View>
            <Controller
              control={control}
              name="lastName"
              render={({ field: { onChange, value } }) => (
                <TextBox
                  BoxText="Last Name"
                  PlcaeHolderText="Last Name"
                  AccountInformation={value}
                  onChangeText={onChange}
                  secureText={false}
                />
              )}
            />
            {errors.lastName && (
              <Text style={{ color: "red", marginLeft: "10%" }}>
                {errors.lastName.message}
              </Text>
            )}
          </View>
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
          <View>
            <Controller
              control={control}
              name="phoneNumber"
              render={({ field: { onChange, value } }) => (
                <TextBox
                  BoxText="Phone Number"
                  PlcaeHolderText="Phone Number"
                  AccountInformation={value}
                  onChangeText={onChange}
                  secureText={false}
                />
              )}
            />
            {errors.phoneNumber && (
              <Text style={{ color: "red", marginLeft: "10%" }}>
                {errors.phoneNumber.message}
              </Text>
            )}
          </View>
          <View>
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, value } }) => (
                <TextBox
                  BoxText="Email"
                  PlcaeHolderText="Email"
                  AccountInformation={value}
                  onChangeText={onChange}
                  secureText={false}
                />
              )}
            />
            {errors.email && (
              <Text style={{ color: "red", marginLeft: "10%" }}>
                {errors.email.message}
              </Text>
            )}
          </View>
          <View>
            <View style={styles.dateform}>
              <Text style={styles.text}>Date of Birth</Text>
              {Platform.OS === "android" ? (
                <Pressable onPress={openAndroidDatePicker}>
                  <View>
                    <Text>
                      {dateOfBirth
                        ? dateOfBirth.toLocaleDateString()
                        : "Select a date"}
                    </Text>
                  </View>
                </Pressable>
              ) : (
                <DateTimePicker
                  value={dateOfBirth ?? new Date()}
                  mode="date"
                  display="compact"
                  maximumDate={new Date()}
                  onValueChange={(_event, selectedDate) => {
                    if (selectedDate) {
                      setDateOfBirth(selectedDate);
                      setValue("dateOfBirth", selectedDate, {
                        shouldValidate: true,
                      });
                    }
                  }}
                />
              )}
            </View>
            {errors.dateOfBirth && (
              <Text style={{ color: "red", marginLeft: "10%" }}>
                {errors.dateOfBirth.message}
              </Text>
            )}
          </View>
        </View>
      </ScrollView>
      <View style={styles.checkboxcontainer}>
        <View style={styles.singlecheckbox}>
          <Checkbox
            value={checkedRememberMe}
            onValueChange={setCheckedRememberMe}
          />
          <Text style={styles.footertext}>Remember Me</Text>
          <View style={styles.singlecheckbox}>
            <Checkbox value={checkedTerms} onValueChange={setCheckedTerms} />
            <Text style={styles.footertext}>Terms & Conditions</Text>
          </View>
        </View>
        <Pressable
          onPress={() => {
            void handleSubmit(onSubmit)();
          }}
        >
          <View style={styles.button}>
            <Text style={styles.buttontext}>Sign-Up</Text>
          </View>
        </Pressable>
        <Pressable onPress={() => router.replace("/Sign-In")}>
          <View style={styles.logintext}>
            <Text
              style={{
                color: "white",
                fontWeight: "bold",
                fontFamily: "BigShoulders",
                fontSize: 14,
              }}
            >
              Already have an account?
            </Text>
            <Text
              style={{
                color: "red",
                fontWeight: "bold",
                fontFamily: "BigShoulders",
                fontSize: 14,
              }}
            >
              Log In
            </Text>
          </View>
        </Pressable>
      </View>
    </SafeAreaView>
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
  textInputs: {
    width: "100%",
    alignItems: "stretch",
    gap: 16,
  },
  dateform: {
    flexDirection: "row",
  },
  text: {
    color: "#FFF6F6",
    fontSize: 30,
    fontFamily: "Bitcount",
    alignSelf: "flex-start",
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
  footertext: {
    fontFamily: "Bitcount",
    color: "white",
  },
  button: {
    backgroundColor: "white",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 75,
    marginTop: 12,
    alignItems: "center",
  },
  buttontext: {
    borderRadius: 12,
    fontSize: 35,
    color: "black",
    fontFamily: "Bitcount",
  },
  logintext: {
    flexDirection: "row",
    gap: 5,
    justifyContent: "center",
    marginTop: 5,
  },
});
