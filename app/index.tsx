import { Feather, FontAwesome5 } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useContext, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { UserContext } from "./context/UserContext";

export default function ProfessionalLoginScreen() {
  const insets = useSafeAreaInsets();
  const { user, setUser } = useContext(UserContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const router = useRouter();

  // Interactive UI States
  const [showPassword, setShowPassword] = useState(false);
  const [isEmailFocused, setIsEmailFocused] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // function to handle login
  const handleLogin = () => {
    setIsLoading(true);
    router.push("/(tabs)/home");
    // setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <SafeAreaView
      edges={["left", "right", "bottom"]}
      style={{ flex: 1, backgroundColor: "#fafafa" }}
    >
      <StatusBar barStyle="light-content" backgroundColor="#000000" />

      {/* Header */}
      <View
        style={{ paddingTop: insets.top + 16 }}
        className="bg-black pt-4 pb-6 px-6 rounded-b-[40px] shadow-sm items-center justify-center z-10"
      >
        <Text className="text-white text-xl font-bold tracking-wide">
          Account Portal
        </Text>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1 justify-center px-8"
      >
        <View className="w-full max-w-md  self-center">
          {/* Brand Header */}
          <View className="mb-10 mt-1">
            <View className="w-14 h-14 bg-black rounded-xl items-center justify-center mb-6">
              <Feather name="layers" size={28} color="white" />
            </View>
            <Text className="text-3xl font-extrabold text-zinc-900 tracking-tight">
              Log in to your account
            </Text>
            <Text className="text-base text-zinc-500 mt-2 font-medium">
              Welcome back! Please enter your details.
            </Text>
          </View>

          {/* Form Container */}
          <View className="space-y-6">
            {/* Email Input */}
            <View>
              <Text className="text-sm font-bold text-zinc-800 mb-2">
                Email
              </Text>
              <View
                className={`flex-row items-center bg-white border rounded-xl px-4  py-1.5 transition-all duration-200 ${
                  isEmailFocused ? "border-black shadow-sm" : "border-zinc-200"
                }`}
              >
                <Feather
                  name="mail"
                  size={20}
                  color={isEmailFocused ? "#000" : "#a1a1aa"}
                />
                <TextInput
                  className="flex-1 ml-3 text-zinc-900 text-base"
                  placeholder="Enter your email"
                  placeholderTextColor="#a1a1aa"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  value={email}
                  onChangeText={setEmail}
                />
              </View>
            </View>

            {/* Password Input */}
            <View>
              <Text className="text-sm font-bold text-zinc-800 mb-2 mt-4">
                Password
              </Text>
              <View
                className={`flex-row items-center bg-white border rounded-xl px-4 py-1.5 transition-all duration-200 ${
                  isPasswordFocused
                    ? "border-black shadow-sm"
                    : "border-zinc-200"
                }`}
              >
                <Feather
                  name="lock"
                  size={20}
                  color={isPasswordFocused ? "#000" : "#a1a1aa"}
                />
                <TextInput
                  className="flex-1 ml-3 text-zinc-900 text-base"
                  placeholder="••••••••"
                  placeholderTextColor="#a1a1aa"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Feather
                    name={showPassword ? "eye" : "eye-off"}
                    size={20}
                    color="#71717a"
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Remember Me & Forgot Password */}
            <View className="flex-row justify-between items-center mt-2">
              <TouchableOpacity
                className="flex-row items-center"
                onPress={() => setRememberMe(!rememberMe)}
                activeOpacity={0.7}
              >
                <View
                  className={`w-5 h-5 rounded border items-center justify-center ${
                    rememberMe
                      ? "bg-black border-black"
                      : "bg-white border-zinc-300"
                  }`}
                >
                  {rememberMe && (
                    <Feather name="check" size={14} color="white" />
                  )}
                </View>
                <Text className="ml-2 text-sm font-medium text-zinc-700">
                  Remember for 30 days
                </Text>
              </TouchableOpacity>

              <TouchableOpacity>
                <Text className="text-sm font-bold text-black">
                  Forgot password?
                </Text>
              </TouchableOpacity>
            </View>

            {/* Primary Action Button */}
            <TouchableOpacity
              className={`w-full rounded-xl py-4 items-center justify-center mt-6 ${
                email && password ? "bg-black" : "bg-zinc-300"
              }`}
              disabled={!email || !password || isLoading}
              onPress={() => handleLogin()}
              activeOpacity={0.8}
            >
              <Text
                className={`font-bold text-lg ${
                  email && password ? "text-white" : "text-zinc-500"
                }`}
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Social Logins */}
          <View className="mt-8">
            <TouchableOpacity className="w-full flex-row items-center justify-center bg-white border border-zinc-200 rounded-xl py-3.5 shadow-sm">
              <FontAwesome5 name="google" size={18} color="#000" />
              <Text className="ml-3 font-bold text-zinc-800 text-base">
                Sign in with Google
              </Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View className="flex-row justify-center mt-10 mb-6">
            <Text className="text-zinc-500 font-medium">
              Don't have an account?{" "}
            </Text>
            <TouchableOpacity onPress={() => router.push("/views/signup")}>
              <Text className="text-black font-bold">Sign up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
