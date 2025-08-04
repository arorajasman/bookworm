import { FOREST_COLORS } from "@/constants/colors";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

/**
 * Component to create the SafeScreen UI to prevent the UI in the app from being
 * obscured by the device's status bar or notch.
 *
 * @prop children - The child components to be rendered inside the SafeScreen.
 */
const SafeScreen = ({ children }: { children: React.ReactNode }) => {
  /**
   * useSafeAreaInsets hook is used to get the insets of the safe area
   * which helps in adjusting the layout of the app to avoid overlapping with
   * the device's status bar, notch, or other system UI elements.
   */
  const insets = useSafeAreaInsets();
  // using the styles prop and passing the object having an array of styles to style
  // the view component
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {children}
    </View>
  );
};

export default SafeScreen;

/**
 * Styles for the SafeScreen component.
 */
const styles = StyleSheet.create({
  // container style to ensure the app's UI is not obscured by the device's status bar or notch
  container: {
    flex: 1,
    backgroundColor: FOREST_COLORS.background,
  },
});
