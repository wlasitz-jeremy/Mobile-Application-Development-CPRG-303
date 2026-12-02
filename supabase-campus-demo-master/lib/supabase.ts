// AsyncStorage is React Native's key-value store (like localStorage on the web).
// Supabase uses it to persist the login session across app restarts.
import AsyncStorage from "@react-native-async-storage/async-storage";

// createClient is Supabase's factory function — it builds the client object
// that gives us supabase.auth, supabase.from(...), realtime channels, etc.
import { createClient } from "@supabase/supabase-js";

/* 
 - React Native doesn't ship a full (Web Hypertext Application Technology Working Group)
   WHATWG-compliant URL implementation.
 - Supabase (and fetch underneath it) needs `new URL(...)` to work, so this
   polyfill monkey-patches a proper URL class into the global scope.
 - MUST be imported before createClient runs — that's why it's at the top.
 - Supabase client will likely fail to initialize or work correctly on React Native, 
   especially if you are using the Hermes JavaScript engine.
 - If you are using Hermes, you must also install react-native-url-polyfill 
   and import it before createClient runs.
*/
import "react-native-url-polyfill/auto";

/* ---------------------------------------------------------------------------
// Environment variables
// ---------------------------------------------------------------------------
// Expo exposes variables prefixed with EXPO_PUBLIC_ to the client bundle.
// (Anything without that prefix stays server-side only — a security feature.)
// These two values live in your .env file and point at your Supabase project.
*/
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabasePublishableKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// Fail fast if either is missing.
// Without this guard you'd get a cryptic runtime error deep inside the
// Supabase client later (e.g. "Invalid URL") — much harder to debug.
// Throwing here makes the misconfiguration obvious at startup.
if (!supabaseUrl || !supabasePublishableKey) {
  throw new Error(
    "Missing Supabase environment variables. Check EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY.",
  );
}

// ---------------------------------------------------------------------------
// Create and export the client
// ---------------------------------------------------------------------------
// This is a module-level singleton: the file is imported once, so every
// component that does `import { supabase }` gets the SAME instance.
// That's important — auth state, realtime channels, and token refresh
// all need to be shared across the app, not duplicated per screen.
export const supabase = createClient(supabaseUrl, supabasePublishableKey, {
  auth: {
    // Where to save the session (access token + refresh token).
    // AsyncStorage = survives app close/reopen, so users stay logged in.
    // (On web you'd use localStorage or cookies instead.)
    storage: AsyncStorage,

    // Silently refresh the access token before it expires (default ~1 hour).
    // Without this, users would be logged out every hour mid-use.
    autoRefreshToken: true,

    // Load any saved session from AsyncStorage on startup.
    // Combined with `storage`, this is what makes "remember me" work.
    persistSession: true,

    // React Native has no browser URL bar / hash fragment, so there's nothing
    // to detect a session from in the URL. Set to false to skip that logic
    // (it's mainly for web OAuth redirects). On RN you handle deep links
    // manually via expo-linking instead.
    detectSessionInUrl: false,
  },
});
