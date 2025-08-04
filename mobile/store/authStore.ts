/**
 * Store file containing the authentication state and actions.
 */

import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NGROK_URL } from "@/constants/api";

/**
 * Interface defining the structure of the user object.
 */
export interface User {
  /**
   * Unique identifier for the user.
   */
  id: string;
  /**
   * Username of the user.
   */
  username: string;
  /**
   * Email address of the user.
   */
  email: string;
  /**
   * URL of the user's profile image.
   */
  profileImage: string;
  /**
   * Timestamp of when the user was created.
   */
  createdAt: string;
}

/**
 * Interface defining the structure of the response from the register function.
 */
export interface AuthResponse {
  /**
   * Boolean indicating if the registration was successful or not.
   */
  success: boolean;
  /**
   * Optional message providing additional information about the registration status.
   */
  message?: string;
  /**
   * Optional user object containing user details if registration was successful.
   */
  user?: User | null;
}

/**
 * Interface defining the structure of the authentication state.
 */
export interface AuthState {
  /**
   * The user object containing user details.
   */
  user: User | null;
  /**
   * The authentication token for the user.
   */
  token: string | null;
  /**
   * Boolean indicating if the authentication process is loading.
   */
  isLoading: boolean;

  isCheckingAuth: boolean; // state to manage checking authentication status

  /**
   * Function to handle user registration.
   * This function will be called when the user clicks the signup button.
   */
  register: (
    username: string,
    email: string,
    password: string
  ) => Promise<AuthResponse>;

  /**
   * Function to check if the user is authenticated.
   * This function will be called to verify if the user is logged in.
   */
  checkAuth: () => Promise<void>;

  /**
   * Function to handle user logout.
   * This function will be called when the user clicks the logout button.
   */
  logout: () => Promise<void>;

  /**
   * Function to handle user login.
   * This function will be called when the user clicks the login button.
   */
  login: (email: string, password: string) => Promise<AuthResponse>;
}

// using the create function from zustand to create a global store for authentication
//
// the create function takes a function as an argument that returns an object
//
// the anonymous function receives two parameters: set and get
// - set: a function to update the state
// - get: a function to access the current state
export const useAuthStore = create<AuthState>((set, get) => ({
  user: null, // initial state for user is null
  token: null, // initial state for token is null
  isLoading: false, // initial state for isLoading is false
  isCheckingAuth: true, // initial state for isCheckingAuth is true since initially we are checking if the user is authenticated

  /**
   * Function to handle user registration.
   * This function will be called when the user clicks the signup button.
   */
  register: async (
    username: string,
    email: string,
    password: string
  ): Promise<AuthResponse> => {
    // using set method to set the value of isLoading to true when the registration starts
    set({ isLoading: true });
    try {
      // using fetch() method to send a POST request to the server to register the user
      const response = await fetch(`${NGROK_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, email, password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Registration failed");

      // using the setItem() method from AsyncStorage to store the user data and token
      // this allows the user to stay logged in even after the app is closed
      await AsyncStorage.setItem("user", JSON.stringify(data.user));
      await AsyncStorage.setItem("token", data.token);

      // using the set() method and passing an object to update the user, isLoading
      // and token state in the store
      set({ user: data.user, token: data.token, isLoading: false });
      return { success: true, user: data.user };
    } catch (error: any) {
      // if an error occurs, log the error message to the console
      console.error("Registration error:", error.message);
      return { success: false, message: error.message };
    } finally {
      // using set method to set the value of isLoading to false when the registration ends
      set({ isLoading: false });
    }
  },
  /**
   * Function to check if the user is authenticated.
   * This function will be called to verify if the user is logged in.
   */
  checkAuth: async () => {
    try {
      // using the getItem() method from AsyncStorage to retrieve the user and token from storage
      const token = await AsyncStorage.getItem("token");
      const userJSON = await AsyncStorage.getItem("user");
      const user = userJSON ? JSON.parse(userJSON) : null;

      // using the set() method to update the user and token state in the store
      set({ user, token });
    } catch (error: any) {
      // if an error occurs, log the error message to the console
      console.error("Error checking authentication:", error.message);
    } finally {
      // using set method to set the value of isCheckingAuth to false when the authentication check ends
      set({ isCheckingAuth: false });
    }
  },

  /**
   * Function to handle user logout.
   * This function will be called when the user clicks the logout button.
   */
  logout: async () => {
    try {
      // using the removeItem() method from AsyncStorage to remove the user and token from storage
      await AsyncStorage.removeItem("user");
      await AsyncStorage.removeItem("token");

      // using the set() method to reset the user and token state in the store
      set({ user: null, token: null });
    } catch (error: any) {
      console.error("Logout error:", error.message);
    }
  },

  /**
   * Function to handle user login.
   * This function will be called when the user clicks the login button.
   */
  login: async (email: string, password: string) => {
    set({ isLoading: true });
    try {
      // using fetch() method to send a POST request to the server to login the user
      const response = await fetch(`${NGROK_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Login failed");

      // using the setItem() method from AsyncStorage to store the user data and token
      // this allows the user to stay logged in even after the app is closed
      await AsyncStorage.setItem("user", JSON.stringify(data.user));
      await AsyncStorage.setItem("token", data.token);

      set({ user: data.user, token: data.token, isLoading: false });

      return { success: true, user: data.user };
    } catch (error: any) {
      console.error("Login error:", error.message);
      return { success: false, message: error.message };
    } finally {
      set({ isLoading: false });
    }
  },
}));
