import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, useRouter } from "expo-router";

import { icons } from "@/constants/icons";
import { useAuth } from "@/context/AuthContext";
import { createUser } from "@/services/appwrite";

const SignUp = () => {
  const router = useRouter();
  const { refetchUser } = useAuth();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (!form.username || !form.email || !form.password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    if (form.password.length < 8) {
      Alert.alert("Error", "Password must be at least 8 characters");
      return;
    }

    setLoading(true);

    try {
      await createUser(form.email, form.password, form.username);
      await refetchUser();
      router.replace("/(tabs)");
    } catch (error: any) {
      console.error("Sign up error:", error);
      
      let errorMessage = "Failed to create account";
      if (error.message?.includes("already exists")) {
        errorMessage = "An account with this email already exists";
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      Alert.alert("Sign Up Failed", errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="bg-primary flex-1">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
        >
          <View className="flex-1 px-6 justify-center">
            {/* Logo */}
            <View className="items-center mb-10">
              <Image source={icons.logo} className="w-16 h-14 mb-4" />
              <Text className="text-white text-3xl font-bold">
                Create Account
              </Text>
              <Text className="text-light-300 text-base mt-2">
                Sign up to get started
              </Text>
            </View>

            {/* Form */}
            <View className="space-y-4">
              <View>
                <Text className="text-light-300 text-sm mb-2 ml-1">
                  Username
                </Text>
                <TextInput
                  className="bg-dark-200 text-white px-4 py-4 rounded-lg text-base"
                  value={form.username}
                  onChangeText={(text) => setForm({ ...form, username: text })}
                  placeholder="Choose a username"
                  placeholderTextColor="#A8B5DB"
                  autoCapitalize="none"
                />
              </View>

              <View>
                <Text className="text-light-300 text-sm mb-2 ml-1">Email</Text>
                <TextInput
                  className="bg-dark-200 text-white px-4 py-4 rounded-lg text-base"
                  value={form.email}
                  onChangeText={(text) => setForm({ ...form, email: text })}
                  placeholder="Enter your email"
                  placeholderTextColor="#A8B5DB"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                />
              </View>

              <View>
                <Text className="text-light-300 text-sm mb-2 ml-1">
                  Password
                </Text>
                <TextInput
                  className="bg-dark-200 text-white px-4 py-4 rounded-lg text-base"
                  value={form.password}
                  onChangeText={(text) => setForm({ ...form, password: text })}
                  placeholder="Create a password (min 8 characters)"
                  placeholderTextColor="#A8B5DB"
                  secureTextEntry
                  autoComplete="password"
                />
              </View>

              <TouchableOpacity
                className="bg-accent rounded-lg py-4 mt-6"
                onPress={handleSignUp}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text className="text-white text-center font-semibold text-base">
                    Sign Up
                  </Text>
                )}
              </TouchableOpacity>
            </View>

            {/* Sign In Link */}
            <View className="flex-row justify-center mt-8">
              <Text className="text-light-300 text-base">
                Already have an account?{" "}
              </Text>
              <Link href="/sign-in" asChild>
                <TouchableOpacity>
                  <Text className="text-accent font-semibold text-base">
                    Sign In
                  </Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignUp;