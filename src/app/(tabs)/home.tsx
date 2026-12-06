import { Text, View } from "react-native";

import { useAuth } from "@/hook/useAuth";

const HomeScreen = () => {
  const { user, logout } = useAuth();

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-2xl font-bold">Welcome to Habloom!</Text>

      <Text className="mt-3">{user?.email}</Text>

      <Text className="mt-6 text-red-500" onPress={logout}>
        Logout
      </Text>
    </View>
  );
};

export default HomeScreen;
