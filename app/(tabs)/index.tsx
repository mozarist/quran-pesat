import { Button } from "@/components/ui/button";
import Card from "@/components/ui/card";
import { useTailwindColor } from "@/hooks/use-tailwind-color";
import { router } from "expo-router";
import {
  Bell,
  BookOpen,
  CloudSun,
  Compass,
  HandCoins,
  Heart,
  LayoutGrid,
  MessageCircle,
  Moon,
  Plus,
  ScrollText,
  Share2,
  Sparkle,
  Sun,
  Sunrise,
  Sunset,
  User,
} from "lucide-react-native";
import { useEffect, useState } from "react";
import {
  Dimensions,
  ImageBackground,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const width = Dimensions.get("window").width;
const CARD_WIDTH = width * 0.85;

const adzan_image = require("@/assets/images/adzan-bg.png");

export default function HomeScreen() {
  const primary = useTailwindColor("primary");
  const primaryForeground = useTailwindColor("primary-foreground");
  const primaryMuted = useTailwindColor("primary-muted");

  const prayerTimes = [
    { name: "Subuh", time: "04:43" },
    { name: "Dzuhur", time: "12:09" },
    { name: "Ashar", time: "15:12" },
    { name: "Maghrib", time: "18:15" },
    { name: "Isya", time: "19:24" },
  ];

  const [time, setTime] = useState(new Date());

  // Data for "Aminkan Doa Saudaramu" cards
  const initialPrayers = [
    {
      id: "p1",
      user: "Ahmad Fauzi",
      timeAgo: "2 jam yang lalu",
      title: "Doa untuk kesembuhan ibu saya.",
      excerpt:
        "Mohon doanya untuk kesembuhan ibu saya yang sedang sakit. Semoga cepat sembuh dan selalu dalam lindungan Allah SWT.",
      likes: 52,
    },
    {
      id: "p2",
      user: "Siti Aisyah",
      timeAgo: "3 jam yang lalu",
      title: "Doa agar lulus ujian",
      excerpt:
        "Mohon doanya agar saya diberikan kemudahan dan kelancaran dalam menghadapi ujian besok. Semoga diberi hasil yang terbaik.",
      likes: 18,
    },
    {
      id: "p3",
      user: "Umar",
      timeAgo: "5 jam yang lalu",
      title: "Doa keselamatan keluarga",
      excerpt:
        "Semoga keluarga kami selalu diberi keselamatan dan keberkahan di setiap langkah. Mohon aminnya.",
      likes: 29,
    },
    {
      id: "p4",
      user: "Laila",
      timeAgo: "1 hari yang lalu",
      title: "Doa untuk rezeki",
      excerpt:
        "Mohon doanya agar diberikan rezeki yang halal dan berkah untuk keluarga kami.",
      likes: 11,
    },
  ];

  const [prayers, setPrayers] = useState(initialPrayers);
  const [liked, setLiked] = useState({});

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formattedTime = time.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const getNextPrayer = () => {
    const now = new Date();

    for (let prayer of prayerTimes) {
      const [hour, minute] = prayer.time.split(":");

      const prayerDate = new Date();
      prayerDate.setHours(hour, minute, 0, 0);

      if (prayerDate > now) {
        return { prayer, prayerDate };
      }
    }

    const firstPrayer = prayerTimes[0];
    const [hour, minute] = firstPrayer.time.split(":");

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(hour, minute, 0, 0);

    return { prayer: firstPrayer, prayerDate: tomorrow };
  };

  const getTimeDiff = (target) => {
    const now = new Date();
    const diffMs = target - now;

    const diffMinutes = Math.floor(diffMs / 60000);
    const hours = Math.floor(diffMinutes / 60);
    const minutes = diffMinutes % 60;

    return { hours, minutes };
  };

  const [nextPrayer, setNextPrayer] = useState(null);
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const update = () => {
      const { prayer, prayerDate } = getNextPrayer();
      const diff = getTimeDiff(prayerDate);

      setNextPrayer(prayer.name);
      setTimeLeft(diff);
    };

    update();

    const interval = setInterval(update, 60000); // update tiap menit
    return () => clearInterval(interval);
  }, []);

  if (!nextPrayer || !timeLeft) return null;

  return (
    <ScrollView>
      <SafeAreaView edges={["bottom"]} className="bg-background flex-1">
        <View className="gap-2">
          {/* header waktu shalat */}
          <ImageBackground
            source={adzan_image}
            className="flex-1 w-full min-h-96 rounded-b-3xl overflow-hidden"
          >
            <SafeAreaView edges={["top"]} className="flex-1 p-5 gap-10">
              <View className="flex-row justify-between items-center">
                <View>
                  <Text className="text-lg text-primary-foreground font-medium">
                    12 Ramadan 1447 H
                  </Text>

                  <Text className="text-base text-primary-foreground/75">
                    Bogor, Indonesia
                  </Text>
                </View>

                <Bell size={32} color={primaryForeground} />
              </View>

              <View className="gap-2">
                <Text className="text-7xl text-primary-foreground font-medium text-center">
                  {formattedTime}
                </Text>
                <Text className="text-base text-primary-foreground text-center">
                  {timeLeft.hours ? `${timeLeft.hours} jam ` : ""}
                  {timeLeft.minutes} menit lagi menuju {nextPrayer}
                </Text>
              </View>

              <View className="flex-row justify-between items-center">
                <View className="items-center justify-center">
                  <Text className="text-base text-primary-foreground text-center">
                    Subuh
                  </Text>

                  <Sunrise size={24} color={primaryForeground} />

                  <Text className="text-base text-primary-foreground text-center font-medium">
                    04.43
                  </Text>
                </View>

                <View className="items-center justify-center">
                  <Text className="text-base text-primary-foreground text-center">
                    Dzuhur
                  </Text>

                  <CloudSun size={24} color={primaryForeground} />

                  <Text className="text-base text-primary-foreground text-center font-medium">
                    12.09
                  </Text>
                </View>

                <View className="items-center justify-center">
                  <Text className="text-base text-primary-foreground text-center">
                    Ashar
                  </Text>

                  <Sun size={24} color={primaryForeground} />

                  <Text className="text-base text-primary-foreground text-center font-medium">
                    15.12
                  </Text>
                </View>

                <View className="items-center justify-center">
                  <Text className="text-base text-primary-foreground text-center">
                    Magrib
                  </Text>

                  <Sunset size={24} color={primaryForeground} />

                  <Text className="text-base text-primary-foreground text-center font-medium">
                    18.15
                  </Text>
                </View>

                <View className="items-center justify-center">
                  <Text className="text-base text-primary-foreground text-center">
                    Isya
                  </Text>

                  <Moon size={24} color={primaryForeground} />

                  <Text className="text-base text-primary-foreground text-center font-medium">
                    19.24
                  </Text>
                </View>
              </View>
            </SafeAreaView>
          </ImageBackground>

          {/* main content */}
          <View className="px-5 gap-8">
            <TextInput
              className="bg-accent/15 border border-border rounded-xl p-2 h-12"
              placeholder="Cari surah, doa, artikel, hadits..."
            />

            {/* quick navigations */}
            <View className="flex-row flex-wrap">
              <Pressable
                onPress={() => router.push("/quran")}
                className="w-1/4 items-center mb-5"
              >
                <View className="w-14 h-14 rounded-full justify-center items-center bg-accent/25 mb-2">
                  <BookOpen size={28} fill={primaryMuted} color={primary} />
                </View>
                <View className="gap-1">
                  <Text
                    className="text-center text-sm text-foreground font-medium"
                    numberOfLines={2}
                  >
                    Al-Qur'an
                  </Text>
                </View>
              </Pressable>

              <View className="w-1/4 items-center mb-5">
                <View className="w-14 h-14 rounded-full justify-center items-center bg-accent/25 mb-2">
                  <MessageCircle
                    size={28}
                    fill={primaryMuted}
                    color={primary}
                  />
                </View>
                <View className="gap-1">
                  <Text
                    className="text-center text-sm text-foreground font-medium"
                    numberOfLines={2}
                  >
                    Doa Harian
                  </Text>
                </View>
              </View>

              <View className="w-1/4 items-center mb-5">
                <View className="w-14 h-14 rounded-full justify-center items-center bg-accent/25 mb-2">
                  <Sun size={28} fill={primaryMuted} color={primary} />
                </View>
                <View className="gap-1">
                  <Text
                    className="text-center text-sm text-foreground font-medium"
                    numberOfLines={2}
                  >
                    Dzikir Dhuha
                  </Text>
                </View>
              </View>

              <View className="w-1/4 items-center mb-5">
                <View className="w-14 h-14 rounded-full justify-center items-center bg-accent/25 mb-2">
                  <ScrollText size={28} fill={primaryMuted} color={primary} />
                </View>
                <View className="gap-1">
                  <Text
                    className="text-center text-sm text-foreground font-medium"
                    numberOfLines={2}
                  >
                    Hadits
                  </Text>
                </View>
              </View>

              <View className="w-1/4 items-center">
                <View className="w-14 h-14 rounded-full justify-center items-center bg-accent/25 mb-2">
                  <Compass size={28} fill={primaryMuted} color={primary} />
                </View>
                <View className="gap-1">
                  <Text
                    className="text-center text-sm text-foreground font-medium"
                    numberOfLines={2}
                  >
                    Arah Kiblat
                  </Text>
                </View>
              </View>

              <View className="w-1/4 items-center">
                <View className="w-14 h-14 rounded-full justify-center items-center bg-accent/25 mb-2">
                  <HandCoins size={28} fill={primaryMuted} color={primary} />
                </View>
                <View className="gap-1">
                  <Text
                    className="text-center text-sm text-foreground font-medium"
                    numberOfLines={2}
                  >
                    Donasi
                  </Text>
                </View>
              </View>

              <View className="w-1/4 items-center">
                <View className="w-14 h-14 rounded-full justify-center items-center bg-accent/25 mb-2">
                  <Sparkle size={28} fill={primaryMuted} color={primary} />
                </View>
                <View className="gap-1">
                  <Text
                    className="text-center text-sm text-foreground font-medium"
                    numberOfLines={2}
                  >
                    Asmaul Husna
                  </Text>
                </View>
              </View>

              <View className="w-1/4 items-center">
                <View className="w-14 h-14 rounded-full justify-center items-center bg-accent/25 mb-2">
                  <LayoutGrid size={28} fill={primaryMuted} color={primary} />
                </View>
                <View className="gap-1">
                  <Text
                    className="text-center text-sm text-foreground font-medium"
                    numberOfLines={2}
                  >
                    Lainnya
                  </Text>
                </View>
              </View>
            </View>

            {/* Ramadhan Greeting */}
            <View className="flex-row gap-2 items-center bg-card w-full p-5 border border-primary rounded-xl">
              <Moon size={32} color={primary} fill={primaryMuted} />

              <View>
                <Text className="text-lg text-foreground font-semibold">
                  Ramadhan Mubarak!
                </Text>
                <Text className="text-sm text-muted">
                  Selamat menjalankan ibadah puasa
                </Text>
              </View>
            </View>

            <View className="gap-4">
              <View className="flex-row justify-between items-center">
                <Text className="text-lg text-foreground font-semibold">
                  Aminkan Doa Saudaramu
                </Text>

                <View className="flex-row gap-1 items-center">
                  <Text className="text-base text-primary">Buat Doa</Text>
                  <Plus size={18} color={primary} />
                </View>
              </View>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingRight: 20 }}
              >
                <View className="flex-row gap-4 w-full">
                  {prayers.map((p, idx) => (
                    <View className="max-w-72" key={p.id}>
                      <Card>
                        <View className="flex-row gap-2">
                          <View className="justify-center items-center bg-primary-muted w-10 aspect-square rounded-full">
                            <User size={20} color={primary} />
                          </View>
                          <View>
                            <Text className="text-base/5 text-foreground font-semibold capitalize">
                              {p.user}
                            </Text>
                            <Text className="text-xs text-muted">
                              {p.timeAgo}
                            </Text>
                          </View>
                        </View>

                        <View className="gap-1">
                          <Text className="text-base text-foreground font-semibold">
                            {p.title}
                          </Text>
                          <Text
                            className="text-sm text-muted"
                            numberOfLines={3}
                          >
                            {p.excerpt}
                          </Text>
                        </View>

                        <View className="flex-row justify-between items-center">
                          <Pressable
                            className="flex-row gap-2 items-center"
                            onPress={() => {
                              const isLiked = !!liked[p.id];
                              setLiked({ ...liked, [p.id]: !isLiked });
                              setPrayers(prayers.map((pr) =>
                                pr.id === p.id
                                  ? { ...pr, likes: pr.likes + (isLiked ? -1 : 1) }
                                  : pr
                              ));
                            }}
                          >
                            <Heart
                              size={24}
                              color={primary}
                              fill={liked[p.id] ? primary : "none"}
                            />
                            <View className="flex-row gap-1 items-center">
                              <Text className="text-base text-primary font-semibold">
                                Aamiin
                              </Text>
                              <Text className="text-xs text-primary">
                                ({p.likes})
                              </Text>
                            </View>
                          </Pressable>

                          <Share2 size={18} color={primary} />
                        </View>
                      </Card>
                    </View>
                  ))}

                  <View className="items-center justify-center">
                    <View className="justify-center items-center w-full">
                      <Button variant="ghost" size="sm">
                        <Text className="text-sm text-muted underline">
                          Lihat lebih banyak
                        </Text>
                      </Button>
                    </View>
                  </View>
                </View>
              </ScrollView>
            </View>

            {/* disclaimer */}
            <View className="px-8">
              <Text className="text-xs text-muted text-center">
                Semua operasional aplikasi ini dikembangkan oleh individu, bukan
                kelompok atau organisasi manapun.
              </Text>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </ScrollView>
  );
}
