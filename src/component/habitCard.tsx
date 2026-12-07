import { Habit } from "@/service/habitService";
import { calculateStreak, getTodayDate } from "@/utils/streakUtils";
import { MaterialIcons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";


interface HabitCardProps {
    habit: Habit;
    onToggle:(habit : Habit) => void;
    onPress: (id: string) => void;
}

const HabitCard = ({ habit, onToggle, onPress } : HabitCardProps) => {

    const completed = habit.completedDates.includes(getTodayDate());

    const streak = calculateStreak(habit.completedDates);

    return (
    <View className="mb-3 flex-row items-center rounded-3xl border border-[#E9E9E1] bg-white p-4">

      <TouchableOpacity
        onPress={() => onPress(habit.id)}
        className="items-center justify-center w-12 h-12 mr-3 rounded-2xl"
        style={{ backgroundColor: `${habit.color}20` }}
      >
        <MaterialIcons
          name={habit.icon as keyof typeof MaterialIcons.glyphMap}
          size={23}
          color={habit.color}
        />
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => onPress(habit.id)}
        className="flex-1"
      >
        <Text
          className={`text-base font-semibold ${
            completed
              ? "text-[#858B81] line-through"
              : "text-[#252B25]"
          }`}
        >
          {habit.title}
        </Text>

        <View className="flex-row items-center mt-1">

          <Text className="text-xs text-[#858B81]">
            {habit.category}
          </Text>

          <MaterialIcons
            name="local-fire-department"
            size={14}
            color="#D68A43"
            style={{ marginLeft: 12 }}
          />

          <Text className="ml-1 text-xs text-[#B8793D]">
            {streak} day streak
          </Text>

        </View>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => onToggle(habit)}
        className={`h-10 w-10 items-center justify-center rounded-full border-2 ${
          completed
            ? "border-[#526B55] bg-[#526B55]"
            : "border-[#D7DDD2] bg-white"
        }`}
      >
        {completed ? (
          <MaterialIcons name="check" size={21} color="white" />
        ) : null}
      </TouchableOpacity>

    </View>
  );
}

export default HabitCard;