import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  useSafeAreaInsets
} from "react-native-safe-area-context";

export default function PersonalInformationScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  // Form states
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleSave = () => {
    if (!fullName || !email || !phoneNumber) {
      alert("Please fill in all fields.");
      return;
    }

    console.log("Saving personal info:", { fullName, email, phoneNumber });
    alert("Profile information updated successfully!");
  };

  const handleBack = () => {
    // If you're using React Navigation, uncomment the line below:
    router.back();
    console.log("Back button pressed");
  };

  return (
    <SafeAreaView
      edges={["left", "right", "bottom"]}
      style={{ flex: 1, backgroundColor: "#fafafa" }}
    >
      {/* Status Bar */}
      <StatusBar barStyle="light-content" backgroundColor="#000000" />

      {/* Header Section */}
      <View
        style={{ paddingTop: insets.top + 16 }}
        className="bg-black pt-4 pb-8 px-6 rounded-b-[40px] shadow-md z-10"
      >
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center">
            {/* Back Button */}
            <TouchableOpacity
              onPress={() => handleBack()}
              className="w-10 h-10 bg-zinc-800 rounded-full items-center justify-center border border-zinc-700 mr-4"
              activeOpacity={0.7}
            >
              <Feather name="arrow-left" size={20} color="white" />
            </TouchableOpacity>

            <View>
              <Text className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">
                Account Settings
              </Text>
              <Text className="text-white text-2xl font-bold tracking-tight mt-0.5">
                Personal Info
              </Text>
            </View>
          </View>

          {/* Optional Right Action (Help icon to maintain layout balance) */}
          <TouchableOpacity className="w-10 h-10 bg-zinc-800 rounded-full items-center justify-center border border-zinc-700">
            <Feather name="help-circle" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Content Form */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 32, paddingHorizontal: 24 }}
      >
        <View className="bg-white border border-zinc-100 rounded-3xl p-6 shadow-sm">
          {/* Full Name Input */}
          <View className="mb-5">
            <Text className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
              Full Name
            </Text>
            <View className="flex-row items-center bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-3.5">
              <Feather name="user" size={18} color="#71717A" />
              <TextInput
                className="flex-1 ml-3 text-zinc-800 font-semibold text-sm p-0"
                placeholder="Enter full name"
                placeholderTextColor="#A1A1AA"
                value={fullName}
                onChangeText={setFullName}
              />
            </View>
          </View>

          {/* Email Input */}
          <View className="mb-5">
            <Text className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
              Email Address
            </Text>
            <View className="flex-row items-center bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-3.5">
              <Feather name="mail" size={18} color="#71717A" />
              <TextInput
                className="flex-1 ml-3 text-zinc-800 font-semibold text-sm p-0"
                placeholder="example@domain.com"
                placeholderTextColor="#A1A1AA"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>
          </View>

          {/* Phone Number Input */}
          <View className="mb-8">
            <Text className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
              Phone Number
            </Text>
            <View className="flex-row items-center bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-3.5">
              <Feather name="phone" size={18} color="#71717A" />
              <TextInput
                className="flex-1 ml-3 text-zinc-800 font-semibold text-sm p-0"
                placeholder="e.g. +234 80 1234 5678"
                placeholderTextColor="#A1A1AA"
                keyboardType="phone-pad"
                value={phoneNumber}
                onChangeText={setPhoneNumber}
              />
            </View>
          </View>

          {/* Submit/Save Button */}
          <TouchableOpacity
            className="flex-row items-center justify-center bg-black py-4 rounded-2xl shadow-lg shadow-black/20"
            activeOpacity={0.8}
            onPress={handleSave}
          >
            <Text className="text-white text-base font-bold tracking-wide">
              Save Changes
            </Text>
            <Feather
              name="check-circle"
              size={18}
              color="white"
              className="ml-2"
            />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
