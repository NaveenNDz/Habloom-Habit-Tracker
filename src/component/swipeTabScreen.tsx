
import { useRouter } from "expo-router";
import React, { ReactNode, useMemo } from "react";
import { PanResponder, View } from "react-native";

type TabRoute =
  | "/(tabs)/home"
  | "/(tabs)/progress"
  | "/(tabs)/profile";

type SwipeTabScreenProps = {
  currentTab: TabRoute;
  children: ReactNode;
};

const tabRoutes: TabRoute[] = [
  "/(tabs)/home",
  "/(tabs)/progress",
  "/(tabs)/profile",
];

const SwipeTabScreen = ({
  currentTab,
  children,
}: SwipeTabScreenProps) => {
  const router = useRouter();

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => false,

        onMoveShouldSetPanResponderCapture: (_, gesture) => {
          return (
            Math.abs(gesture.dx) > 35 &&
            Math.abs(gesture.dx) > Math.abs(gesture.dy) * 1.5
          );
        },

        onPanResponderRelease: (_, gesture) => {
          if (Math.abs(gesture.dx) < 70) {
            return;
          }

          const currentIndex = tabRoutes.indexOf(currentTab);

          const direction = gesture.dx < 0 ? 1 : -1;

          const nextIndex = currentIndex + direction;

          if (nextIndex < 0 || nextIndex >= tabRoutes.length) {
            return;
          }

          router.navigate(tabRoutes[nextIndex]);
        },
      }),
    [currentTab, router]
  );

  return (
    <View
      style={{ flex: 1 }}
      {...panResponder.panHandlers}
    >
      {children}
    </View>
  );
};

export default SwipeTabScreen;

