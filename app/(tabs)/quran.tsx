import { useTailwindColor } from "@/hooks/use-tailwind-color";
import { Bookmark, BookOpen, Settings } from "lucide-react-native";
import React from "react";
import { ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Quran() {
  const primary = useTailwindColor("primary");
  const primaryMuted = useTailwindColor("primary-muted");
  const muted = useTailwindColor("muted");

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background gap-4">
      <View className="gap-2 px-4 py-2">
        <View className="flex-row justify-between items-center w-full">
          <View className="flex-row gap-3 items-center">
            <BookOpen size={26} color={primary} fill={primaryMuted}/>
            <Text className="text-foreground text-2xl font-semibold">
              Al-Qur'an Digital
            </Text>
          </View>
          <View className="flex-row gap-4 items-center">
            <Bookmark size={24} color={muted} />
            <Settings size={24} color={muted} />
          </View>
        </View>

        <TextInput
          className="bg-accent/15 border border-border rounded-md p-2 h-12"
          placeholder="Cari surah"
        />
      </View>
      <ScrollView className="flex-1 bg-background gap-2 p-4 rounded-t-2xl"></ScrollView>
    </SafeAreaView>
  );
}
