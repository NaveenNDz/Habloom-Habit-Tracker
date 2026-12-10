import { useAuth } from "@/hook/useAuth";
import { useHabits } from "@/hook/useHabits";
import HabitCard from "@/component/habitCard";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter, Href } from "expo-router";
import SwipeTabScreen from "@/component/swipeTabScreen";

import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import {
  getTodayDate,
  isHabitScheduledOnDate,
} from "@/utils/streakUtils";

const HomeScreen = () => {
  const router = useRouter();

  const { user } = useAuth();

  const { habits, loading, error, refreshHabits, completeHabit } = useHabits();

  const today = getTodayDate();

  const todayHabits = habits.filter((habit) =>
    isHabitScheduledOnDate(habit.days),
  );

  const completedCount = todayHabits.filter((habit) =>
    (habit.completedDates || []).includes(today),
  ).length;

  const progress =
    todayHabits.length > 0
      ? Math.round((completedCount / todayHabits.length) * 100)
      : 0;

  const firstName = user?.displayName?.split(" ")[0] || "there";

  return (
    <SwipeTabScreen currentTab="/(tabs)/home">
      <SafeAreaView className="flex-1 bg-[#F7F6F0] dark:bg-[#121712] px-5 pt-2">
        <View className="flex-row items-center justify-between mb-6">
          <View>
            <Text className="text-sm text-[#858B81] dark:text-[#A7B1A5]">A fresh start,</Text>

            <Text className="text-2xl font-bold text-[#252B25] dark:text-[#F0F3ED]">
              Hello, {firstName}
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => router.push("/habit/form")}
            className="h-12 w-12 items-center justify-center rounded-2xl bg-[#526B55] dark:bg-[#3D5A43]"
          >
            <MaterialIcons name="add" size={27} color="white" />
          </TouchableOpacity>
        </View>

        <View className="mb-5 rounded-3xl bg-[#526B55] dark:bg-[#3D5A43] p-5">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-base font-semibold text-white">
                Today's progress
              </Text>

              <Text className="mt-1 text-xs text-[#E0E8DC]">
                Small steps create lasting change.
              </Text>
            </View>

            <Text className="text-2xl font-bold text-white">
              {progress}%
            </Text>
          </View>

          <View className="mt-4 h-2.5 overflow-hidden rounded-full bg-white dark:bg-[#1D251F]/25">
            <View
              className="h-full bg-white dark:bg-[#1D251F] rounded-full"
              style={{ width: `${progress}%` }}
            />
          </View>

          <Text className="mt-2 text-xs text-[#E0E8DC]">
            {completedCount} of {todayHabits.length} habits completed
          </Text>
        </View>

        <View className="flex-row items-center justify-between mb-3">
          <Text className="text-lg font-bold text-[#252B25] dark:text-[#F0F3ED]">
            Today's habits
          </Text>

          <Text className="text-xs text-[#858B81] dark:text-[#A7B1A5]">
            {todayHabits.length} scheduled
          </Text>
        </View>

        {error ? (
          <View className="p-3 mb-3 rounded-xl bg-red-50 dark:bg-[#3B2525]">
            <Text className="text-sm text-red-700 dark:text-[#F2A7A0]">{error}</Text>
          </View>
        ) : null}

        {loading && habits.length === 0 ? (
          <View className="items-center justify-center flex-1">
            <ActivityIndicator size="large" color="#526B55" />
          </View>
        ) : (
          <FlatList
            data={todayHabits}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <HabitCard
                habit={item}
                onToggle={completeHabit}
                onPress={(id) => router.push(`/habit/${id}` as Href)}
              />
            )}
            refreshControl={
              <RefreshControl
                refreshing={loading}
                onRefresh={refreshHabits}
                tintColor="#526B55"
              />
            }
            contentContainerStyle={{
              paddingBottom: 25,
              flexGrow: 1,
            }}
            ListEmptyComponent={
              <View className="mt-8 items-center rounded-3xl border border-[#E9E9E1] dark:border-[#354238] bg-white dark:bg-[#1D251F] px-7 py-10">
                <View className="h-16 w-16 items-center justify-center rounded-full bg-[#EEF1E8] dark:bg-[#2B392E]">
                  <MaterialIcons
                    name="spa"
                    size={34}
                    color="#526B55"
                  />
                </View>

                <Text className="mt-4 text-lg font-bold text-[#252B25] dark:text-[#F0F3ED]">
                  {habits.length === 0
                    ? "Start with one habit"
                    : "No habits scheduled today"}
                </Text>

                <Text className="mt-2 text-center text-sm leading-6 text-[#858B81] dark:text-[#A7B1A5]">
                  {habits.length === 0
                    ? "Add a small daily action and give yourself a reason to show up."
                    : "Enjoy your free day. Your next scheduled habits will appear here."}
                </Text>

                {habits.length === 0 ? (
                  <TouchableOpacity
                    onPress={() => router.push("/habit/form")}
                    className="mt-5 rounded-2xl bg-[#526B55] dark:bg-[#3D5A43] px-5 py-3"
                  >
                    <Text className="font-semibold text-white">
                      Create a habit
                    </Text>
                  </TouchableOpacity>
                ) : null}
              </View>
            }
          />
        )}
      </SafeAreaView>
    </SwipeTabScreen>
  );
};

export default HomeScreen;
