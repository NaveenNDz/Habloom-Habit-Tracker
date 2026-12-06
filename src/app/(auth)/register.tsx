
import { useState } from "react";

import { useRouter } from "expo-router";

import { MaterialIcons } from "@expo/vector-icons";

import {
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { useLoader } from "@/hook/useLoader";

import {
  register,
  getAuthErrorMessage,
} from "@/service/authService";

const RegisterScreen = () => {

  const router = useRouter();

  const { showLoader, hideLoader } = useLoader();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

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

    } catch (error) {
      setError(getAuthErrorMessage(error));

    } finally {
      hideLoader();
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F7F6F0]">

      <KeyboardAvoidingView
        className="justify-center flex-1 px-6"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >

        {/* Logo and heading */}

        <View className="items-center mb-8">

          <View className="mb-4 h-16 w-16 items-center justify-center rounded-3xl bg-[#526B55]">

            <MaterialIcons
              name="spa"
              size={36}
              color="white"
            />

          </View>

          <Text className="text-3xl font-bold text-[#252B25]">
            Join Habloom
          </Text>

          <Text className="mt-2 text-center text-sm text-[#858B81]">
            Start building a life you feel good about.
          </Text>

        </View>

        {/* Registration form */}

        <View className="rounded-[30px] border border-[#E9E9E1] bg-white p-6">

          <Text className="mb-1 text-2xl font-bold text-[#252B25]">
            Create account
          </Text>

          <Text className="mb-6 text-sm text-[#858B81]">
            Enter your details to get started.
          </Text>

          {/* Error */}

          {error ? (
            <View className="p-3 mb-4 rounded-xl bg-red-50">
              <Text className="text-sm text-red-600">
                {error}
              </Text>
            </View>
          ) : null}

          {/* Name */}

          <Text className="mb-2 text-sm font-semibold text-[#526B55]">
            Full name
          </Text>

          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Enter your full name"
            placeholderTextColor="#A1A69D"
            autoCapitalize="words"
            className="mb-4 rounded-2xl border border-[#E9E9E1] bg-[#FAFAF7] px-4 py-4 text-[#252B25]"
          />

          {/* Email */}

          <Text className="mb-2 text-sm font-semibold text-[#526B55]">
            Email address
          </Text>

          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            placeholderTextColor="#A1A69D"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            className="mb-4 rounded-2xl border border-[#E9E9E1] bg-[#FAFAF7] px-4 py-4 text-[#252B25]"
          />

          {/* Password */}

          <Text className="mb-2 text-sm font-semibold text-[#526B55]">
            Password
          </Text>

          <View className="mb-6 flex-row items-center rounded-2xl border border-[#E9E9E1] bg-[#FAFAF7]">

            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="At least 6 characters"
              placeholderTextColor="#A1A69D"
              secureTextEntry={!showPassword}
              className="flex-1 px-4 py-4 text-[#252B25]"
            />

            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              className="px-4"
            >
              <MaterialIcons
                name={showPassword ? "visibility-off" : "visibility"}
                size={22}
                color="#858B81"
              />
            </TouchableOpacity>

          </View>

          {/* Register button */}

          <TouchableOpacity
            onPress={handleRegister}
            activeOpacity={0.8}
            className="items-center rounded-2xl bg-[#526B55] py-4"
          >
            <Text className="font-bold text-white">
              Create account
            </Text>
          </TouchableOpacity>

        </View>

        {/* Login navigation */}

        <TouchableOpacity
          onPress={() => router.replace("/(auth)/login")}
          className="items-center mt-7"
        >
          <Text className="text-sm text-[#858B81]">
            Already have an account?{" "}
            <Text className="font-bold text-[#526B55]">
              Sign in
            </Text>
          </Text>
        </TouchableOpacity>

      </KeyboardAvoidingView>

    </SafeAreaView>
  );
};

export default RegisterScreen;
