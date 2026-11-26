// Import types for the Supabase Session and User objects
import { Session, User } from "@supabase/supabase-js";

// import { ReactNode } from "react"; // Make sure to import it
// Import React hooks to manage state, side effects, and context
import {
  createContext,
  PropsWithChildren, // built-in TS type for components that accept children and props
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

// Import the configured Supabase client we set up earlier
import { supabase } from "../lib/supabase";

// Define TypeScript types of the data and functions this Context will provide to the app
type AuthContextType = {
  // The current session (null if logged out)
  session: Session | null;

  // The current user object (null if logged out)
  user: User | null;

  // True while we are checking if a session already exists
  isLoading: boolean;

  // Function to log in
  signIn: (email: string, password: string) => Promise<void>;

  // Function to register
  signUp: (email: string, password: string) => Promise<void>;

  // Function to log out
  signOut: () => Promise<void>;
};

// Create the actual Context. It starts as 'undefined' so we can force the use of the Provider.
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// The Provider component that will wrap our entire app to share the auth state

//export function AuthProvider({ children }: { children: ReactNode }) {
export function AuthProvider({ children }: PropsWithChildren) {
  // State to hold the user's session (null = logged out)
  const [session, setSession] = useState<Session | null>(null);

  // State to track if we are still loading the initial session from storage
  const [isLoading, setIsLoading] = useState(true);

  // useEffect runs once when the app starts to restore the session and listen for changes
  useEffect(() => {
    // A flag to prevent state updates if the component unmounts before the fetch finishes
    let isMounted = true;

    // 1. Try to restore an existing session from AsyncStorage (if the user was logged in previously)
    supabase.auth.getSession().then(({ data, error }) => {
      // Stop if the component is gone
      if (!isMounted) return;

      // prints a yellow warning message to the browser/terminal console to flag a non-critical issue without stopping the app.
      if (error) console.warn("Session restore failed:", error.message);

      // Set the session (or null)
      setSession(data.session ?? null);

      // We are done loading
      setIsLoading(false);
    });

    // 2. Set up a listener to watch for login/logout events happening anywhere in the app
    // onAuthStateChange is called whenever the user logs in or out, so we can update our state accordingly
    // _event is the type of event (SIGNED_IN, SIGNED_OUT, token gets refreshed,etc.),
    // nextSession is the new session object (or null)
    const {
      //destructure the object returned by supabase.auth.onAuthStateChange to get the subscription object
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession); // Update the state whenever the user logs in or out
      setIsLoading(false);
    });

    // 3. Cleanup function: Runs when the component unmounts to prevent memory leaks
    return () => {
      isMounted = false;
      subscription.unsubscribe(); // Stop listening to auth changes
    };
  }, []); // Empty dependency array means this runs only once on mount

  // Function to log the user in
  const signIn = async (email: string, password: string) => {
    // Call Supabase to sign in with email/password (trimming whitespace from email)
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    // If there's an error, throw it so the UI can catch and display it
    if (error) throw error;
  };

  // Function to register a new user
  const signUp = async (email: string, password: string) => {
    // Call Supabase to create a new account
    const { error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
    });
    if (error) throw error;
  };

  // Function to log the user out
  const signOut = async () => {
    // Call Supabase to destroy the session
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  };

  // useMemo ensures the context 'value' object is only recreated when session or isLoading changes.
  // This prevents unnecessary re-renders of the components consuming this context.
  const value = useMemo(
    () => ({
      session,
      user: session?.user ?? null, // Extract the user from the session (or null)
      isLoading,
      signIn,
      signUp,
      signOut,
    }),
    [session, isLoading], // Dependencies for the memoization
    // Only create a new value object if session or isLoading has changed. Otherwise, keep the old object in memory.
  );

  // Provide the value to all children components wrapped inside <AuthProvider>
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Custom hook to easily consume the AuthContext in any component
export function useAuth() {
  const context = useContext(AuthContext);
  // Throw an error if someone tries to use useAuth outside of the AuthProvider
  if (!context) throw new Error("useAuth must be used inside AuthProvider.");
  return context;
}
