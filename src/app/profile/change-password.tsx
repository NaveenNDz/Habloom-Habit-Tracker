import { useAuth } from "@/hook/useAuth";
import {
  changeUserPassword,
  getAuthErrorMessage,
} from "@/service/authService";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ChangePasswordScreen = () => {
  const router = useRouter();
  const { user } = useAuth();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      Alert.alert("Missing information", "Please fill in all password fields.");
      return;
    }

    if (newPassword.length < 6) {
      Alert.alert(
        "Weak password",
        "Your new password must contain at least 6 characters."
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert("Password mismatch", "Your new passwords do not match.");
      return;
    }

    if (currentPassword === newPassword) {
      Alert.alert(
        "Invalid password",
        "Your new password must be different from your current password."
      );
      return;
    }

    if (!user) return;

    try {
      setSaving(true);

      await changeUserPassword(user, currentPassword, newPassword);

      Alert.alert("Success", "Your password has been changed.", [
        {
          text: "OK",
          onPress: () => router.back(),
        },
      ]);
    } catch (error) {
      Alert.alert("Password change failed", getAuthErrorMessage(error));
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

        <Text className="text-2xl font-bold text-[#252B25] dark:text-[#F0F3ED]">
          Change Password
        </Text>
      </View>

      <Text className="mb-5 text-sm leading-6 text-[#858B81] dark:text-[#A7B1A5]">
        Enter your current password, then choose a new password for your account.
      </Text>

      <Text className="mb-2 text-sm font-semibold text-[#252B25] dark:text-[#F0F3ED]">
        Current password
      </Text>
      <TextInput
        value={currentPassword}
        onChangeText={setCurrentPassword}
        placeholder="Enter current password"
        placeholderTextColor="#A0A59C"
        secureTextEntry
        autoCapitalize="none"
        className="mb-5 rounded-2xl border border-[#E9E9E1] dark:border-[#354238] bg-white dark:bg-[#1D251F] px-4 py-4 text-base text-[#252B25] dark:text-[#F0F3ED]"
      />

      <Text className="mb-2 text-sm font-semibold text-[#252B25] dark:text-[#F0F3ED]">
        New password
      </Text>
      <TextInput
        value={newPassword}
        onChangeText={setNewPassword}
        placeholder="Enter new password"
        placeholderTextColor="#A0A59C"
        secureTextEntry
        autoCapitalize="none"
        className="mb-5 rounded-2xl border border-[#E9E9E1] dark:border-[#354238] bg-white dark:bg-[#1D251F] px-4 py-4 text-base text-[#252B25] dark:text-[#F0F3ED]"
      />

      <Text className="mb-2 text-sm font-semibold text-[#252B25] dark:text-[#F0F3ED]">
        Confirm new password
      </Text>
      <TextInput
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        placeholder="Confirm new password"
        placeholderTextColor="#A0A59C"
        secureTextEntry
        autoCapitalize="none"
        className="rounded-2xl border border-[#E9E9E1] dark:border-[#354238] bg-white dark:bg-[#1D251F] px-4 py-4 text-base text-[#252B25] dark:text-[#F0F3ED]"
      />

      <TouchableOpacity
        onPress={handleChangePassword}
        disabled={saving}
        className="mt-7 items-center rounded-2xl bg-[#526B55] dark:bg-[#3D5A43] py-4"
      >
        {saving ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="font-bold text-white">Update Password</Text>
        )}
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default ChangePasswordScreen;