import LoaderOverlay from "@/component/loaderOverlay";
import { AuthProvider } from "@/context/authContext";
import { LoaderProvider } from "@/context/loaderContext";
import { useAuth } from "@/hook/useAuth";
import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import "../global.css";

const RootNavigator = () => {
  const { user, authLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (authLoading) return;

    const inAuthGroup = segments[0] === "(auth)";

    if (!user && !inAuthGroup) {
      router.replace("/(auth)/login");
    } else if (user && inAuthGroup) {
      router.replace("/(tabs)/home");
    }
  }, [user, authLoading, segments, router]);

  return <Stack screenOptions={{ headerShown: false }} />;
};

export default function RootLayout() {
  return (
    <LoaderProvider>
      <AuthProvider>
        <RootNavigator />
        <LoaderOverlay />
      </AuthProvider>
    </LoaderProvider>
  );
}
