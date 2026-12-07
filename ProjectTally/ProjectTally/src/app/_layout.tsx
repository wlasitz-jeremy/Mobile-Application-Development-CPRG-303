import { BigShoulders_400Regular } from "@expo-google-fonts/big-shoulders/400Regular";
import { BitcountPropSingle_400Regular } from "@expo-google-fonts/bitcount-prop-single/400Regular";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { UserInformation } from "../context/UserInfoContext";

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    BigShoulders: BigShoulders_400Regular,
    Bitcount: BitcountPropSingle_400Regular,
  });

  if (fontError) throw fontError;
  if (!fontsLoaded) return null;
  return (
    <SafeAreaProvider>
      <UserInformation>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: "#104D12" },
          }}
        />
      </UserInformation>
    </SafeAreaProvider>
  );
}
