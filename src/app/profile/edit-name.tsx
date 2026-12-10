import { useAuth } from "@/hook/useAuth";
import { updateUserName, getAuthErrorMessage } from "@/service/authService";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const EditNameScreen = () => {
  const router = useRouter();
  const { user } = useAuth();

  const [name, setName] = useState(user?.displayName || "");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setName(user?.displayName || "");
  }, [user]);

  const handleSave = async () => {
    const cleanName = name.trim();

    if (!cleanName) {
      Alert.alert("Invalid name", "Please enter your name.");
      return;
    }

    if (cleanName === user?.displayName) {
      router.back();
      return;
    }

    if (!user) return;

    try {
      setSaving(true);

      await updateUserName(user, cleanName);

      Alert.alert("Success", "Your name has been updated.", [
        {
          text: "OK",
          onPress: () => router.back(),
        },
      ]);
    } catch (error) {
      Alert.alert("Update failed", getAuthErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F7F6F0] dark:bg-[#121712] px-5 pt-3">
      <View className="flex-row items-center mb-8">
        <TouchableOpacity
          onPress={() => router.back()}
          className="items-center justify-center w-10 h-10 mr-3 bg-white dark:bg-[#1D251F] rounded-xl"
        >
          <MaterialIcons name="arrow-back" size={22} color="#252B25" />
        </TouchableOpacity>

        <Text className="text-2xl font-bold text-[#252B25] dark:text-[#F0F3ED]">Edit Name</Text>
      </View>

      <Text className="mb-2 text-sm font-semibold text-[#252B25] dark:text-[#F0F3ED]">
        Display name
      </Text>

      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Enter your name"
        placeholderTextColor="#A0A59C"
        autoCapitalize="words"
        className="rounded-2xl border border-[#E9E9E1] dark:border-[#354238] bg-white dark:bg-[#1D251F] px-4 py-4 text-base text-[#252B25] dark:text-[#F0F3ED]"
      />

      <Text className="mt-2 text-xs text-[#858B81] dark:text-[#A7B1A5]">
        This name will appear on your profile.
      </Text>

      <TouchableOpacity
        onPress={handleSave}
        disabled={saving}
        className="mt-7 items-center rounded-2xl bg-[#526B55] dark:bg-[#3D5A43] py-4"
      >
        {saving ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="font-bold text-white">Save Changes</Text>
        )}
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default EditNameScreen;
