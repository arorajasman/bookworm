/**
 * This file contains the code to create the bottom tab navigation layout.
 * It defines the main structure of the app's navigation.
 */

import { FOREST_COLORS } from "@/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

/**
 * _layout component serves as the main entry point for the app's tab navigation.
 * It is used to define the layout and structure of the app's screens.
 */
const TabLayout = () => {
  // using the useSafeAreaInsets hook to get the safe area insets
  const insets = useSafeAreaInsets();

  return (
    // using the Tabs component to define the tab navigation structure
    //
    // passing headerShown as false to hide the header across all screens
    // this will ensure that the header is not displayed for any of the tabs
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: FOREST_COLORS.primary,
        headerTitleStyle: {
          color: FOREST_COLORS.textPrimary,
          fontWeight: "600",
        },
        headerShadowVisible: false,
        tabBarStyle: {
          backgroundColor: FOREST_COLORS.cardBackground,
          borderTopWidth: 1,
          borderTopColor: FOREST_COLORS.border,
          paddingTop: 5,
          paddingBottom: insets.bottom,
          height: 60 + insets.bottom,
        },
      }}
    >
      {/* defining the tabs using the Tabs.Screen component and passing the 
        name of the file which contains the UI for the respective tab as input
        to the name prop to identify and register the tab to which we want to
        navigate to through the tab
        
        using the options prop to define the title and icon for each tab
        the title is displayed in the tab bar and the icon is displayed as the tab icon
        the icon is defined using the Ionicons component from the expo vector icons library
        the size and color of the icon can be customized using the size and color props
        */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            // the name prop is used to specify the icon to be displayed in the tab bar
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="create"
        options={{
          title: "Create",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="add-circle-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
};

export default TabLayout;
