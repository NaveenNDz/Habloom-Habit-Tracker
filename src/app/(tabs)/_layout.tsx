import { Tabs } from "expo-router";

import { MaterialIcons } from "@expo/vector-icons";

export default function TabsLayout() {

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#526B55",
        tabBarInactiveTintColor: "#A0A69C",

        tabBarStyle: {
          height: 66,
          paddingTop: 8,
          paddingBottom: 9,
          backgroundColor: "#FFFFFF",
          borderTopColor: "#E9E9E1",
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },
      }}
    >

      <Tabs.Screen
        name="home"
        options={{
          title: "Today",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="today" size={size} color={color as string} />
          ),
        }}
      />

      <Tabs.Screen
        name="progress"
        options={{
          title: "Progress",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="bar-chart" size={size} color={color as string} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="person-outline" size={size} color={color as string} />
          ),
        }}
      />

    </Tabs>
  );
}
