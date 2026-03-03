import { useTailwindColor } from "@/hooks/use-tailwind-color";
import { Bookmark, BookOpen, Settings } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Quran() {
  const primary = useTailwindColor("primary");
  const muted = useTailwindColor("muted");
  const [surahs, setSurahs] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let mounted = true;
    async function fetchSurahs() {
      try {
        setLoading(true);
        const res = await fetch("https://quran-api.santrikoding.com/api/surah");
        const json = await res.json();
        const list = Array.isArray(json) ? json : (json.data ?? []);
        if (mounted) setSurahs(list);
      } catch (e) {
        console.warn("Failed to fetch surahs", e);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchSurahs();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <View className="gap-2 p-4 border-b border-border">
        <View className="flex-row justify-between items-center w-full">
          <View className="flex-row gap-3 items-center">
            <BookOpen size={26} color={primary} />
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
          className="bg-primary-foreground border border-border rounded-md p-2 h-12"
          placeholder="Cari surah..."
        />
      </View>
      <View className="flex-1 bg-background">
        {loading ? (
          <View className="flex-1 justify-center items-center">
            <ActivityIndicator size="large" color={primary} />
          </View>
        ) : (
          <FlatList
            data={surahs}
            keyExtractor={(item) => String(item.nomor)}
            contentContainerStyle={{ paddingBottom: 32 }}
            renderItem={({ item }) => (
              <View className="flex-row justify-between bg-card/35 px-4 py-8 border-b border-border">
                <View className="flex-row items-center gap-4">
                  <View className="justify-center items-center w-10 aspect-square border border-primary rounded-full">
                    <Text className="text-xl text-primary font-bold">
                      {item.nomor}
                    </Text>
                  </View>
                  <View>
                    <Text className="text-xl text-foreground font-medium">
                      {item.nama_latin}
                    </Text>
                    <Text className="text-sm text-muted">
                      {item.arti} - {item.jumlah_ayat} Ayat
                    </Text>
                  </View>
                </View>

                <View className="items-end">
                  <Text className="text-xl text-foreground font-medium">
                    {item.nama}
                  </Text>
                  <Text className="text-sm text-muted">
                    {capitalize(item.tempat_turun)}
                  </Text>
                </View>
              </View>
            )}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

function capitalize(s?: string) {
  if (!s) return "";
  return s.charAt(0).toUpperCase() + s.slice(1);
}
