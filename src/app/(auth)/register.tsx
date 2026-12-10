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
    <SafeAreaView className="flex-1 bg-[#F7F6F0] dark:bg-[#121712]">

      <KeyboardAvoidingView
        className="justify-center flex-1 px-6"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >

        <View className="items-center mb-8">

          <View className="mb-4 h-16 w-16 items-center justify-center rounded-3xl bg-[#526B55] dark:bg-[#3D5A43]">

            <MaterialIcons
              name="spa"
              size={36}
              color="white"
            />

          </View>

          <Text className="text-3xl font-bold text-[#252B25] dark:text-[#F0F3ED]">
            Join Habloom
          </Text>

          <Text className="mt-2 text-center text-sm text-[#858B81] dark:text-[#A7B1A5]">
            Start building a life you feel good about.
          </Text>

        </View>


        <View className="rounded-[30px] border border-[#E9E9E1] dark:border-[#354238] bg-white dark:bg-[#1D251F] p-6">

          <Text className="mb-1 text-2xl font-bold text-[#252B25] dark:text-[#F0F3ED]">
            Create account
          </Text>

          <Text className="mb-6 text-sm text-[#858B81] dark:text-[#A7B1A5]">
            Enter your details to get started.
          </Text>


          {error ? (
            <View className="p-3 mb-4 rounded-xl bg-red-50 dark:bg-[#3B2525]">
              <Text className="text-sm text-red-600 dark:text-[#F2A7A0]">
                {error}
              </Text>
            </View>
          ) : null}


          <Text className="mb-2 text-sm font-semibold text-[#526B55] dark:text-[#A7C5A8]">
            Full name
          </Text>

          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Enter your full name"
            placeholderTextColor="#A1A69D"
            autoCapitalize="words"
            className="mb-4 rounded-2xl border border-[#E9E9E1] dark:border-[#354238] bg-[#FAFAF7] dark:bg-[#252F27] px-4 py-4 text-[#252B25] dark:text-[#F0F3ED]"
          />


          <Text className="mb-2 text-sm font-semibold text-[#526B55] dark:text-[#A7C5A8]">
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
            className="mb-4 rounded-2xl border border-[#E9E9E1] dark:border-[#354238] bg-[#FAFAF7] dark:bg-[#252F27] px-4 py-4 text-[#252B25] dark:text-[#F0F3ED]"
          />


          <Text className="mb-2 text-sm font-semibold text-[#526B55] dark:text-[#A7C5A8]">
            Password
          </Text>

          <View className="mb-6 flex-row items-center rounded-2xl border border-[#E9E9E1] dark:border-[#354238] bg-[#FAFAF7] dark:bg-[#252F27]">

            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="At least 6 characters"
              placeholderTextColor="#A1A69D"
              secureTextEntry={!showPassword}
              className="flex-1 px-4 py-4 text-[#252B25] dark:text-[#F0F3ED]"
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


          <TouchableOpacity
            onPress={handleRegister}
            activeOpacity={0.8}
            className="items-center rounded-2xl bg-[#526B55] dark:bg-[#3D5A43] py-4"
          >
            <Text className="font-bold text-white">
              Create account
            </Text>
          </TouchableOpacity>

        </View>


        <TouchableOpacity
          onPress={() => router.replace("/(auth)/login")}
          className="items-center mt-7"
        >
          <Text className="text-sm text-[#858B81] dark:text-[#A7B1A5]">
            Already have an account?{" "}
            <Text className="font-bold text-[#526B55] dark:text-[#A7C5A8]">
              Sign in
            </Text>
          </Text>
        </TouchableOpacity>

      </KeyboardAvoidingView>

    </SafeAreaView>
  );
};

export default RegisterScreen;
