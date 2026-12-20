import { Tabs } from "expo-router";
import { Text } from "react-native";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#EA580C",
        tabBarInactiveTintColor: "#64748B",
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopWidth: 1,
          borderTopColor: "#E2E8F0",
          height: 62,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: "700" },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: () => <Text style={{ fontSize: 19 }}>🏠</Text>,
        }}
      />

      <Tabs.Screen
        name="rides"
        options={{
          title: "My Rides",
          tabBarIcon: () => <Text style={{ fontSize: 19 }}>🚘</Text>,
        }}
      />

      <Tabs.Screen
        name="drivers"
        options={{
          title: "Drivers",
          tabBarIcon: () => <Text style={{ fontSize: 19 }}>👨‍✈️</Text>,
        }}
      />

      <Tabs.Screen
        name="dashboard"
        options={{
          title: "Dashboard",
          tabBarIcon: () => <Text style={{ fontSize: 19 }}>📊</Text>,
        }}
      />
    </Tabs>
  );
}
