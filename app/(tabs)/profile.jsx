import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <SafeAreaView
      edges={["left", "right", "bottom"]}
      style={{ flex: 1, backgroundColor: "#fafafa" }}
    >
      {/* Status Bar */}
      <StatusBar barStyle="light-content" backgroundColor="#000000" />

      {/* Premium Header Profile Card */}
      <View
        style={{ paddingTop: insets.top + 16 }}
        className="bg-black   pb-4 px-6 rounded-b-[40px] shadow-md z-10 items-center"
      >
        {/* Top Header Actions */}
        <View className="w-full flex-row justify-between items-center mb-6">
          <Text className="text-white text-lg font-bold tracking-tight">
            Profile
          </Text>
          <TouchableOpacity className="w-10 h-10 bg-zinc-800 rounded-full items-center justify-center border border-zinc-700">
            <Feather name="edit-3" size={18} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Content Scroll Area */}
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 90 }}
      >
        {/* Quick Analytics Counters */}
        {/* CHANGED: Swapped -mt-6 out for mt-6 so it clears the header perfectly */}
        <View className="flex-row justify-between bg-white border border-zinc-100 rounded-3xl p-5 mx-6 mt-6 shadow-sm z-20">
          {/* My Listings */}
          <View className="flex-1 items-center border-r border-zinc-100">
            <Text className="text-xl font-extrabold text-zinc-950">3</Text>
            <Text className="text-xs font-medium text-zinc-400 mt-0.5">
              My Listings
            </Text>
          </View>

          {/* Cars Sold */}
          <View className="flex-1 items-center border-r border-zinc-100">
            <Text className="text-xl font-extrabold text-zinc-950">12</Text>
            <Text className="text-xs font-medium text-zinc-400 mt-0.5">
              Cars Sold
            </Text>
          </View>

          {/* Saved Cars */}
          <View className="flex-1 items-center">
            <Text className="text-xl font-extrabold text-zinc-950">8</Text>
            <Text className="text-xs font-medium text-zinc-400 mt-0.5">
              Saved Cars
            </Text>
          </View>
        </View>

        {/* SECTION 1: Automotive Hub */}
        <View className="mt-6 px-6">
          <Text className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3 pl-1">
            Automotive Hub
          </Text>

          <View className="bg-white border border-zinc-100 rounded-2xl overflow-hidden shadow-sm">
            {/* My Garage / Listings */}
            <TouchableOpacity
              className="flex-row items-center justify-between p-4 border-b border-zinc-50"
              activeOpacity={0.7}
            >
              <View className="flex-row items-center">
                <View className="w-9 h-9 bg-zinc-50 rounded-xl items-center justify-center mr-3">
                  <Feather name="truck" size={16} color="#27272a" />
                </View>
                <Text className="text-sm font-semibold text-zinc-800">
                  My Garage / Listings
                </Text>
              </View>
              <View className="flex-row items-center">
                <View className="px-2.5 py-1 rounded-full mr-1 bg-emerald-50">
                  <Text className="text-[11px] font-bold text-emerald-600">
                    3 Active
                  </Text>
                </View>
                <Feather name="chevron-right" size={16} color="#A1A1AA" />
              </View>
            </TouchableOpacity>

            {/* Sales & Offers */}
            <TouchableOpacity
              className="flex-row items-center justify-between p-4 border-b border-zinc-50"
              activeOpacity={0.7}
            >
              <View className="flex-row items-center">
                <View className="w-9 h-9 bg-zinc-50 rounded-xl items-center justify-center mr-3">
                  <Feather name="dollar-sign" size={16} color="#27272a" />
                </View>
                <Text className="text-sm font-semibold text-zinc-800">
                  Sales & Offers
                </Text>
              </View>
              <View className="flex-row items-center">
                <View className="px-2.5 py-1 rounded-full mr-1 bg-amber-50">
                  <Text className="text-[11px] font-bold text-amber-600">
                    2 New
                  </Text>
                </View>
                <Feather name="chevron-right" size={16} color="#A1A1AA" />
              </View>
            </TouchableOpacity>

            {/* Saved Vehicles */}
            <TouchableOpacity
              className="flex-row items-center justify-between p-4"
              activeOpacity={0.7}
            >
              <View className="flex-row items-center">
                <View className="w-9 h-9 bg-zinc-50 rounded-xl items-center justify-center mr-3">
                  <Feather name="heart" size={16} color="#27272a" />
                </View>
                <Text className="text-sm font-semibold text-zinc-800">
                  Saved Vehicles
                </Text>
              </View>
              <View className="flex-row items-center">
                <Feather name="chevron-right" size={16} color="#A1A1AA" />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* SECTION 2: Account Settings */}
        <View className="mt-6 px-6">
          <Text className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3 pl-1">
            Account Settings
          </Text>

          <View className="bg-white border border-zinc-100 rounded-2xl overflow-hidden shadow-sm">
            {/* Personal Information */}
            <TouchableOpacity
              onPress={() => router.push("/views/personal-info")}
              className="flex-row items-center justify-between p-4 border-b border-zinc-50"
              activeOpacity={0.7}
            >
              <View className="flex-row items-center">
                <View className="w-9 h-9 bg-zinc-50 rounded-xl items-center justify-center mr-3">
                  <Feather name="user" size={16} color="#27272a" />
                </View>
                <Text className="text-sm font-semibold text-zinc-800">
                  Personal Information
                </Text>
              </View>
              <View className="flex-row items-center">
                <Feather name="chevron-right" size={16} color="#A1A1AA" />
              </View>
            </TouchableOpacity>

            {/* Verification Status */}
            <TouchableOpacity
              className="flex-row items-center justify-between p-4 border-b border-zinc-50"
              activeOpacity={0.7}
            >
              <View className="flex-row items-center">
                <View className="w-9 h-9 bg-zinc-50 rounded-xl items-center justify-center mr-3">
                  <Feather name="shield" size={16} color="#27272a" />
                </View>
                <Text className="text-sm font-semibold text-zinc-800">
                  Verification Status
                </Text>
              </View>
              <View className="flex-row items-center">
                <View className="px-2.5 py-1 rounded-full mr-1 bg-emerald-50">
                  <Text className="text-[11px] font-bold text-emerald-600">
                    Verified
                  </Text>
                </View>
                <Feather name="chevron-right" size={16} color="#A1A1AA" />
              </View>
            </TouchableOpacity>

            {/* Notification Preferences */}
            <TouchableOpacity
              className="flex-row items-center justify-between p-4"
              activeOpacity={0.7}
            >
              <View className="flex-row items-center">
                <View className="w-9 h-9 bg-zinc-50 rounded-xl items-center justify-center mr-3">
                  <Feather name="bell" size={16} color="#27272a" />
                </View>
                <Text className="text-sm font-semibold text-zinc-800">
                  Notification Preferences
                </Text>
              </View>
              <View className="flex-row items-center">
                <Feather name="chevron-right" size={16} color="#A1A1AA" />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Log Out Button */}
        <TouchableOpacity
          className="mx-6 mt-8 flex-row items-center justify-center bg-zinc-100 active:bg-zinc-200 py-4 rounded-2xl border border-zinc-200/40"
          activeOpacity={0.8}
        >
          <Feather name="log-out" size={16} color="#EF4444" />
          <Text className="text-sm font-bold text-red-500 ml-2">
            Log Out Account
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
