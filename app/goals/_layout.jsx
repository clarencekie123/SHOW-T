// app/goals/_layout.jsx
import { Tabs, Redirect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { GoalsProvider } from "../../context/GoalsContext";
import { useAuth } from "../context/AuthContext";

export default function GoalsLayout() {
  const { user, loading } = useAuth();

  if (loading) return null;
  if (!user) return <Redirect href="/login" />;

  return (
    <GoalsProvider>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: "#0a0f1f", // deep cyberpunk blue-black
            borderTopColor: "#00ffff", // neon blue accent
            borderTopWidth: 1,
            height: 65,
          },
          tabBarActiveTintColor: "#00ffff", // glowing blue
          tabBarInactiveTintColor: "#4f6fa8", // dimmed blue
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: "600",
            textShadowColor: "#00ffff",
            textShadowOffset: { width: 0, height: 0 },
            textShadowRadius: 8,
          },
        }}
      >
        {/* 🔥 Fire for Index */}
        <Tabs.Screen
          name="index"
          options={{
            title: "Your Hidden Talents",
            tabBarIcon: ({ focused }) => (
              <Ionicons
                size={26}
                name={focused ? "flame" : "flame-outline"}
                color={focused ? "#00ffff" : "#4f6fa8"}
              />
            ),
          }}
        />

        {/* ❄️ Ice for Create */}
        <Tabs.Screen
          name="create"
          options={{
            title: "Show Your Talent",
            tabBarIcon: ({ focused }) => (
              <Ionicons
                size={26}
                name={focused ? "snow" : "snow-outline"}
                color={focused ? "#00ffff" : "#4f6fa8"}
              />
            ),
          }}
        />

        {/* 🍃 Leaf for Update */}
        <Tabs.Screen
          name="update/[id]"
          options={{
            title: "Update Talent",
            tabBarIcon: ({ focused }) => (
              <Ionicons
                size={26}
                name={focused ? "leaf" : "leaf-outline"}
                color={focused ? "#00ffff" : "#4f6fa8"}
              />
            ),
          }}
        />

        {/* 🪨 Rock (Cube) for Profile */}
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            tabBarIcon: ({ focused }) => (
              <Ionicons
                size={26}
                name={focused ? "cube" : "cube-outline"}
                color={focused ? "#00ffff" : "#4f6fa8"}
              />
            ),
          }}
        />
      </Tabs>
    </GoalsProvider>
  );
}
