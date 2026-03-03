import { useNavigation } from "@react-navigation/native";
import { useTailwindColor } from "@/hooks/use-tailwind-color";
import { ArrowLeft, MessageCirclePlus, Send, SendHorizontal, Sparkles, Trash2 } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function PesatAi() {
  const primary = useTailwindColor("primary");
  const primaryForeground = useTailwindColor("primary-foreground");
  const primaryMuted = useTailwindColor("primary-muted");

  const navigation = useNavigation();
  const [input, setInput] = useState("");

  // Hide bottom tab bar
  useEffect(() => {
    navigation.getParent()?.setOptions({ tabBarStyle: { display: "none" } });
    return () => {
      navigation.getParent()?.setOptions({ tabBarStyle: undefined });
    };
  }, [navigation]);

  return (
    <SafeAreaView edges={['top']} className="bg-background flex-1 pb-8">
      {/* Header */}
      <View className="flex-row items-center px-4 py-3 gap-3 border-b border-border bg-background">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft size={22} color={primary} />
        </TouchableOpacity>
        <View className="flex-row items-center gap-2">
          <View className="justify-center items-center w-10 aspect-square bg-primary rounded-full">
            <Sparkles size={20} color={primaryForeground} />
          </View>
          <View>
            <Text className="font-bold text-lg/5 text-primary">Asisten Islami AI</Text>
            <Text className="text-xs text-muted">Fokus tanya jawab seputar Islam</Text>
          </View>
        </View>
        <View className="flex-1 flex-row justify-end gap-3">
          <TouchableOpacity>
            <MessageCirclePlus size={22} color={primary} fill={primaryMuted} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Trash2 size={22} color={primary} fill={primaryMuted} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Content */}
      <ScrollView className="flex-1 px-4 py-3" contentContainerStyle={{ flexGrow: 1 }}>
        {/* Example Questions */}
        <View className="mb-4">
          <Text className="font-semibold text-base text-muted mb-2">Contoh pertanyaan</Text>
          <View className="gap-2">
            <TouchableOpacity className="px-4 py-2 bg-primary-foreground rounded-full">
              <Text className="text-sm text-primary">Apa doa terbaik setelah shalat?</Text>
            </TouchableOpacity>
            <TouchableOpacity className="px-4 py-2 bg-primary-foreground rounded-full">
              <Text className="text-sm text-primary">Bagaimana cara khusyuk dalam shalat?</Text>
            </TouchableOpacity>
            <TouchableOpacity className="px-4 py-2 bg-primary-foreground rounded-full">
              <Text className="text-sm text-primary">Apa hukum puasa sunnah Senin Kamis?</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Fake AI Greeting Bubble */}
        <View className="mb-4 flex-row">
          <View className="bg-primary px-4 py-3 rounded-2xl max-w-[80%]">
            <Text className="text-white">Assalamu'alaikum! Saya Asisten Islami AI. Silakan ajukan pertanyaan seputar Islam, saya siap membantu.</Text>
          </View>
        </View>
      </ScrollView>

      {/* Chat Input */}
      <View className="flex-row items-center px-4">
        <TextInput
          className="flex-1 h-12 px-4 py-2 bg-primary-foreground rounded-full text-base"
          placeholder="Tulis pertanyaan..."
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity className="justify-center items-center ml-2 w-12 aspect-square bg-primary rounded-full">
          <SendHorizontal size={24} color={primaryForeground} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
