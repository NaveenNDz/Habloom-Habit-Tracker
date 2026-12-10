import { useHabits } from "@/hook/useHabits";
import HabitCard from "@/component/habitCard";

import { MaterialIcons } from "@expo/vector-icons";
import { Href, useRouter } from "expo-router";

import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

const AllHabitsScreen = () => {
  const router = useRouter();

  const {
    habits,
    loading,
    error,
    refreshHabits,
    completeHabit,
  } = useHabits();

  return (
    <SafeAreaView className="flex-1 bg-[#F7F6F0] dark:bg-[#121712] px-5 pt-3">
      <View className="flex-row items-center mb-6">
        <TouchableOpacity
          onPress={() => router.back()}
          className="items-center justify-center w-10 h-10 mr-3 bg-white dark:bg-[#1D251F] rounded-xl"
        >
          <MaterialIcons
            name="arrow-back"
            size={22}
            color="#252B25"
          />
        </TouchableOpacity>

        <View className="flex-1">
          <Text className="text-2xl font-bold text-[#252B25] dark:text-[#F0F3ED]">
            All Habits
          </Text>

          <Text className="mt-1 text-sm text-[#858B81] dark:text-[#A7B1A5]">
            Manage all your created habits.
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => router.push("/habit/form")}
          className="h-11 w-11 items-center justify-center rounded-2xl bg-[#526B55] dark:bg-[#3D5A43]"
        >
          <MaterialIcons name="add" size={26} color="white" />
        </TouchableOpacity>
      </View>

      <View className="flex-row items-center justify-between mb-4">
        <Text className="text-base font-bold text-[#252B25] dark:text-[#F0F3ED]">
          Your collection
        </Text>

        <Text className="text-sm text-[#858B81] dark:text-[#A7B1A5]">
          {habits.length} habits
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
          data={habits}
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
            <View className="mt-10 items-center rounded-3xl border border-[#E9E9E1] dark:border-[#354238] bg-white dark:bg-[#1D251F] px-7 py-10">
              <View className="h-16 w-16 items-center justify-center rounded-full bg-[#EEF1E8] dark:bg-[#2B392E]">
                <MaterialIcons
                  name="checklist"
                  size={34}
                  color="#526B55"
                />
              </View>

              <Text className="mt-4 text-lg font-bold text-[#252B25] dark:text-[#F0F3ED]">
                No habits yet
              </Text>

              <Text className="mt-2 text-center text-sm leading-6 text-[#858B81] dark:text-[#A7B1A5]">
                Create your first habit and start building a better routine.
              </Text>

              <TouchableOpacity
                onPress={() => router.push("/habit/form")}
                className="mt-5 rounded-2xl bg-[#526B55] dark:bg-[#3D5A43] px-5 py-3"
              >
                <Text className="font-semibold text-white">
                  Create a habit
                </Text>
              </TouchableOpacity>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
};

export default AllHabitsScreen;
