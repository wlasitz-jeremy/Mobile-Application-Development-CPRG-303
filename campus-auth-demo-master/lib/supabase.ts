// Import AsyncStorage for React Native, since mobile lacks the web browser's built in localStorage.
import AsyncStorage from "@react-native-async-storage/async-storage";

// Import the core Supabase client library.
import { createClient } from "@supabase/supabase-js";

// Get Supabase URL from .env; set it to "" if missing/undefined to prevent an immediate crash.
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL ?? "";

// Retrieve the Publishable (or Anon) Key from your .env file, defaulting to an empty string if missing.
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? "";

// Fail fast: Throw an error immediately if URL or Key is missing to prevent confusing network errors later.
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Missing Supabase environment variables. Check the .env file.",
  );
}

// createClient() creates a connection between the app and Supabase.
// Initialize and export the Supabase client so it can be imported and used anywhere in the app.
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    // 1. Storage: Tell Supabase to use AsyncStorage to save the user's session on the device.
    storage: AsyncStorage,

    // 2. Auto Refresh: Renew the login token in the background before it expires to prevent random logouts.
    autoRefreshToken: true,

    // 3. Persist Session: Keep the user logged in even if they close and reopen the app.
    persistSession: true,

    // 4. Detect Session in URL: Set to false for mobile apps.
    // This is mainly used for web apps where login tokens appear in the browser URL bar.
    detectSessionInUrl: false,
  },
});
