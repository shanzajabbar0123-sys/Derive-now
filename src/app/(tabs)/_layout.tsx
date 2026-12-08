import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#1E88E5",
        headerStyle: { backgroundColor: "#1E88E5" },
        headerTintColor: "#fff",
        headerTitleStyle: { fontWeight: "bold" },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: "Drive-now", tabBarLabel: "Book Ride" }}
      />
      <Tabs.Screen
        name="drivers"
        options={{ title: "Available Drivers", tabBarLabel: "Drivers" }}
      />
      <Tabs.Screen
        name="rides"
        options={{ title: "Ride History", tabBarLabel: "My Rides" }}
      />
    </Tabs>
  );
}
