import AsyncStorage from "@react-native-async-storage/async-storage";

export const STORAGE_KEYS = {
  PROFILE: "profile",
} as const;

export const set = async (username: string, value: unknown): Promise<void> => {
  await AsyncStorage.setItem(username, JSON.stringify(value));
};

export const get = async <T>(userName: string): Promise<T | null> => {
  const value = await AsyncStorage.getItem(userName);
  if (value === null) {
    return null;
  }
  return JSON.parse(value) as T;
};
