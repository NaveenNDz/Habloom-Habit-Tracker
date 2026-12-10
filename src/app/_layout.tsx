import "../global.css";

import { useEffect } from "react";

import { Stack, useRouter, useSegments } from "expo-router";

import { AuthProvider } from "@/context/authContext";
import { LoaderProvider } from "@/context/loaderContext";
import { ThemeProvider } from "@/context/themeContext";
import { HabitProvider } from "@/context/habitContext";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "nativewind";
import { useTheme } from "@/context/themeContext";
import { useAuth } from "@/hook/useAuth";
import LoaderOverlay from "@/component/loaderOverlay";

function RootNavigator() {
  const { user, authLoading } = useAuth();
  const { colorScheme } = useColorScheme();
  const { themeLoading } = useTheme();

  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    if (authLoading || themeLoading) return;

    const inAuthScreen = segments[0] === "(auth)";

    if (!user && !inAuthScreen) {
      router.replace("/(auth)/login");
    } else if (user && inAuthScreen) {
      router.replace("/(tabs)/home");
    }
  }, [user, authLoading, themeLoading, segments, router]);

  if (themeLoading) return null;

  return (
    <>
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <LoaderProvider>
        <AuthProvider>
          <HabitProvider>
            <RootNavigator />
            <LoaderOverlay />
          </HabitProvider>
        </AuthProvider>
      </LoaderProvider>
    </ThemeProvider>
  );
}
