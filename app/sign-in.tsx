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
import { signIn } from "@/services/appwrite";

const SignIn = () => {
  const router = useRouter();
  const { setUser, refetchUser } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    if (!form.email || !form.password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      await signIn(form.email, form.password);
      await refetchUser();
      router.replace("/(tabs)");
    } catch (error: any) {
      console.error("Sign in error:", error);
      Alert.alert(
        "Sign In Failed",
        error.message || "Invalid email or password"
      );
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
              <Text className="text-white text-3xl font-bold">Welcome Back</Text>
              <Text className="text-light-300 text-base mt-2">
                Sign in to continue
              </Text>
            </View>

            {/* Form */}
            <View className="space-y-4">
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
                  placeholder="Enter your password"
                  placeholderTextColor="#A8B5DB"
                  secureTextEntry
                  autoComplete="password"
                />
              </View>

              <TouchableOpacity
                className="bg-accent rounded-lg py-4 mt-6"
                onPress={handleSignIn}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text className="text-white text-center font-semibold text-base">
                    Sign In
                  </Text>
                )}
              </TouchableOpacity>
            </View>

            {/* Sign Up Link */}
            <View className="flex-row justify-center mt-8">
              <Text className="text-light-300 text-base">
                Don't have an account?{" "}
              </Text>
              <Link href="/sign-up" asChild>
                <TouchableOpacity>
                  <Text className="text-accent font-semibold text-base">
                    Sign Up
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

export default SignIn;