import { useLoader } from "@/hook/useLoader";
import { getAuthErrorMessage, register } from "@/service/authService";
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

const RegisterScreen = () => {
  const router = useRouter();
  const { showLoader, hideLoader } = useLoader();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async () => {
    setError("");

    if (!name.trim() || !email.trim() || !password) {
      setError("Please complete all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    try {
      showLoader();
      await register(name, email, password);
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
        <View className="mb-7 items-center">
          <View className="mb-3 h-14 w-14 items-center justify-center rounded-2xl bg-[#526B55]">
            <MaterialIcons name="spa" size={30} color="#FFFFFF" />
          </View>
          <Text className="text-3xl font-bold text-[#252B25]">
            Join Habloom
          </Text>
          <Text className="mt-2 text-sm text-[#858B81]">
            Start building a life you feel good about.
          </Text>
        </View>

        <View className="rounded-3xl border border-[#E9E9E1] bg-white p-6">
          <Text className="mb-5 text-xl font-bold text-[#252B25]">
            Create your account
          </Text>

          {error ? (
            <View className="mb-4 rounded-xl bg-red-50 p-3">
              <Text className="text-sm text-red-700">{error}</Text>
            </View>
          ) : null}

          <Text className="mb-2 text-sm font-semibold text-[#526B55]">
            Full name
          </Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Your name"
            placeholderTextColor="#A1A69D"
            autoCapitalize="words"
            className="mb-4 rounded-2xl border border-[#E9E9E1] bg-[#FAFAF7] px-4 py-4 text-[#252B25]"
          />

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
            className="mb-4 rounded-2xl border border-[#E9E9E1] bg-[#FAFAF7] px-4 py-4 text-[#252B25]"
          />

          <Text className="mb-2 text-sm font-semibold text-[#526B55]">
            Password
          </Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="At least 6 characters"
            placeholderTextColor="#A1A69D"
            secureTextEntry
            className="mb-6 rounded-2xl border border-[#E9E9E1] bg-[#FAFAF7] px-4 py-4 text-[#252B25]"
          />

          <TouchableOpacity
            onPress={handleRegister}
            className="items-center rounded-2xl bg-[#526B55] py-4"
          >
            <Text className="font-semibold text-white">Create account</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={() => router.back()}
          className="mt-6 items-center"
        >
          <Text className="text-sm text-[#858B81]">
            Already have an account?{" "}
            <Text className="font-bold text-[#526B55]">Sign in</Text>
          </Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default RegisterScreen;
