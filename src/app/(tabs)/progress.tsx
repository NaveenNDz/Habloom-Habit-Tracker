import { useHabits } from "@/hook/useHabits";
import {
  calculateBestStreak,
  calculateCurrentStreak,
  getLast7Days,
  isHabitScheduledOnDate,
} from "@/utils/streakUtils";

import { MaterialIcons } from "@expo/vector-icons";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SwipeTabScreen from "@/component/swipeTabScreen";

const ProgressScreen = () => {
  const { habits } = useHabits();

  const last7Days = getLast7Days();

  const totalCheckIns = habits.reduce(
    (total, habit) => total + new Set(habit.completedDates || []).size,
    0,
  );

  const bestStreak = habits.reduce(
    (maximum, habit) =>
      Math.max(
        maximum,
        calculateBestStreak(habit.completedDates || [], habit.days),
      ),
    0,
  );

  return (
    <SwipeTabScreen currentTab="/(tabs)/progress">
      <SafeAreaView className="flex-1 bg-[#F7F6F0] dark:bg-[#121712] px-5 pt-3">
        <Text className="mb-1 text-2xl font-bold text-[#252B25] dark:text-[#F0F3ED]">
          Your Progress
        </Text>

        <Text className="mb-5 text-sm text-[#858B81] dark:text-[#A7B1A5]">
          Keep building better habits every day.
        </Text>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 24 }}
        >
          <View className="flex-row gap-3 mb-5">
            <View className="flex-1 rounded-3xl border border-[#E9E9E1] dark:border-[#354238] bg-white dark:bg-[#1D251F] p-4">
              <MaterialIcons
                name="local-fire-department"
                size={26}
                color="#C18A45"
              />

              <Text className="mt-3 text-2xl font-bold text-[#252B25] dark:text-[#F0F3ED]">
                {bestStreak}
              </Text>

              <Text className="mt-1 text-xs text-[#858B81] dark:text-[#A7B1A5]">
                Best streak (scheduled days)
              </Text>
            </View>

            <View className="flex-1 rounded-3xl border border-[#E9E9E1] dark:border-[#354238] bg-white dark:bg-[#1D251F] p-4">
              <MaterialIcons
                name="check-circle-outline"
                size={26}
                color="#526B55"
              />

              <Text className="mt-3 text-2xl font-bold text-[#252B25] dark:text-[#F0F3ED]">
                {totalCheckIns}
              </Text>

              <Text className="mt-1 text-xs text-[#858B81] dark:text-[#A7B1A5]">
                Total check-ins
              </Text>
            </View>
          </View>

          <View className="mb-6 rounded-3xl border border-[#E9E9E1] dark:border-[#354238] bg-white dark:bg-[#1D251F] p-5">
            <Text className="text-base font-bold text-[#252B25] dark:text-[#F0F3ED]">
              Weekly consistency
            </Text>

            <Text className="mb-5 mt-1 text-xs text-[#858B81] dark:text-[#A7B1A5]">
              Completion percentage based on habits scheduled each day.
            </Text>

            {habits.length === 0 ? (
              <Text className="py-8 text-center text-sm text-[#858B81] dark:text-[#A7B1A5]">
                Create your first habit to see your weekly progress.
              </Text>
            ) : (
              <View className="flex-row justify-between">
                {last7Days.map((day) => {
                  const date = new Date(`${day.key}T00:00:00`);

                  const scheduledHabits = habits.filter((habit) =>
                    isHabitScheduledOnDate(habit.days, date),
                  );

                  const completedCount = scheduledHabits.filter((habit) =>
                    (habit.completedDates || []).includes(day.key),
                  ).length;

                  const percentage =
                    scheduledHabits.length > 0
                      ? Math.round(
                          (completedCount / scheduledHabits.length) * 100,
                        )
                      : null;

                  return (
                    <View key={day.key} className="items-center">
                      <Text className="mb-2 text-[10px] font-medium text-[#858B81] dark:text-[#A7B1A5]">
                        {percentage === null ? "—" : `${percentage}%`}
                      </Text>

                      <View className="h-24 w-7 justify-end overflow-hidden rounded-full bg-[#EEF1E8] dark:bg-[#2B392E]">
                        {percentage !== null && (
                          <View
                            className="w-full rounded-full bg-[#789477] dark:bg-[#86A88A]"
                            style={{ height: `${percentage}%` }}
                          />
                        )}
                      </View>

                      <Text
                        className={`mt-2 text-xs ${
                          day.isToday
                            ? "font-bold text-[#526B55] dark:text-[#A7C5A8]"
                            : "text-[#858B81] dark:text-[#A7B1A5]"
                        }`}
                      >
                        {day.label}
                      </Text>
                    </View>
                  );
                })}
              </View>
            )}
          </View>

          <Text className="mb-3 text-base font-bold text-[#252B25] dark:text-[#F0F3ED]">
            Habit streaks
          </Text>

          {habits.length === 0 ? (
            <View className="rounded-3xl border border-[#E9E9E1] dark:border-[#354238] bg-white dark:bg-[#1D251F] p-6">
              <MaterialIcons
                name="trending-up"
                size={32}
                color="#789477"
                style={{ alignSelf: "center" }}
              />

              <Text className="mt-3 text-center text-sm text-[#858B81] dark:text-[#A7B1A5]">
                Your habit streaks will appear here once you create habits.
              </Text>
            </View>
          ) : (
            habits.map((habit) => {
              const currentStreak = calculateCurrentStreak(
                habit.completedDates || [],
                habit.days,
              );

              return (
                <View
                  key={habit.id}
                  className="mb-3 flex-row items-center justify-between rounded-2xl border border-[#E9E9E1] dark:border-[#354238] bg-white dark:bg-[#1D251F] p-4"
                >
                  <View className="flex-1">
                    <Text className="font-semibold text-[#252B25] dark:text-[#F0F3ED]">
                      {habit.title}
                    </Text>

                    <Text className="mt-1 text-xs text-[#858B81] dark:text-[#A7B1A5]">
                      {habit.category}
                    </Text>
                  </View>

                  <View className="flex-row items-center gap-1">
                    <MaterialIcons
                      name="local-fire-department"
                      size={18}
                      color="#C18A45"
                    />

                    <Text className="font-bold text-[#526B55] dark:text-[#A7C5A8]">
                      {currentStreak} days
                    </Text>
                  </View>
                </View>
              );
            })
          )}
        </ScrollView>
      </SafeAreaView>
    </SwipeTabScreen>
  );
};

export default ProgressScreen;
