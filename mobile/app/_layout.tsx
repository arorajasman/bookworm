import SafeScreen from "@/components/SafeScreen";
import {
  SplashScreen,
  Stack,
  useRootNavigationState,
  useRouter,
  useSegments,
} from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useAuthStore } from "@/store/authStore";
import { useEffect } from "react";
import { useFonts } from "expo-font";

// Showing the splash screen until the authentication check is complete
SplashScreen.preventAutoHideAsync(); // Prevents the splash screen from hiding automatically

/**
 * This is the root layout for the mobile app.
 * It serves as the main entry point for the app's navigation structure.
 * The Stack component is used to manage the navigation stack.
 * It allows for screen transitions and navigation between different screens.
 */
export default function RootLayout() {
  // using the useRouter hook to access the router object for navigation
  // this allows us to navigate between different screens in the app
  // we can use the router object to push new screens onto the stack or pop screens off
  // the stack, as well as to navigate to specific routes
  const router = useRouter();

  // using the useSegments hook to get the current navigation segments
  // this hook returns an array of segments that represent the current navigation path
  // we can use this to determine the current screen or route in the app
  const segments = useSegments();

  const navigationState = useRootNavigationState(); // ✅ Ensure navigation is ready

  // using the useAuthStore hook to access the authentication state and actions
  // this hook provides access to the global authentication store
  const { checkAuth, user, token } = useAuthStore();

  // using the useFonts hook to load custom fonts
  // this hook returns an array of boolean values indicating whether the fonts are loaded
  const [fontsLoaded] = useFonts({
    "JetBrainsMono-Medium": require("../assets/fonts/JetBrainsMono-Medium.ttf"),
  });

  // using the useEffect hook to hide the splash screen when the fonts are loaded
  // this ensures that the splash screen is hidden only after the fonts are loaded
  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded]);

  // using the useEffect hook to check if the user is authenticated when the component mounts
  // this will call the checkAuth function from the auth store to verify if the user is authenticated
  // if the user is not authenticated, we can redirect them to the login screen
  // if the user is authenticated, then we will go to the Home tab
  useEffect(() => {
    checkAuth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // useEffect to handle navigation based on authentication state
  // this effect will run whenever the user or token changes
  // it checks if the user is authenticated and navigates to the appropriate screen
  useEffect(() => {
    // ✅ Wait until navigation is mounted
    if (!navigationState?.key) return;
    const inAuthScreen = segments[0] === "(auth)";
    const isSignedIn = user && token;

    if (!isSignedIn && !inAuthScreen) router.replace("/(auth)");
    else if (isSignedIn && inAuthScreen) router.replace("/(tabs)");

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, token, segments, navigationState]);

  return (
    // using the SafeAreaProvider to ensure that the app's UI is not obscured by the device's status bar or notch
    <SafeAreaProvider>
      {/* using the StatusBar component to control the appearance of the status bar */}
      <StatusBar style="dark" />
      <SafeScreen>
        {/* passing headerShown as false to hide the header across all screens */}
        <Stack screenOptions={{ headerShown: false }}>
          {/* using the Stack.Screen component to define the app's screens and
            passing the name prop to define the screen's route */}
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(tabs)" />
        </Stack>
      </SafeScreen>
    </SafeAreaProvider>
  );
}
