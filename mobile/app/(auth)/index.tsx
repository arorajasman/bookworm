import {
  View,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from "react-native";
import styles from "../../assets/styles/login.styles";
import React, { useState } from "react";
import { FOREST_COLORS } from "@/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { useAuthStore } from "@/store/authStore";

// This file is the main entry point for the app
/**
 * Component to create the login screen UI.
 */
const Login = () => {
  // using useState hook to manage the state of email, password,
  // showPassword and isLoading
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // accessing the authentication state from the auth store
  // using the useAuthStore hook to get the current authentication state
  // and actions defined in the authStore.ts file
  // we are destructuring the user, isLoading, and login from the auth store
  // so that we can use them in the component
  // user: the current user object
  // isLoading: boolean indicating if the authentication process is loading
  // login: function to handle user login
  // we will use this function to handle the login action when the user clicks on the login
  // button
  const { user, isLoading, login, isCheckingAuth } = useAuthStore();

  /**
   * Function to handle the login action.
   * This function will be called when the user clicks the login button.
   */
  const handleLogin = async () => {
    const result = await login(email, password);
    if (!result.success) {
      // display an alert if login fails
      Alert.alert("Error", result.message || "Login failed");
    }
    // if login is successful, navigate to the home screen
    else {
      Alert.alert("Success", "Login successful!");
    }
  };

  if (isCheckingAuth) return null; // if we are checking authentication, return null to avoid rendering the login screen

  return (
    // using the KeyboardAvoidingView component to ensure that the keyboard does not obscure the input fields
    // and the TouchableOpacity component to handle the login action when the user clicks on the login button
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* using the styles.container and passing it as input to the style prop
         of the View component to style the login screen */}
      <View style={styles.container}>
        {/* UI to show the Illustration Image for the Login screen*/}
        <View style={styles.topIllustration}>
          <Image
            // using the require function to load the image from the assets folder by
            // providing the relative path to the image file as input to the source prop
            source={require("../../assets/images/illustration.png")}
            style={styles.illustrationImage}
            resizeMode="contain"
          />
        </View>
        {/* UI to show the login form */}
        <View style={styles.card}>
          <View style={styles.formContainer}>
            {/* UI to create the Email input field */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email</Text>
              <View style={styles.inputContainer}>
                <Ionicons
                  name="mail-outline" // name field refers to the name of the icon that we want to display
                  size={20}
                  color={FOREST_COLORS.primary}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Enter your email"
                  placeholderTextColor={FOREST_COLORS.placeholderText}
                  value={email} // to bind the value of the input field to the email state
                  onChangeText={setEmail} // onChangeText function is used to update the state of the email
                  keyboardType="email-address" // to ensure that the keyboard shows the email keyboard layout
                  autoCapitalize="none"
                />
              </View>
            </View>
            {/* UI to create the Password input field */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.inputContainer}>
                {/* LEFT ICON */}
                <Ionicons
                  name="lock-closed-outline" // name field refers to the name of the icon that we want to display
                  size={20}
                  color={FOREST_COLORS.primary}
                  style={styles.inputIcon}
                />
                {/* INPUT */}
                <TextInput
                  style={styles.input}
                  placeholder="Enter your password"
                  placeholderTextColor={FOREST_COLORS.placeholderText}
                  value={password} // to bind the value of the input field to the password state
                  onChangeText={setPassword} // to update the password state when the user types in the input field
                  secureTextEntry={!showPassword} // to hide the password input
                />

                {/* using the TouchableOpacity component to toggle the password visibility */}
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeIcon}
                >
                  <Ionicons
                    name={showPassword ? "eye-outline" : "eye-off-outline"}
                    size={20}
                    color={FOREST_COLORS.primary}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* UI to create LOGIN BUTTON */}
            <TouchableOpacity
              style={styles.button}
              onPress={handleLogin}
              disabled={isLoading}
            >
              {isLoading ? (
                // using ActivityIndicator component to show loading
                //  indicator when isLoading is true
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Login</Text>
              )}
            </TouchableOpacity>

            {/* FOOTER */}
            <View style={styles.footer}>
              {/* eslint-disable-next-line react/no-unescaped-entities */}
              <Text style={styles.footerText}>Don't have an account?</Text>
              <Link href="/signup" asChild>
                <TouchableOpacity>
                  <Text style={styles.link}>Sign Up</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default Login;
