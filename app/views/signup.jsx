import { Feather, FontAwesome5 } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ProfessionalRegistrationScreen() {
  const insets = useSafeAreaInsets();
  // Form State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Interactive UI States
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const isFormValid = fullName && email && password && agreeTerms;

  const router = useRouter();

  // function to handle signup
  const handleSignUp = () => {
    if (!isFormValid) return;
    setIsLoading(true);
    // Simulate API call for registration
    setTimeout(() => setIsLoading(false), 2000);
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
          Registration Portal
        </Text>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "center",
            paddingHorizontal: 32,
            paddingVertical: 24,
          }}
        >
          <View className="w-full max-w-md self-center">
            {/* Brand Header */}
            <View className="mb-8 mt-4">
              <View className="w-14 h-14 bg-black rounded-xl items-center justify-center mb-6">
                <Feather name="user-plus" size={28} color="white" />
              </View>
              <Text className="text-3xl font-extrabold text-zinc-900 tracking-tight">
                Create an account
              </Text>
              <Text className="text-base text-zinc-500 mt-2 font-medium">
                Join us today. Please enter your details below.
              </Text>
            </View>

            {/* Form Container */}
            <View className="space-y-5">
              {/* Full Name Input */}
              <View>
                <Text className="text-sm font-bold text-zinc-800 mb-2">
                  Full Name
                </Text>
                <View
                  className={`flex-row items-center bg-white border rounded-xl px-4 py-1.5 transition-all duration-200 ${
                    focusedField === "name"
                      ? "border-black shadow-sm"
                      : "border-zinc-200"
                  }`}
                >
                  <Feather
                    name="user"
                    size={20}
                    color={focusedField === "name" ? "#000" : "#a1a1aa"}
                  />
                  <TextInput
                    className="flex-1 ml-3 text-zinc-900 text-base"
                    placeholder="John Doe"
                    placeholderTextColor="#a1a1aa"
                    autoCapitalize="words"
                    autoCorrect={false}
                    value={fullName}
                    onChangeText={setFullName}
                  />
                </View>
              </View>

              {/* Email Input */}
              <View>
                <Text className="text-sm font-bold text-zinc-800 mb-2 mt-2">
                  Email
                </Text>
                <View
                  className={`flex-row items-center bg-white border rounded-xl px-4 py-1.5 transition-all duration-200 ${
                    focusedField === "email"
                      ? "border-black shadow-sm"
                      : "border-zinc-200"
                  }`}
                >
                  <Feather
                    name="mail"
                    size={20}
                    color={focusedField === "email" ? "#000" : "#a1a1aa"}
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
                <Text className="text-sm font-bold text-zinc-800 mb-2 mt-2">
                  Password
                </Text>
                <View
                  className={`flex-row items-center bg-white border rounded-xl px-4 py-1.5 transition-all duration-200 ${
                    focusedField === "password"
                      ? "border-black shadow-sm"
                      : "border-zinc-200"
                  }`}
                >
                  <Feather
                    name="lock"
                    size={20}
                    color={focusedField === "password" ? "#000" : "#a1a1aa"}
                  />
                  <TextInput
                    className="flex-1 ml-3 text-zinc-900 text-base"
                    placeholder="Create a password"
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
                <Text className="text-xs text-zinc-500 mt-2 font-medium">
                  Must be at least 8 characters long.
                </Text>
              </View>

              {/* Terms and Conditions Checkbox */}
              <View className="flex-row items-start mt-4 pr-4">
                <TouchableOpacity
                  className="mt-1"
                  onPress={() => setAgreeTerms(!agreeTerms)}
                  activeOpacity={0.7}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <View
                    className={`w-5 h-5 rounded border items-center justify-center ${
                      agreeTerms
                        ? "bg-black border-black"
                        : "bg-white border-zinc-300"
                    }`}
                  >
                    {agreeTerms && (
                      <Feather name="check" size={14} color="white" />
                    )}
                  </View>
                </TouchableOpacity>
                <Text className="ml-3 text-sm font-medium text-zinc-600 leading-5">
                  I agree to the{" "}
                  <Text className="text-black font-bold">Terms of Service</Text>{" "}
                  and{" "}
                  <Text className="text-black font-bold">Privacy Policy</Text>.
                </Text>
              </View>

              {/* Primary Action Button */}
              <TouchableOpacity
                className={`w-full rounded-xl py-4 items-center justify-center mt-6 ${
                  isFormValid ? "bg-black" : "bg-zinc-300"
                }`}
                disabled={!isFormValid || isLoading}
                onPress={handleSignUp}
                activeOpacity={0.8}
              >
                <Text
                  className={`font-bold text-lg ${
                    isFormValid ? "text-white" : "text-zinc-500"
                  }`}
                >
                  {isLoading ? "Creating account..." : "Create Account"}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Social Logins */}
            <View className="mt-8">
              <TouchableOpacity className="w-full flex-row items-center justify-center bg-white border border-zinc-200 rounded-xl py-3.5 shadow-sm">
                <FontAwesome5 name="google" size={18} color="#000" />
                <Text className="ml-3 font-bold text-zinc-800 text-base">
                  Sign up with Google
                </Text>
              </TouchableOpacity>
            </View>

            {/* Footer */}
            <View className="flex-row justify-center mt-10 mb-6">
              <Text className="text-zinc-500 font-medium">
                Already have an account?{" "}
              </Text>
              <TouchableOpacity onPress={() => router.back()}>
                <Text className="text-black font-bold">Log in</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
