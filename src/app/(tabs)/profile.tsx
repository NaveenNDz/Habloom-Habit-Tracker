import { useAuth } from "@/hook/useAuth";
import { useHabits } from "@/hook/useHabits";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";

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

const ProfileScreen = () => {
  const { user, logout } = useAuth();
  const { habits } = useHabits();

  const [avatarUri, setAvatarUri] = useState<string | null>(null);

  // Each user gets a separate profile picture.
  const avatarStorageKey = user
    ? `avatar_${user.uid}`
    : "avatar_guest";

  // Load the saved profile picture.
  useEffect(() => {
    let active = true;

    const loadAvatar = async () => {
      try {
        const savedAvatar = await AsyncStorage.getItem(
          avatarStorageKey
        );

        if (active) {
          setAvatarUri(savedAvatar);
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

  // Open camera or gallery and select a profile picture.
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

      // Save the picture on the device.
      await AsyncStorage.setItem(
        avatarStorageKey,
        selectedImage
      );

      setAvatarUri(selectedImage);

      Alert.alert("Success", "Profile picture updated.");
    } catch {
      Alert.alert(
        "Error",
        "Could not update your profile picture."
      );
    }
  };

  // Show the photo selection options.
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

  // Sign out after user confirmation.
  const handleLogout = () => {
    Alert.alert(
      "Sign out",
      "Are you sure you want to sign out?",
      [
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
              Alert.alert(
                "Error",
                "Could not sign out. Please try again."
              );
            }
          },
        },
      ]
    );
  };

  return (
      <SafeAreaView className="flex-1 bg-[#F7F6F0] px-5 pt-3">

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 25 }}
        >
          {/* Header */}
          <Text className="mb-1 text-2xl font-bold text-[#252B25]">
            Profile
          </Text>

          <Text className="mb-6 text-sm text-[#858B81]">
            Manage your personal information.
          </Text>

          {/* Profile information */}
          <View className="mb-5 items-center rounded-3xl border border-[#E9E9E1] bg-white p-6">

            {/* Profile picture */}
            <TouchableOpacity
              onPress={handleAvatarPress}
              activeOpacity={0.8}
              className="relative"
            >
              {avatarUri ? (
                <Image
                  source={{ uri: avatarUri }}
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

              {/* Camera button */}
              <View className="absolute bottom-0 right-0 h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#526B55]">
                <MaterialIcons
                  name="camera-alt"
                  size={17}
                  color="#FFFFFF"
                />
              </View>
            </TouchableOpacity>

            {/* User details */}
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

          {/* Account statistics */}
          <Text className="mb-3 text-base font-bold text-[#252B25]">
            Your activity
          </Text>

          <View className="mb-6 rounded-3xl border border-[#E9E9E1] bg-white p-5">

            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center">
                <View className="h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF1E8]">
                  <MaterialIcons
                    name="check-circle-outline"
                    size={23}
                    color="#526B55"
                  />
                </View>

                <View className="ml-3">
                  <Text className="font-semibold text-[#252B25]">
                    Active habits
                  </Text>

                  <Text className="mt-1 text-xs text-[#858B81]">
                    Your created habits
                  </Text>
                </View>
              </View>

              <Text className="text-2xl font-bold text-[#526B55]">
                {habits.length}
              </Text>
            </View>

          </View>

          {/* Account actions */}
          <Text className="mb-3 text-base font-bold text-[#252B25]">
            Account
          </Text>

          <TouchableOpacity
            onPress={handleLogout}
            activeOpacity={0.8}
            className="flex-row items-center justify-center rounded-2xl border border-[#F0DAD5] bg-[#FFF5F2] py-4"
          >
            <MaterialIcons
              name="logout"
              size={20}
              color="#B95E52"
            />

            <Text className="ml-2 font-semibold text-[#B95E52]">
              Sign out
            </Text>
          </TouchableOpacity>

          {/* App information */}
          <Text className="mt-8 text-center text-xs text-[#A1A69D]">
            Habloom · Grow better, one habit at a time.
          </Text>

        </ScrollView>
      </SafeAreaView>
  );
};

export default ProfileScreen;
