
import { View, Text, TouchableOpacity } from "react-native";

import { useAuth } from "@/hook/useAuth";

const HomeScreen = () => {

  const { user, logout } = useAuth();

  return (
    <View className="flex-1 items-center justify-center bg-[#F7F6F0] px-6">

      <Text className="text-3xl font-bold text-[#252B25]">
        Welcome to Habloom!
      </Text>

      <Text className="mt-3 text-[#858B81]">
        {user?.email}
      </Text>

      <TouchableOpacity
        onPress={logout}
        className="mt-8 rounded-2xl bg-[#526B55] px-10 py-4"
      >
        <Text className="font-bold text-white">
          Logout
        </Text>
      </TouchableOpacity>

    </View>
  );
};

export default HomeScreen;
