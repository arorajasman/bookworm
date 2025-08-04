import { Stack } from "expo-router";

/**
 * UI to create the Layout for the Authentication screens.
 */
const AuthLayout = () => {
  // using the Stack component to define the navigation for authentication screens
  //
  // passing headerShown as false to hide the header across all screens in the auth layout
  return <Stack screenOptions={{ headerShown: false }} />;
};

export default AuthLayout;
