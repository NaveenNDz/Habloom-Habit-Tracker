import { useState } from "react";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import {
  ActivityIndicator,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { resetPassword } from "@/service/authService";

const ForgotPasswordScreen = () => {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleResetPassword = async () => {
    setError("");
    setSuccess(false);

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);

      await resetPassword(email);

      setSuccess(true);
    } catch (error) {
      const code =
        typeof error === "object" && error !== null && "code" in error
          ? String(error.code)
          : "";

      if (code === "auth/invalid-email") {
        setError("Please enter a valid email address.");
      } else if (code === "auth/too-many-requests") {
        setError("Too many attempts. Please try again later.");
      } else {
        setError("Unable to send the reset email. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F7F6F0] dark:bg-[#121712]">
      <View className="justify-center flex-1 px-6">
        <TouchableOpacity
          onPress={() => router.back()}
          className="items-center justify-center mb-10 bg-white dark:bg-[#1D251F] h-11 w-11 rounded-xl"
        >
          <MaterialIcons name="arrow-back" size={22} color="#252B25" />
        </TouchableOpacity>

        <View className="mb-7 h-16 w-16 items-center justify-center rounded-2xl bg-[#526B55] dark:bg-[#3D5A43]">
          <MaterialIcons name="lock-reset" size={34} color="white" />
        </View>

        <Text className="text-3xl font-bold text-[#252B25] dark:text-[#F0F3ED]">
          Forgot Password?
        </Text>

        <Text className="mb-8 mt-3 text-sm leading-6 text-[#858B81] dark:text-[#A7B1A5]">
          Don't worry. Enter your registered email address and we'll send you
          instructions to reset your password.
        </Text>

        <View className="rounded-[30px] border border-[#E9E9E1] dark:border-[#354238] bg-white dark:bg-[#1D251F] p-6">
          <Text className="mb-2 text-sm font-semibold text-[#526B55] dark:text-[#A7C5A8]">
            Email address
          </Text>

          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your registered email"
            placeholderTextColor="#A1A69D"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            editable={!loading}
            className="rounded-2xl border border-[#E9E9E1] dark:border-[#354238] bg-[#FAFAF7] dark:bg-[#252F27] px-4 py-4 text-[#252B25] dark:text-[#F0F3ED]"
          />

          {error ? (
            <View className="p-3 mt-4 rounded-xl bg-red-50 dark:bg-[#3B2525]">
              <Text className="text-sm text-red-600 dark:text-[#F2A7A0]">{error}</Text>
            </View>
          ) : null}

          {success ? (
            <View className="mt-4 rounded-xl bg-[#EEF1E8] dark:bg-[#2B392E] p-3">
              <Text className="text-sm leading-5 text-[#526B55] dark:text-[#A7C5A8]">
                A password reset link has been sent to your email. Please check
                your inbox.
              </Text>
            </View>
          ) : null}

          <TouchableOpacity
            onPress={handleResetPassword}
            disabled={loading}
            activeOpacity={0.8}
            className="mt-6 items-center rounded-2xl bg-[#526B55] dark:bg-[#3D5A43] py-4"
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="font-bold text-white">Send Reset Link</Text>
            )}
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={() => router.back()}
          className="items-center mt-7"
        >
          <Text className="text-sm text-[#858B81] dark:text-[#A7B1A5]">
            Remember your password?{" "}
            <Text className="font-bold text-[#526B55] dark:text-[#A7C5A8]">Sign in</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ForgotPasswordScreen;
