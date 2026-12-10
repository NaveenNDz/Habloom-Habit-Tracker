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

import { login, getAuthErrorMessage } from "@/service/authService";

const LoginScreen = () => {
  const router = useRouter();

  const { showLoader, hideLoader } = useLoader();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      showLoader();

      await login(email, password);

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
      

        <View className="items-center mb-10">
          <View className="mb-5 h-20 w-20 items-center justify-center rounded-[28px] bg-[#526B55] dark:bg-[#3D5A43]">
            <MaterialIcons name="spa" size={42} color="white" />
          </View>

          <Text className="text-4xl font-bold tracking-tight text-[#252B25] dark:text-[#F0F3ED]">
            Habloom
          </Text>

          <Text className="mt-2 text-sm text-[#858B81] dark:text-[#A7B1A5]">
            Grow better, one habit at a time.
          </Text>
        </View>

        

        <View className="rounded-[30px] border border-[#E9E9E1] dark:border-[#354238] bg-white dark:bg-[#1D251F] p-6">
          <Text className="text-2xl font-bold text-[#252B25] dark:text-[#F0F3ED]">
            Welcome back
          </Text>

          <Text className="mb-7 mt-2 text-sm text-[#858B81] dark:text-[#A7B1A5]">
            Sign in to continue your journey.
          </Text>

         

          {error ? (
            <View className="p-3 mb-5 rounded-xl bg-red-50 dark:bg-[#3B2525]">
              <Text className="text-sm text-red-600 dark:text-[#F2A7A0]">{error}</Text>
            </View>
          ) : null}

          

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
            className="mb-5 rounded-2xl border border-[#E9E9E1] dark:border-[#354238] bg-[#FAFAF7] dark:bg-[#252F27] px-4 py-4 text-[#252B25] dark:text-[#F0F3ED]"
          />

          

          <Text className="mb-2 text-sm font-semibold text-[#526B55] dark:text-[#A7C5A8]">
            Password
          </Text>

          <View className="mb-7 flex-row items-center rounded-2xl border border-[#E9E9E1] dark:border-[#354238] bg-[#FAFAF7] dark:bg-[#252F27]">
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              placeholderTextColor="#A1A69D"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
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
            onPress={() => router.push("/(auth)/forgot-password")}
            className="self-end mt-3 mb-6"
          >
            <Text className="text-sm font-semibold text-[#526B55] dark:text-[#A7C5A8]">
              Forgot password?
            </Text>
          </TouchableOpacity>

         

          <TouchableOpacity
            onPress={handleLogin}
            activeOpacity={0.8}
            className="items-center rounded-2xl bg-[#526B55] dark:bg-[#3D5A43] py-4"
          >
            <Text className="text-base font-bold text-white">Sign in</Text>
          </TouchableOpacity>
        </View>


        <TouchableOpacity
          onPress={() => router.push("/(auth)/register")}
          className="items-center mt-8"
        >
          <Text className="text-sm text-[#858B81] dark:text-[#A7B1A5]">
            Don't have an account?{" "}
            <Text className="font-bold text-[#526B55] dark:text-[#A7C5A8]">Create account</Text>
          </Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;
