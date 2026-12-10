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
import DateTimePicker from "@react-native-community/datetimepicker";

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

const getTimeDate = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);

  const date = new Date();
  date.setHours(hours, minutes, 0, 0);

  return date;
};

const formatDisplayTime = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);

  const period = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 || 12;

  return `${displayHours}:${String(minutes).padStart(2, "0")} ${period}`;
};

const HabitFormScreen = () => {
  const router = useRouter();
  const [showTimePicker, setShowTimePicker] = useState(false);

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
    <SafeAreaView className="flex-1 bg-[#F7F6F0] dark:bg-[#121712]">
      <View className="flex-row items-center justify-between px-5 py-3">
        <TouchableOpacity
          onPress={() => router.back()}
          className="items-center justify-center w-10 h-10 bg-white dark:bg-[#1D251F] rounded-full"
        >
          <MaterialIcons name="arrow-back" size={22} color="#252B25" />
        </TouchableOpacity>

        <Text className="text-lg font-bold text-[#252B25] dark:text-[#F0F3ED]">
          {id ? "Edit habit" : "New habit"}
        </Text>

        <View className="w-10" />
      </View>

      <ScrollView
        className="flex-1 px-5 pt-4"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text className="mb-2 text-sm font-semibold text-[#526B55] dark:text-[#A7C5A8]">
          Habit name *
        </Text>

        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="e.g. Read for 20 minutes"
          placeholderTextColor="#A1A69D"
          maxLength={60}
          className="mb-5 rounded-2xl border border-[#E9E9E1] dark:border-[#354238] bg-white dark:bg-[#1D251F] px-4 py-4 text-[#252B25] dark:text-[#F0F3ED]"
        />

        <Text className="mb-2 text-sm font-semibold text-[#526B55] dark:text-[#A7C5A8]">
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
          className="mb-6 min-h-28 rounded-2xl border border-[#E9E9E1] dark:border-[#354238] bg-white dark:bg-[#1D251F] px-4 py-4 text-[#252B25] dark:text-[#F0F3ED]"
        />

        <Text className="mb-3 text-sm font-semibold text-[#526B55] dark:text-[#A7C5A8]">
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
                    ? "border-[#526B55] dark:border-[#86A88A] bg-[#E9EFE8] dark:bg-[#2B392E]"
                    : "border-[#E9E9E1] dark:border-[#354238] bg-white dark:bg-[#1D251F]"
                }`}
              >
                <MaterialIcons
                  name={item.icon as keyof typeof MaterialIcons.glyphMap}
                  size={18}
                  color={item.color}
                />

                <Text className="ml-2 text-sm font-medium text-[#252B25] dark:text-[#F0F3ED]">
                  {item.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text className="mb-2 text-xs font-medium text-[#858B81] dark:text-[#A7B1A5]">
          Reminder time
        </Text>

        <TouchableOpacity
          onPress={() => setShowTimePicker(true)}
          activeOpacity={0.8}
          className="flex-row items-center justify-between rounded-xl border border-[#E9E9E1] dark:border-[#354238] bg-[#FAFAF7] dark:bg-[#252F27] px-4 py-4"
        >
          <View className="flex-row items-center">
            <MaterialIcons name="access-time" size={22} color="#526B55" />
            <Text className="ml-3 text-base font-semibold text-[#252B25] dark:text-[#F0F3ED]">
              {formatDisplayTime(reminderTime)}
            </Text>
          </View>

          <MaterialIcons name="keyboard-arrow-down" size={23} color="#858B81" />
        </TouchableOpacity>

        {showTimePicker && (
          <DateTimePicker
            value={getTimeDate(reminderTime)}
            mode="time"
            display="spinner"
            is24Hour={false}
            onChange={(event, selectedDate) => {
              setShowTimePicker(false);

              if (event.type === "set" && selectedDate) {
                const hours = String(selectedDate.getHours()).padStart(2, "0");
                const minutes = String(selectedDate.getMinutes()).padStart(
                  2,
                  "0",
                );

                setReminderTime(`${hours}:${minutes}`);
              }
            }}
          />
        )}

        <Text className="mt-2 text-xs text-[#858B81] dark:text-[#A7B1A5]">
          Select your preferred reminder time.
        </Text>

        <Text className="mb-3 text-sm font-semibold text-[#526B55] dark:text-[#A7C5A8]">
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
                    ? "border-[#526B55] dark:border-[#86A88A] bg-[#E9EFE8] dark:bg-[#2B392E]"
                    : "border-[#E9E9E1] dark:border-[#354238] bg-white dark:bg-[#1D251F]"
                }`}
              >
                <Text
                  className={`text-sm font-medium ${
                    selected ? "text-[#526B55] dark:text-[#A7C5A8]" : "text-[#858B81] dark:text-[#A7B1A5]"
                  }`}
                >
                  {day.substring(0, 3)}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          onPress={handleSave}
          disabled={saving}
          className="mb-10 items-center rounded-2xl bg-[#526B55] dark:bg-[#3D5A43] py-4"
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
