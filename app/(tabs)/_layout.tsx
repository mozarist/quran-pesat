import { Tabs } from "expo-router";
import React from "react";

import { HapticTab } from "@/components/haptic-tab";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useTailwindColor } from "@/hooks/use-tailwind-color";
import {
  BookOpen,
  Home,
  Newspaper,
  Settings,
  Sparkles,
} from "lucide-react-native";
import { View } from "react-native";

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const primary = useTailwindColor("primary");
  const primaryMuted = useTailwindColor("primary-muted");

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        tabBarInactiveTintColor: Colors[colorScheme ?? "light"].tabIconDefault,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: { height: 110, paddingTop: 8 },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Beranda",
          tabBarIcon: ({ color, focused }) => (
            <Home
              size={24}
              color={focused ? primary : color}
              fill={focused ? primaryMuted : "none"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="quran"
        options={{
          title: "Al-Qur'an",
          tabBarIcon: ({ color, focused }) => (
            <BookOpen
              size={24}
              color={focused ? primary : color}
              fill={focused ? primaryMuted : "none"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="ai_pesat"
        options={{
          title: "AI Pesat",
          tabBarIcon: () => (
            <View
              style={{
                width: 100,
                height: 100,
                alignItems: "center",
                justifyContent: "center",
                marginTop: -34,
              }}
            >
              <View
                className="bg-primary rounded-full border-4 border-primary-foreground"
                style={{
                  width: 60,
                  height: 60,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Sparkles size={30} color="white" />
              </View>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="articles"
        options={{
          title: "Artikel",
          tabBarIcon: ({ color, focused }) => (
            <Newspaper
              size={24}
              color={focused ? primary : color}
              fill={focused ? primaryMuted : "none"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Pengaturan",
          tabBarIcon: ({ color, focused }) => (
            <Settings
              size={24}
              color={focused ? primary : color}
              fill={focused ? primaryMuted : "none"}
            />
          ),
        }}
      />
    </Tabs>
  );
}
