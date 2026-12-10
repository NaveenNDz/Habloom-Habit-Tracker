import { useLocalSearchParams, useRouter } from "expo-router";
import { useHabits } from "@/hook/useHabits";
import { MaterialIcons } from "@expo/vector-icons";
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { calculateStreak, getTodayDate } from "@/utils/streakUtils";

const HabitDetailScreen = () => {
  const router = useRouter();

  const { id } = useLocalSearchParams<{ id: string }>();

  const { habits, removeHabit, completeHabit } = useHabits();

  const habit = habits.find((item) => item.id === id);


  if(!habit){

    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-[#F7F6F0] dark:bg-[#121712]">

        <Text className="text-lg font-bold text-[#252B25] dark:text-[#F0F3ED]">
          Habit not found
        </Text>

        <TouchableOpacity onPress={() => router.back()} className="mt-4">
          <Text className="font-semibold text-[#526B55] dark:text-[#A7C5A8]">
            Go back
          </Text>
        </TouchableOpacity>

      </SafeAreaView>
    );
  }

  const completed = habit.completedDates.includes(getTodayDate());

  const streak = calculateStreak(habit.completedDates);

  const handleDelete = () => {
    
    Alert.alert(
        "Delete habit",
        "Are you sure you want to delete this habit?",
        [
            {
                text: "Cancel",
                style: "cancel",
            },
            {
                text: "Delete",
                style: "destructive",
                onPress:async () => {
                    try{
                        await removeHabit(habit.id);
                        router.back();
                    }catch(error){
                        Alert.alert("Error", "Unable to delete this habit.");
                    }
                },
            },
        ]
    );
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

        <View className="flex-row items-center">

          <TouchableOpacity
            onPress={() => router.push({
              pathname: "/habit/form",
              params: { id: habit.id },
            })}
            className="mr-5"
          >
            <MaterialIcons name="edit" size={23} color="#526B55" />
          </TouchableOpacity>

          <TouchableOpacity onPress={handleDelete}>
            <MaterialIcons name="delete-outline" size={25} color="#C65D52" />
          </TouchableOpacity>

        </View>

      </View>

      <ScrollView className="flex-1 px-5 pt-4">

        <View className="mb-5 rounded-3xl border border-[#E9E9E1] dark:border-[#354238] bg-white dark:bg-[#1D251F] p-5">

          <View className="flex-row items-center">

            <View
              className="items-center justify-center mr-4 h-14 w-14 rounded-2xl"
              style={{ backgroundColor: `${habit.color}20` }}
            >
              <MaterialIcons
                name={habit.icon as keyof typeof MaterialIcons.glyphMap}
                size={27}
                color={habit.color}
              />
            </View>

            <View className="flex-1">

              <Text className="text-xl font-bold text-[#252B25] dark:text-[#F0F3ED]">
                {habit.title}
              </Text>

              <Text className="mt-1 text-sm text-[#858B81] dark:text-[#A7B1A5]">
                {habit.category}
              </Text>

            </View>

          </View>

          {habit.description ? (
            <Text className="mt-5 text-sm leading-6 text-[#687166] dark:text-[#A7B1A5]">
              {habit.description}
            </Text>
          ) : null}

        </View>

        <View className="flex-row mb-5">

          <View className="items-center flex-1 p-4 mr-2 bg-white dark:bg-[#1D251F] rounded-2xl">
            <Text className="text-2xl font-bold text-[#C18A45]">
              {streak}
            </Text>
            <Text className="mt-1 text-xs text-[#858B81] dark:text-[#A7B1A5]">
              Current streak
            </Text>
          </View>

          <View className="items-center flex-1 p-4 bg-white dark:bg-[#1D251F] rounded-2xl">
            <Text className="text-2xl font-bold text-[#526B55] dark:text-[#A7C5A8]">
              {habit.completedDates.length}
            </Text>
            <Text className="mt-1 text-xs text-[#858B81] dark:text-[#A7B1A5]">
              Total completed days
            </Text>
          </View>

        </View>

        <TouchableOpacity
          onPress={() => completeHabit(habit)}
          className={`mb-8 items-center rounded-2xl py-4 ${
            completed
              ? "border border-[#526B55] dark:border-[#86A88A] bg-white dark:bg-[#1D251F]"
              : "bg-[#526B55] dark:bg-[#3D5A43]"
          }`}
        >
          <Text className={`font-semibold ${
            completed ? "text-[#526B55] dark:text-[#A7C5A8]" : "text-white"
          }`}>
            {completed
              ? "Mark as not completed"
              : "Mark today complete"}
          </Text>
        </TouchableOpacity>

      </ScrollView>

    </SafeAreaView>
  );
};

export default HabitDetailScreen;
