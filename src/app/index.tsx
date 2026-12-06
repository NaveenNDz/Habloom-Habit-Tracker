import { Redirect } from "expo-router";

import { useAuth } from "@/hook/useAuth";

export default function Index() {

  const { user, authLoading } = useAuth();

  if (authLoading) {
    return null;
  }

  if (user) {
    return <Redirect href="/(tabs)/home" />;
  }

  return <Redirect href="/(auth)/login" />;
}
