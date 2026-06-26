import { Feather } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useState } from "react";
import {
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

export default function FindTripScreen() {
  const insets = useSafeAreaInsets();

  const [pickup, setPickup] = useState("Select Pickup Location");
  const [destination, setDestination] = useState("Select Destination");

  // Manage actual Date objects for the picker, and string text for display
  const [date, setDate] = useState(new Date());
  const [dueDate, setDueDate] = useState("Select Date");

  // Visibility states
  const [showPickupDropdown, setShowPickupDropdown] = useState(false);
  const [showDestDropdown, setShowDestDropdown] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  // Available locations array
  const locations = ["Abuja", "Lagos", "Port Harcourt", "Ibadan", "Kano"];

  // Handle date picking events
  const onChangeDate = (event, selectedDate) => {
    // Hide picker for Android right away after action
    if (Platform.OS !== "ios") {
      setShowDatePicker(false);
    }

    if (selectedDate) {
      setDate(selectedDate);

      // Format date to local readable format
      const formattedDate = selectedDate.toLocaleDateString();
      setDueDate(formattedDate);
    }
  };

  const handleSearch = () => {
    if (pickup.includes("Select") || destination.includes("Select")) {
      alert("Please select both your pickup location and destination.");
      return;
    }
    if (dueDate.includes("Select")) {
      alert("Please select a departure date.");
      return;
    }
    console.log(
      `Searching trips from ${pickup} to ${destination} for ${dueDate}`,
    );
    alert(`Searching trips from ${pickup} to ${destination} for ${dueDate}`);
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
        <View className="flex-row justify-between items-center">
          <View>
            <Text className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">
              Book Your Ride
            </Text>
            <Text className="text-white text-2xl font-bold tracking-tight mt-0.5">
              Find a Trip
            </Text>
          </View>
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
          {/* Pickup Location Selector */}
          <View className="mb-5 z-30">
            <Text className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
              From (Pickup Location)
            </Text>
            <TouchableOpacity
              className="flex-row items-center justify-between bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-4"
              activeOpacity={0.7}
              onPress={() => {
                setShowPickupDropdown(!showPickupDropdown);
                setShowDestDropdown(false);
              }}
            >
              <View className="flex-row items-center">
                <Feather name="navigation" size={18} color="#3B82F6" />
                <Text
                  className={`ml-3 font-semibold text-sm ${pickup.includes("Select") ? "text-zinc-400" : "text-zinc-800"}`}
                >
                  {pickup}
                </Text>
              </View>
              <Feather
                name={showPickupDropdown ? "chevron-up" : "chevron-down"}
                size={18}
                color="#71717A"
              />
            </TouchableOpacity>

            {/* Pickup Dropdown Menu */}
            {showPickupDropdown && (
              <View className="bg-white border border-zinc-200 rounded-2xl mt-2 overflow-hidden shadow-lg shadow-zinc-200/50">
                {locations.map((loc) => (
                  <TouchableOpacity
                    key={`pickup-${loc}`}
                    className="px-4 py-3.5 border-b border-zinc-100 last:border-b-0 active:bg-zinc-50"
                    onPress={() => {
                      setPickup(loc);
                      setShowPickupDropdown(false);
                    }}
                  >
                    <Text className="text-zinc-700 font-medium text-sm">
                      {loc}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Destination Selector */}
          <View className="mb-5 z-20">
            <Text className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
              To (Destination)
            </Text>
            <TouchableOpacity
              className="flex-row items-center justify-between bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-4"
              activeOpacity={0.7}
              onPress={() => {
                setShowDestDropdown(!showDestDropdown);
                setShowPickupDropdown(false);
              }}
            >
              <View className="flex-row items-center">
                <Feather name="map-pin" size={18} color="#10B981" />
                <Text
                  className={`ml-3 font-semibold text-sm ${destination.includes("Select") ? "text-zinc-400" : "text-zinc-800"}`}
                >
                  {destination}
                </Text>
              </View>
              <Feather
                name={showDestDropdown ? "chevron-up" : "chevron-down"}
                size={18}
                color="#71717A"
              />
            </TouchableOpacity>

            {/* Destination Dropdown Menu */}
            {showDestDropdown && (
              <View className="bg-white border border-zinc-200 rounded-2xl mt-2 overflow-hidden shadow-lg shadow-zinc-200/50">
                {locations.map((loc) => (
                  <TouchableOpacity
                    key={`dest-${loc}`}
                    className="px-4 py-3.5 border-b border-zinc-100 last:border-b-0 active:bg-zinc-50"
                    onPress={() => {
                      setDestination(loc);
                      setShowDestDropdown(false);
                    }}
                  >
                    <Text className="text-zinc-700 font-medium text-sm">
                      {loc}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Departure Date Selector */}
          <View className="mb-8 z-10">
            <Text className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
              Departure Date
            </Text>
            <TouchableOpacity
              className="flex-row items-center justify-between bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-4"
              activeOpacity={0.7}
              onPress={() => {
                setShowPickupDropdown(false);
                setShowDestDropdown(false);
                setShowDatePicker(true); // Open the date picker
              }}
            >
              <View className="flex-row items-center">
                <Feather name="calendar" size={18} color="#71717A" />
                <Text
                  className={`ml-3 font-semibold text-sm ${dueDate.includes("Select") ? "text-zinc-400" : "text-zinc-800"}`}
                >
                  {dueDate}
                </Text>
              </View>
              <Feather name="chevron-down" size={18} color="#71717A" />
            </TouchableOpacity>

            {/* Native DateTimePicker Modal */}
            {showDatePicker && (
              <DateTimePicker
                value={date}
                mode="date"
                display="default"
                minimumDate={new Date()} // Prevent picking past dates
                onChange={onChangeDate}
              />
            )}
          </View>

          {/* Submit Search Button */}
          <TouchableOpacity
            className="flex-row items-center justify-center bg-black py-4 rounded-2xl shadow-lg shadow-black/20"
            activeOpacity={0.8}
            onPress={handleSearch}
          >
            <Text className="text-white text-base font-bold tracking-wide">
              Search Available Trips
            </Text>
            <Feather
              name="arrow-right"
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
