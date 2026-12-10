import { useAuth } from "@/hook/useAuth";
import { useHabits } from "@/hook/useHabits";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import * as FileSystem from "expo-file-system/legacy";
import { useRouter } from "expo-router";

import { useEffect, useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import SwipeTabScreen from "@/component/swipeTabScreen";
import { useTheme, ThemeMode } from "@/context/themeContext";
import { useColorScheme } from "nativewind";

const ProfileScreen = () => {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { habits } = useHabits();
  const { theme, setTheme } = useTheme();
  const { colorScheme } = useColorScheme();

  const [avatarUri, setAvatarUri] = useState<string | null>(null);

  const avatarStorageKey = user ? `avatar_${user.uid}` : "avatar_guest";

  useEffect(() => {
    let active = true;

    const loadAvatar = async () => {
      try {
        const savedAvatar = await AsyncStorage.getItem(avatarStorageKey);

        if (!savedAvatar) {
          if (active) setAvatarUri(null);
          return;
        }

        const fileInfo = await FileSystem.getInfoAsync(savedAvatar);

        if (fileInfo.exists) {
          if (active) setAvatarUri(savedAvatar);
        } else {
          await AsyncStorage.removeItem(avatarStorageKey);
          if (active) setAvatarUri(null);
        }
      } catch {
        if (active) {
          setAvatarUri(null);
        }
      }
    };

    loadAvatar();

    return () => {
      active = false;
    };
  }, [avatarStorageKey]);

  const pickAvatar = async (fromCamera: boolean) => {
    try {
      if (fromCamera) {
        const permission = await ImagePicker.requestCameraPermissionsAsync();

        if (!permission.granted) {
          Alert.alert(
            "Permission required",
            "Camera permission is needed to take a profile photo.",
          );
          return;
        }
      } else {
        const permission =
          await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permission.granted) {
          Alert.alert(
            "Permission required",
            "Gallery permission is needed to choose a photo.",
          );
          return;
        }
      }

      const result = fromCamera
        ? await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.7,
          })
        : await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.7,
          });

      if (result.canceled || !result.assets[0]?.uri) {
        return;
      }

      const selectedImage = result.assets[0].uri;

      if (!FileSystem.documentDirectory) {
        throw new Error("App storage is unavailable.");
      }

      const previousAvatar = await AsyncStorage.getItem(avatarStorageKey);
      const fileName = result.assets[0].fileName || "profile.jpg";
      const extension = fileName.split(".").pop()?.toLowerCase() || "jpg";
      const permanentUri =
        `${FileSystem.documentDirectory}avatar_${user?.uid || "guest"}_${Date.now()}.${extension}`;

      await FileSystem.copyAsync({
        from: selectedImage,
        to: permanentUri,
      });

      const fileInfo = await FileSystem.getInfoAsync(permanentUri);

      if (!fileInfo.exists) {
        throw new Error("The profile photo could not be saved.");
      }

      await AsyncStorage.setItem(avatarStorageKey, permanentUri);
      setAvatarUri(permanentUri);

      if (
        previousAvatar &&
        previousAvatar !== permanentUri &&
        previousAvatar.startsWith(FileSystem.documentDirectory)
      ) {
        await FileSystem.deleteAsync(previousAvatar, { idempotent: true }).catch(() => {});
      }

      Alert.alert("Success", "Profile picture updated.");
    } catch {
      Alert.alert("Error", "Could not update your profile picture.");
    }
  };

  const handleAvatarPress = () => {
    Alert.alert("Profile photo", "Choose an option", [
      {
        text: "Take photo",
        onPress: () => {
          void pickAvatar(true);
        },
      },
      {
        text: "Choose from gallery",
        onPress: () => {
          void pickAvatar(false);
        },
      },
      {
        text: "Cancel",
        style: "cancel",
      },
    ]);
  };

  const handleLogout = () => {
    Alert.alert("Sign out", "Are you sure you want to sign out?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Sign out",
        style: "destructive",
        onPress: async () => {
          try {
            await logout();
          } catch {
            Alert.alert("Error", "Could not sign out. Please try again.");
          }
        },
      },
    ]);
  };

  return (
    <SwipeTabScreen currentTab="/(tabs)/profile">
      <SafeAreaView className="flex-1 bg-[#F7F6F0] dark:bg-[#121712] px-5 pt-3">
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 25 }}
        >
          <Text className="mb-1 text-2xl font-bold text-[#252B25] dark:text-[#F0F3ED]">
            Profile
          </Text>

          <Text className="mb-6 text-sm text-[#858B81] dark:text-[#A7B1A5]">
            Manage your personal information.
          </Text>

          <View className="mb-5 items-center rounded-3xl border border-[#E9E9E1] dark:border-[#354238] bg-white dark:bg-[#1D251F] p-6">
            <TouchableOpacity
              onPress={handleAvatarPress}
              activeOpacity={0.8}
              className="relative"
            >
              {avatarUri ? (
                <Image
                  source={{ uri: avatarUri }}
                  onError={async () => {
                    setAvatarUri(null);
                    await AsyncStorage.removeItem(avatarStorageKey).catch(() => {});
                  }}
                  style={{
                    width: 105,
                    height: 105,
                    borderRadius: 55,
                  }}
                />
              ) : (
                <View className="h-[105px] w-[105px] items-center justify-center rounded-full bg-[#EEF1E8] dark:bg-[#2B392E]">
                  <MaterialIcons name="person" size={55} color="#526B55" />
                </View>
              )}

              <View className="absolute bottom-0 right-0 h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#526B55] dark:bg-[#3D5A43]">
                <MaterialIcons name="camera-alt" size={17} color="#FFFFFF" />
              </View>
            </TouchableOpacity>

            <Text className="mt-4 text-xl font-bold text-[#252B25] dark:text-[#F0F3ED]">
              {user?.displayName || "Habloom member"}
            </Text>

            <Text className="mt-1 text-sm text-[#858B81] dark:text-[#A7B1A5]">
              {user?.email || "No email available"}
            </Text>

            <View className="mt-4 rounded-full bg-[#EEF1E8] dark:bg-[#2B392E] px-4 py-2">
              <Text className="text-xs font-semibold text-[#526B55] dark:text-[#A7C5A8]">
                Habloom Member
              </Text>
            </View>

            <Text className="mt-3 text-xs text-[#A1A69D] dark:text-[#899589]">
              Tap your photo to change it.
            </Text>
          </View>

          <Text className="mb-3 text-base font-bold text-[#252B25] dark:text-[#F0F3ED]">
            Habit management
          </Text>

          <TouchableOpacity
            onPress={() => router.push("/habit/all")}
            activeOpacity={0.8}
            className="mb-6 flex-row items-center rounded-3xl border border-[#E9E9E1] dark:border-[#354238] bg-white dark:bg-[#1D251F] p-4"
          >
            <View className="h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF1E8] dark:bg-[#2B392E]">
              <MaterialIcons
                name="format-list-bulleted"
                size={25}
                color="#526B55"
              />
            </View>

            <View className="flex-1 ml-3">
              <Text className="font-semibold text-[#252B25] dark:text-[#F0F3ED]">
                View all habits
              </Text>

              <Text className="mt-1 text-xs text-[#858B81] dark:text-[#A7B1A5]">
                View, complete, edit and delete your habits.
              </Text>
            </View>

            <View className="flex-row items-center">
              <Text className="mr-2 font-bold text-[#526B55] dark:text-[#A7C5A8]">
                {habits.length}
              </Text>

              <MaterialIcons name="chevron-right" size={23} color="#858B81" />
            </View>
          </TouchableOpacity>

          <Text className="mb-3 text-base font-bold text-[#252B25] dark:text-[#F0F3ED]">
            Profile settings
          </Text>

          <View className="mb-6 overflow-hidden rounded-3xl border border-[#E9E9E1] dark:border-[#354238] bg-white dark:bg-[#1D251F]">
            <TouchableOpacity
              onPress={() => router.push("/profile/edit-name")}
              activeOpacity={0.7}
              className="flex-row items-center p-4"
            >
              <View className="h-11 w-11 items-center justify-center rounded-xl bg-[#EEF1E8] dark:bg-[#2B392E]">
                <MaterialIcons name="person-outline" size={24} color="#526B55" />
              </View>

              <View className="flex-1 ml-3">
                <Text className="font-semibold text-[#252B25] dark:text-[#F0F3ED]">Edit Name</Text>
                <Text className="mt-1 text-xs text-[#858B81] dark:text-[#A7B1A5]">
                  Change your display name
                </Text>
              </View>

              <MaterialIcons name="chevron-right" size={23} color="#858B81" />
            </TouchableOpacity>

            <View className="ml-4 h-px bg-[#E9E9E1] dark:bg-[#354238]" />

            <TouchableOpacity
              onPress={() => router.push("/profile/change-password")}
              activeOpacity={0.7}
              className="flex-row items-center p-4"
            >
              <View className="h-11 w-11 items-center justify-center rounded-xl bg-[#EEF1E8] dark:bg-[#2B392E]">
                <MaterialIcons name="lock-outline" size={24} color="#526B55" />
              </View>

              <View className="flex-1 ml-3">
                <Text className="font-semibold text-[#252B25] dark:text-[#F0F3ED]">Change Password</Text>
                <Text className="mt-1 text-xs text-[#858B81] dark:text-[#A7B1A5]">
                  Update your account password
                </Text>
              </View>

              <MaterialIcons name="chevron-right" size={23} color="#858B81" />
            </TouchableOpacity>
          </View>

          <Text className="mb-3 text-base font-bold text-[#252B25] dark:text-[#F0F3ED]">
            Appearance
          </Text>

          <View className="mb-6 rounded-3xl border border-[#E9E9E1] dark:border-[#354238] bg-white dark:bg-[#1D251F] p-4">
            <View className="flex-row items-center mb-4">
              <View className="mr-3 h-11 w-11 items-center justify-center rounded-xl bg-[#EEF1E8] dark:bg-[#2B392E]">
                <MaterialIcons name="palette" size={23} color="#789477" />
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-[#252B25] dark:text-[#F0F3ED]">
                  App theme
                </Text>
                <Text className="mt-1 text-xs text-[#858B81] dark:text-[#A7B1A5]">
                  Choose how Habloom looks on your device.
                </Text>
              </View>
            </View>

            <View className="flex-row rounded-2xl bg-[#F2F3EE] dark:bg-[#252F27] p-1">
              {([
                { value: "system", label: "System", icon: "settings-brightness" },
                { value: "light", label: "Light", icon: "light-mode" },
                { value: "dark", label: "Dark", icon: "dark-mode" },
              ] as { value: ThemeMode; label: string; icon: keyof typeof MaterialIcons.glyphMap }[]).map((option) => {
                const selected = theme === option.value;

                return (
                  <TouchableOpacity
                    key={option.value}
                    onPress={() => void setTheme(option.value)}
                    activeOpacity={0.8}
                    className={`flex-1 items-center rounded-xl py-3 ${
                      selected ? "bg-white dark:bg-[#405A45]" : ""
                    }`}
                  >
                    <MaterialIcons
                      name={option.icon}
                      size={20}
                      color={
                        selected
                          ? colorScheme === "dark"
                            ? "#E0EEE0"
                            : "#526B55"
                          : colorScheme === "dark"
                            ? "#A7B1A5"
                            : "#858B81"
                      }
                    />
                    <Text
                      className={`mt-1 text-xs font-semibold ${
                        selected
                          ? "text-[#526B55] dark:text-[#E0EEE0]"
                          : "text-[#858B81] dark:text-[#A7B1A5]"
                      }`}
                    >
                      {option.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <Text className="mb-3 text-base font-bold text-[#252B25] dark:text-[#F0F3ED]">
            Account
          </Text>

          <TouchableOpacity
            onPress={handleLogout}
            activeOpacity={0.8}
            className="flex-row items-center justify-center rounded-2xl border border-[#F0DAD5] dark:border-[#65413C] bg-[#FFF5F2] dark:bg-[#352624] py-4"
          >
            <MaterialIcons name="logout" size={20} color="#B95E52" />

            <Text className="ml-2 font-semibold text-[#B95E52] dark:text-[#E59B90]">Sign out</Text>
          </TouchableOpacity>

          <Text className="mt-8 text-center text-xs text-[#A1A69D] dark:text-[#899589]">
            Habloom · Grow better, one habit at a time.
          </Text>
        </ScrollView>
      </SafeAreaView>
    </SwipeTabScreen>
  );
};

export default ProfileScreen;