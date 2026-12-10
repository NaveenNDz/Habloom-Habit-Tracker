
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

const ProfileScreen = () => {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { habits } = useHabits();

  const [avatarUri, setAvatarUri] = useState<string | null>(null);
  const [avatarLoading, setAvatarLoading] = useState(true);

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
        if (active) setAvatarUri(null);
      } finally {
        if (active) setAvatarLoading(false);
      }
    };

    setAvatarLoading(true);
    loadAvatar();

    return () => {
      active = false;
    };
  }, [avatarStorageKey]);

  // Save the selected image permanently
  const pickAvatar = async (fromCamera: boolean) => {
    try {
      if (fromCamera) {
        const permission =
          await ImagePicker.requestCameraPermissionsAsync();

        if (!permission.granted) {
          Alert.alert(
            "Permission required",
            "Camera permission is needed to take a profile photo."
          );
          return;
        }
      } else {
        const permission =
          await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permission.granted) {
          Alert.alert(
            "Permission required",
            "Gallery permission is needed to choose a photo."
          );
          return;
        }
      }

      const result = fromCamera
        ? await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
          })
        : await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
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
        FileSystem.documentDirectory &&
        previousAvatar.startsWith(FileSystem.documentDirectory)
      ) {
        await FileSystem.deleteAsync(previousAvatar, {
          idempotent: true,
        }).catch(() => {});
      }

      Alert.alert("Success", "Profile picture updated.");
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error
          ? error.message
          : "Could not update your profile picture."
      );
    }
  };

 
  const handleAvatarError = async () => {
    setAvatarUri(null);

    try {
      await AsyncStorage.removeItem(avatarStorageKey);
    } catch {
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
      <SafeAreaView className="flex-1 bg-[#F7F6F0] px-5 pt-3">
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 25 }}
        >
          <Text className="mb-1 text-2xl font-bold text-[#252B25]">
            Profile
          </Text>

          <Text className="mb-6 text-sm text-[#858B81]">
            Manage your personal information.
          </Text>

          <View className="mb-5 items-center rounded-3xl border border-[#E9E9E1] bg-white p-6">
            <TouchableOpacity
              onPress={handleAvatarPress}
              activeOpacity={0.8}
              className="relative"
            >
              {avatarUri && !avatarLoading ? (
                <Image
                  source={{ uri: avatarUri }}
                  onError={handleAvatarError}
                  style={{
                    width: 105,
                    height: 105,
                    borderRadius: 55,
                  }}
                />
              ) : (
                <View className="h-[105px] w-[105px] items-center justify-center rounded-full bg-[#EEF1E8]">
                  <MaterialIcons
                    name="person"
                    size={55}
                    color="#526B55"
                  />
                </View>
              )}

              <View className="absolute bottom-0 right-0 h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#526B55]">
                <MaterialIcons
                  name="camera-alt"
                  size={17}
                  color="#FFFFFF"
                />
              </View>
            </TouchableOpacity>

            <Text className="mt-4 text-xl font-bold text-[#252B25]">
              {user?.displayName || "Habloom member"}
            </Text>

            <Text className="mt-1 text-sm text-[#858B81]">
              {user?.email || "No email available"}
            </Text>

            <View className="mt-4 rounded-full bg-[#EEF1E8] px-4 py-2">
              <Text className="text-xs font-semibold text-[#526B55]">
                Habloom Member
              </Text>
            </View>

            <Text className="mt-3 text-xs text-[#A1A69D]">
              Tap your photo to change it.
            </Text>
          </View>

          <Text className="mb-3 text-base font-bold text-[#252B25]">
            Habit management
          </Text>

          <TouchableOpacity
            onPress={() => router.push("/habit/all")}
            activeOpacity={0.8}
            className="mb-6 flex-row items-center rounded-3xl border border-[#E9E9E1] bg-white p-4"
          >
            <View className="h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF1E8]">
              <MaterialIcons
                name="format-list-bulleted"
                size={25}
                color="#526B55"
              />
            </View>

            <View className="flex-1 ml-3">
              <Text className="font-semibold text-[#252B25]">
                View all habits
              </Text>

              <Text className="mt-1 text-xs text-[#858B81]">
                View, complete, edit and delete your habits.
              </Text>
            </View>

            <View className="flex-row items-center">
              <Text className="mr-2 font-bold text-[#526B55]">
                {habits.length}
              </Text>

              <MaterialIcons
                name="chevron-right"
                size={23}
                color="#858B81"
              />
            </View>
          </TouchableOpacity>

          <Text className="mb-3 text-base font-bold text-[#252B25]">
            Profile settings
          </Text>

          <View className="mb-6 overflow-hidden rounded-3xl border border-[#E9E9E1] bg-white">
            <TouchableOpacity
              onPress={() => router.push("/profile/edit-name")}
              activeOpacity={0.7}
              className="flex-row items-center p-4"
            >
              <View className="h-11 w-11 items-center justify-center rounded-xl bg-[#EEF1E8]">
                <MaterialIcons
                  name="person-outline"
                  size={24}
                  color="#526B55"
                />
              </View>

              <View className="flex-1 ml-3">
                <Text className="font-semibold text-[#252B25]">
                  Edit Name
                </Text>
                <Text className="mt-1 text-xs text-[#858B81]">
                  Change your display name
                </Text>
              </View>

              <MaterialIcons
                name="chevron-right"
                size={23}
                color="#858B81"
              />
            </TouchableOpacity>

            <View className="ml-4 h-px bg-[#E9E9E1]" />

            <TouchableOpacity
              onPress={() => router.push("/profile/change-password")}
              activeOpacity={0.7}
              className="flex-row items-center p-4"
            >
              <View className="h-11 w-11 items-center justify-center rounded-xl bg-[#EEF1E8]">
                <MaterialIcons
                  name="lock-outline"
                  size={24}
                  color="#526B55"
                />
              </View>

              <View className="flex-1 ml-3">
                <Text className="font-semibold text-[#252B25]">
                  Change Password
                </Text>
                <Text className="mt-1 text-xs text-[#858B81]">
                  Update your account password
                </Text>
              </View>

              <MaterialIcons
                name="chevron-right"
                size={23}
                color="#858B81"
              />
            </TouchableOpacity>
          </View>

          <Text className="mb-3 text-base font-bold text-[#252B25]">
            Account
          </Text>

          <TouchableOpacity
            onPress={handleLogout}
            activeOpacity={0.8}
            className="flex-row items-center justify-center rounded-2xl border border-[#F0DAD5] bg-[#FFF5F2] py-4"
          >
            <MaterialIcons name="logout" size={20} color="#B95E52" />

            <Text className="ml-2 font-semibold text-[#B95E52]">
              Sign out
            </Text>
          </TouchableOpacity>

          <Text className="mt-8 text-center text-xs text-[#A1A69D]">
            Habloom · Grow better, one habit at a time.
          </Text>
        </ScrollView>
      </SafeAreaView>
    </SwipeTabScreen>
  );
};

export default ProfileScreen;
