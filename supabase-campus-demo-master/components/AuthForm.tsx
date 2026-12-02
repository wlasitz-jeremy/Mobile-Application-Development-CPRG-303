// useState is React's hook for storing values that, when changed,
// cause the component to re-render (e.g. typing in an input).
import { useState } from "react";

// Core React Native UI building blocks:
import {
  Alert, //  - Alert:      shows native popup dialogs (used for error/success messages)
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

// The pre-configured Supabase client. It knows the project URL and anon key,
// so every auth/data call below is automatically authenticated against it.
import { supabase } from "../lib/supabase";

export default function AuthForm() {
  // ----- Component state -----
  // email / password: controlled inputs — the value shown in each TextInput
  // is driven by these state variables, updated via onChangeText.
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // loading: used to disable the buttons while an auth request is in flight,
  // preventing double-submits and giving the user visual feedback.
  const [loading, setLoading] = useState(false);

  // ----- Sign-in handler -----
  async function signIn() {
    try {
      setLoading(true); // lock the UI while we wait for Supabase

      // signInWithPassword: Supabase's email/password login.
      // It returns { data, error } — we only care about `error` here because
      // on success Supabase stores the session automatically (in storage),
      // and the rest of the app listens for auth state changes.
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      // Supabase doesn't throw on failure — it returns an error object.
      // We convert that into a thrown error so our catch block handles it uniformly.
      if (error) throw error;
    } catch (error) {
      // Show a native alert with the real error message when possible.
      // The `instanceof Error` check guards against non-Error throws.
      Alert.alert(
        "Sign-in failed",
        error instanceof Error ? error.message : "Unknown error",
      );
    } finally {
      // Whatever happened (success or failure), release the button lock.
      setLoading(false);
    }
  }

  // ----- Sign-up handler -----
  async function signUp() {
    try {
      setLoading(true);

      // Creates a new user. Depending on your Supabase project settings,
      // the user may need to confirm their email before they can sign in,
      // which is why we show the "Check your email..." message below.
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) throw error;

      // Note: signUp can also return a `user` — but we don't need it here.
      // No session is created automatically if email confirmation is enabled.
      Alert.alert(
        "Account created",
        "Check your email if email confirmation is enabled.",
      );
    } catch (error) {
      Alert.alert(
        "Sign-up failed",
        error instanceof Error ? error.message : "Unknown error",
      );
    } finally {
      setLoading(false);
    }
  }

  // ----- Render -----
  return (
    <View style={styles.card}>
      {/* Header text */}
      <Text style={styles.title}>Campus Hub</Text>
      <Text style={styles.subtitle}>Sign in to load your Supabase data</Text>

      {/* Email input — a "controlled component":
          its value comes from state, and onChangeText writes back to state. */}
      <TextInput
        style={styles.input}
        placeholder="Email"
        autoCapitalize="none" // prevents "John@..." → "John@..."
        keyboardType="email-address" // mobile keyboard shows @ and .
        value={email}
        onChangeText={setEmail} // update state as the user types
      />

      {/* Password input — secureTextEntry masks characters (••••) */}
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {/* Primary action. `disabled={loading}` prevents re-taps while
          a request is in progress. The label also swaps to "Please wait..." */}
      <Pressable
        style={styles.primaryButton}
        onPress={signIn}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? "Please wait..." : "Sign In"}
        </Text>
      </Pressable>

      {/* Secondary action (create account). Same loading guard. */}
      <Pressable
        style={styles.secondaryButton}
        onPress={signUp}
        disabled={loading}
      >
        <Text style={styles.secondaryText}>Create Account</Text>
      </Pressable>
    </View>
  );
}

// ----- Styles -----
// StyleSheet.create gives us:
//  - Validation of style objects at definition time
//  - Performance: styles are registered once and referenced by ID
const styles = StyleSheet.create({
  // Card container — centered, capped width, rounded corners.
  // `gap` (supported in RN ≥ 0.71) spaces children evenly.
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "white",
    padding: 24,
    borderRadius: 16,
    gap: 12,
  },
  title: { fontSize: 28, fontWeight: "700", color: "#111827" },
  subtitle: { color: "#6B7280", marginBottom: 8 },

  // Shared look for both text inputs (light gray fill, rounded border).
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    padding: 14,
    backgroundColor: "#F9FAFB",
  },

  // Blue filled button — the main call to action.
  primaryButton: {
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 10,
    alignItems: "center", // centers the text horizontally
  },

  // Text-only button — looks like a link, no background.
  secondaryButton: {
    padding: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "700",
  },
  secondaryText: {
    color: "#2563EB",
    fontWeight: "600",
  },
});
