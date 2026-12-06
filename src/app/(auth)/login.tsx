import { useLoader } from "@/hook/useLoader";
import { getAuthErrorMessage, login } from "@/service/authService";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const LoginScreen = () => {
  const router = useRouter();
  const { showLoader, hideLoader } = useLoader();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter both email and password.");
      return;
    }

    try {
      showLoader();
      await login(email, password);
      router.replace("/(tabs)/home");
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      hideLoader();
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F7F6F0]">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1 justify-center px-6"
      >
        <View className="mb-9 items-center">
          <View className="mb-4 h-16 w-16 items-center justify-center rounded-3xl bg-[#526B55]">
            <MaterialIcons name="spa" size={34} color="#FFFFFF" />
          </View>
          <Text className="text-4xl font-bold tracking-tight text-[#252B25]">
            Habloom
          </Text>
          <Text className="mt-2 text-sm text-[#858B81]">
            Grow better, one habit at a time.
          </Text>
        </View>

        <View className="rounded-3xl border border-[#E9E9E1] bg-white p-6">
          <Text className="mb-1 text-2xl font-bold text-[#252B25]">
            Welcome back
          </Text>
          <Text className="mb-6 text-sm text-[#858B81]">
            Sign in to continue your progress.
          </Text>

          {error ? (
            <View className="mb-4 rounded-xl bg-red-50 p-3">
              <Text className="text-sm text-red-700">{error}</Text>
            </View>
          ) : null}

          <Text className="mb-2 text-sm font-semibold text-[#526B55]">
            Email address
          </Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            placeholderTextColor="#A1A69D"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            className="mb-5 rounded-2xl border border-[#E9E9E1] bg-[#FAFAF7] px-4 py-4 text-[#252B25]"
          />

          <Text className="mb-2 text-sm font-semibold text-[#526B55]">
            Password
          </Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            placeholderTextColor="#A1A69D"
            secureTextEntry
            className="mb-6 rounded-2xl border border-[#E9E9E1] bg-[#FAFAF7] px-4 py-4 text-[#252B25]"
          />

          <TouchableOpacity
            onPress={handleLogin}
            className="items-center rounded-2xl bg-[#526B55] py-4"
          >
            <Text className="text-base font-semibold text-white">Sign in</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={() => router.push("/(auth)/register")}
          className="mt-7 items-center"
        >
          <Text className="text-sm text-[#858B81]">
            New to Habloom?{" "}
            <Text className="font-bold text-[#526B55]">Create an account</Text>
          </Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;
