import "../global.css";

import { useEffect } from "react";

import { Stack, useRouter, useSegments } from "expo-router";

import { AuthProvider } from "@/context/authContext";
import { LoaderProvider } from "@/context/loaderContext";
import { HabitProvider } from "@/context/habitContext";
import { useAuth } from "@/hook/useAuth";
import LoaderOverlay from "@/component/loaderOverlay";

function RootNavigator() {
  const { user, authLoading } = useAuth();

  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    if (authLoading) return;

    const inAuthScreen = segments[0] === "(auth)";

    if (!user && !inAuthScreen) {
      router.replace("/(auth)/login");
    } else if (user && inAuthScreen) {
      router.replace("/(tabs)/home");
    }
  }, [user, authLoading, segments, router]);

  return <Stack screenOptions={{ headerShown: false }} />;
}

export default function RootLayout() {
  return (
    <LoaderProvider>
      <AuthProvider>
        <HabitProvider>
          <RootNavigator />
          <LoaderOverlay />
        </HabitProvider>
      </AuthProvider>
    </LoaderProvider>
  );
}
