import { useState, useEffect } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useHabits } from "@/hook/useHabits";
import { MaterialIcons } from "@expo/vector-icons";
import {
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { Switch } from "react-native";
import { isValidReminderTime } from "@/service/notificationService";

const categories = [
  { name: "Health", color: "#D97865", icon: "favorite" },
  { name: "Fitness", color: "#548B65", icon: "fitness-center" },
  { name: "Study", color: "#6887A6", icon: "menu-book" },
  { name: "Mindfulness", color: "#967CB0", icon: "self-improvement" },
  { name: "Productivity", color: "#C18A45", icon: "bolt" },
  { name: "Other", color: "#858B81", icon: "more-horiz" },
];

const weekdays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const HabitFormScreen = () => {
  const router = useRouter();

  const { id } = useLocalSearchParams<{ id?: string }>();

  const { habits, createHabit, editHabit } = useHabits();

  const existingHabit = habits.find((habit) => habit.id === id);

  const [title, setTitle] = useState(existingHabit?.title || "");
  const [description, setDescription] = useState(
    existingHabit?.description || "",
  );

  const toggleDay = (day: string) => {
    if (selectedDays.includes(day)) {
      setSelectedDays(selectedDays.filter((item) => item !== day));
    } else {
      setSelectedDays([...selectedDays, day]);
    }
  };
  const [category, setCategory] = useState(existingHabit?.category || "Health");
  const [saving, setSaving] = useState(false);
  const [enableReminder, setEnableReminder] = useState(false);
  const [reminderTime, setReminderTime] = useState("08:00");
  const [selectedDays, setSelectedDays] = useState<string[]>([...weekdays]);

  useEffect(() => {
    if (existingHabit) {
      setTitle(existingHabit.title);
      setDescription(existingHabit.description);
      setCategory(existingHabit.category);
      setEnableReminder(Boolean(existingHabit.reminderTime));
      setReminderTime(existingHabit.reminderTime || "08:00");
      setSelectedDays(existingHabit.days || [...weekdays]);
    }
  }, [existingHabit]);

  const selectedCategory =
    categories.find((item) => item.name === category) || categories[0];

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert("Missing title", "Please enter a habit name");
      return;
    }

    if (id && !existingHabit) {
      Alert.alert("Habit not found", "Please go back and try again.");
      return;
    }

    if (enableReminder && !isValidReminderTime(reminderTime)) {
      Alert.alert("Invalid time", "Enter a valid time, for example 08:30.");
      return;
    }

    const habitData = {
      title,
      description,
      category,
      color: selectedCategory.color,
      icon: selectedCategory.icon,
      reminderTime: enableReminder ? reminderTime : null,
      days: selectedDays,
    };

    try {
      if (selectedDays.length === 0) {
        Alert.alert("Select days", "Please select at least one day.");
        return;
      }
      setSaving(true);

      if (id && existingHabit) {
        await editHabit(id, habitData);
      } else {
        await createHabit(habitData);
      }

      router.back();
    } catch (error) {
      console.log("UPDATE HABIT ERROR:", error);

      Alert.alert(
        "Update Failed",
        error instanceof Error ? error.message : "Unable to save your habit",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F7F6F0]">
      {/* Header */}

      <View className="flex-row items-center justify-between px-5 py-3">
        <TouchableOpacity
          onPress={() => router.back()}
          className="items-center justify-center w-10 h-10 bg-white rounded-full"
        >
          <MaterialIcons name="arrow-back" size={22} color="#252B25" />
        </TouchableOpacity>

        <Text className="text-lg font-bold text-[#252B25]">
          {id ? "Edit habit" : "New habit"}
        </Text>

        <View className="w-10" />
      </View>

      <ScrollView
        className="flex-1 px-5 pt-4"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Habit name */}

        <Text className="mb-2 text-sm font-semibold text-[#526B55]">
          Habit name *
        </Text>

        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="e.g. Read for 20 minutes"
          placeholderTextColor="#A1A69D"
          maxLength={60}
          className="mb-5 rounded-2xl border border-[#E9E9E1] bg-white px-4 py-4 text-[#252B25]"
        />

        {/* Description */}

        <Text className="mb-2 text-sm font-semibold text-[#526B55]">
          Description
        </Text>

        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="Why is this habit important to you?"
          placeholderTextColor="#A1A69D"
          multiline
          numberOfLines={4}
          textAlignVertical="top"
          className="mb-6 min-h-28 rounded-2xl border border-[#E9E9E1] bg-white px-4 py-4 text-[#252B25]"
        />

        {/* Category */}

        <Text className="mb-3 text-sm font-semibold text-[#526B55]">
          Choose a category
        </Text>

        <View className="flex-row flex-wrap mb-7">
          {categories.map((item) => {
            const selected = category === item.name;

            return (
              <TouchableOpacity
                key={item.name}
                onPress={() => setCategory(item.name)}
                className={`mb-3 mr-2 flex-row items-center rounded-xl border px-4 py-3 ${
                  selected
                    ? "border-[#526B55] bg-[#E9EFE8]"
                    : "border-[#E9E9E1] bg-white"
                }`}
              >
                <MaterialIcons
                  name={item.icon as keyof typeof MaterialIcons.glyphMap}
                  size={18}
                  color={item.color}
                />

                <Text className="ml-2 text-sm font-medium text-[#252B25]">
                  {item.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View className="mb-6 rounded-3xl border border-[#E9E9E1] bg-white p-4">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center flex-1">
              <View className="h-10 w-10 items-center justify-center rounded-xl bg-[#EEF1E8]">
                <MaterialIcons
                  name="notifications-none"
                  size={22}
                  color="#526B55"
                />
              </View>

              <View className="flex-1 ml-3">
                <Text className="font-semibold text-[#252B25]">
                  Daily reminder
                </Text>

                <Text className="mt-1 text-xs text-[#858B81]">
                  Get reminded every day.
                </Text>
              </View>
            </View>

            <Switch
              value={enableReminder}
              onValueChange={setEnableReminder}
              trackColor={{
                false: "#D9DED5",
                true: "#A5B69C",
              }}
              thumbColor={enableReminder ? "#526B55" : "#FFFFFF"}
            />
          </View>

          {enableReminder && (
            <View className="mt-4">
              <Text className="mb-2 text-xs font-medium text-[#858B81]">
                Reminder time (24-hour format)
              </Text>

              <TextInput
                value={reminderTime}
                onChangeText={setReminderTime}
                placeholder="08:00"
                placeholderTextColor="#A1A69D"
                keyboardType="numbers-and-punctuation"
                maxLength={5}
                className="rounded-xl border border-[#E9E9E1] bg-[#FAFAF7] px-4 py-3 text-[#252B25]"
              />

              <Text className="mt-2 text-xs text-[#858B81]">
                Example: 08:30 means 8:30 AM.
              </Text>
            </View>
          )}
        </View>

        <Text className="mb-3 text-sm font-semibold text-[#526B55]">
          Repeat on
        </Text>

        <View className="flex-row flex-wrap mb-7">
          {weekdays.map((day) => {
            const selected = selectedDays.includes(day);

            return (
              <TouchableOpacity
                key={day}
                onPress={() => toggleDay(day)}
                className={`mb-2 mr-2 rounded-xl border px-4 py-3 ${
                  selected
                    ? "border-[#526B55] bg-[#E9EFE8]"
                    : "border-[#E9E9E1] bg-white"
                }`}
              >
                <Text
                  className={`text-sm font-medium ${
                    selected ? "text-[#526B55]" : "text-[#858B81]"
                  }`}
                >
                  {day.substring(0, 3)}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Save button */}

        <TouchableOpacity
          onPress={handleSave}
          disabled={saving}
          className="mb-10 items-center rounded-2xl bg-[#526B55] py-4"
        >
          <Text className="font-bold text-white">
            {saving ? "Please wait..." : id ? "Update habit" : "Create habit"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HabitFormScreen;
