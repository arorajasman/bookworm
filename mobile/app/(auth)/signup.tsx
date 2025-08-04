import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import styles from "../../assets/styles/signup.styles";
import { useState } from "react";
import { FOREST_COLORS } from "@/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useAuthStore } from "@/store/authStore";

/**
 * Component to create the signup screen UI.
 */
const Signup = () => {
  // using useState hook to manage the state of username, email, password, and showPassword
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // accessing the authentication state from the auth store
  //
  // using the useAuthStore hook to get the current authentication state
  // and actions defined in the authStore.ts file
  const { user, token, isLoading, register } = useAuthStore();

  // using useRouter hook to navigate between screens
  const router = useRouter();

  /**
   * Function to handle the signup action.
   */
  const handleSignUp = async () => {
    // using the register function from the auth store to handle user registration
    const response = await register(username, email, password);
    // display an alert if registration fails
    if (!response.success) {
      Alert.alert("Error", response.message || "Registration failed");
    }
    // if registration is successful, navigate to the login screen
    else {
      Alert.alert("Success", "Registration successful! Please log in.");
      router.push("/(auth)");
    }
  };

  return (
    // using the KeyboardAvoidingView component to ensure that the keyboard does not obscure the input fields
    // and the TouchableOpacity component to handle the login action when the user clicks on the login button
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* using the style prop and passing styles.container as input to style
      the View component */}
      <View style={styles.container}>
        <View style={styles.card}>
          {/* Header UI */}
          <View style={styles.header}>
            <Text style={styles.title}>BookWorm🐛</Text>
            <Text style={styles.subtitle}>Share your favorite reads</Text>
          </View>
          {/* Form UI */}
          <View style={styles.formContainer}>
            {/* USERNAME INPUT */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Username</Text>
              <View style={styles.inputContainer}>
                <Ionicons
                  name="person-outline"
                  size={20}
                  color={FOREST_COLORS.primary}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="johndoe"
                  placeholderTextColor={FOREST_COLORS.placeholderText}
                  value={username}
                  onChangeText={setUsername}
                  autoCapitalize="none"
                />
              </View>
            </View>
            {/* EMAIL INPUT */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email</Text>
              <View style={styles.inputContainer}>
                <Ionicons
                  name="mail-outline"
                  size={20}
                  color={FOREST_COLORS.primary}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="johndoe@gmail.com"
                  value={email}
                  placeholderTextColor={FOREST_COLORS.placeholderText}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>
            {/* PASSWORD INPUT */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.inputContainer}>
                <Ionicons
                  name="lock-closed-outline"
                  size={20}
                  color={FOREST_COLORS.primary}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="******"
                  placeholderTextColor={FOREST_COLORS.placeholderText}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                />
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
            {/* SIGNUP BUTTON */}
            <TouchableOpacity
              style={styles.button}
              onPress={handleSignUp}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Sign Up</Text>
              )}
            </TouchableOpacity>
            {/* FOOTER UI */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>Already have an account?</Text>
              {/* using the back() method from the router instance to go back
              to the previous screen */}
              <TouchableOpacity onPress={() => router.back()}>
                <Text style={styles.link}>Login</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default Signup;
