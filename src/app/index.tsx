import { useAuth } from "@/hook/useAuth";
import { Redirect } from "expo-router";

export default function Index() {
  const { user, authLoading } = useAuth();

  if (authLoading) return null;

  return <Redirect href={user ? "/(tabs)/home" : "/(auth)/login"} />;
}
