import { View, Text, ScrollView } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTailwindColor } from "@/hooks/use-tailwind-color";
import Card from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ALargeSmall, Bell, ChevronRight, CircleQuestionMark, HeartHandshake, Info, LogIn, Mail, Moon, Share2, Shield, Star, User } from "lucide-react-native";

export default function Settings() {
  const primary = useTailwindColor("primary");
  const primaryForeground = useTailwindColor("primary-foreground");

  return (
    <ScrollView className="flex-1 gap-2">
      <SafeAreaView className="bg-background flex-1">
        {/* header */}
        <View className="p-4 border-b border-border">
          <Text className="text-2xl text-foreground font-bold">Pengaturan</Text>
        </View>

        {/* main content */}
        <View className="p-4 gap-4">
          <Card>
            <View className="flex-row justify-between items-center">
              <View className="flex-row gap-4 items-center">
                <View className="justify-center items-center w-14 aspect-square bg-primary-muted rounded-full">
                  <User size={26} color={primary} />
                </View>

                <View>
                  <Text className="text-lg text-foreground font-semibold">
                    Masuk ke Akun
                  </Text>
                  <Text className="text-xs text-muted">
                    Sinkronisasi bookmark & progress
                  </Text>
                </View>
              </View>

              <Button size="sm">
                <View className="flex-row gap-2 items-center">
                  <LogIn size={16} color={primaryForeground} />
                  <Text className="text-sm text-primary-foreground font-medium">
                    Masuk
                  </Text>
                </View>
              </Button>
            </View>
          </Card>

          <View className="gap-2">
            <Text className="text-sm text-muted font-medium uppercase">
              Notifikasi
            </Text>
            <Card>
              <View className="flex-row justify-between items-center">
                <View className="flex-row gap-4 items-center">
                  <View className="justify-center items-center w-10 aspect-square bg-primary-muted rounded-full">
                    <Bell size={20} color={primary} />
                  </View>

                  <View>
                    <Text className="text-lg text-foreground font-semibold capitalize">
                      Pengaturan notifikasi
                    </Text>
                    <Text className="text-xs text-muted">
                      Waktu shalat, ayat harian
                    </Text>
                  </View>
                </View>

                <ChevronRight size={20} color={primary} />
              </View>
            </Card>
          </View>

          <View className="gap-2">
            <Text className="text-sm text-muted font-medium uppercase">
              Tampilan
            </Text>
            <Card>
              <View className="flex-row justify-between items-center">
                <View className="flex-row gap-4 items-center">
                  <View className="justify-center items-center w-10 aspect-square bg-primary-muted rounded-full">
                    <Moon size={20} color={primary} />
                  </View>

                  <View>
                    <Text className="text-lg text-foreground font-semibold capitalize">
                      Mode gelap
                    </Text>
                    <Text className="text-xs text-muted">
                      tampilan lebih nyaman di malam hari
                    </Text>
                  </View>
                </View>

                <ChevronRight size={20} color={primary} />
              </View>

              <View className="flex-row justify-between items-center">
                <View className="flex-row gap-4 items-center">
                  <View className="justify-center items-center w-10 aspect-square bg-primary-muted rounded-full">
                    <ALargeSmall size={20} color={primary} />
                  </View>

                  <View>
                    <Text className="text-lg text-foreground font-semibold capitalize">
                      Ukuran font Arab
                    </Text>
                    <Text className="text-xs text-muted">
                      Sedang
                    </Text>
                  </View>
                </View>

                <ChevronRight size={20} color={primary} />
              </View>
            </Card>
          </View>

          <View className="gap-2">
            <Text className="text-sm text-muted font-medium uppercase">
              Dukungan
            </Text>
            <Card>
              <View className="flex-row justify-between items-center">
                <View className="flex-row gap-4 items-center">
                  <View className="justify-center items-center w-10 aspect-square bg-primary-muted rounded-full">
                    <HeartHandshake size={20} color={primary} />
                  </View>

                  <View>
                    <Text className="text-lg text-foreground font-semibold capitalize">
                      Dukung developer
                    </Text>
                    <Text className="text-xs text-muted">
                      Kontribusi untuk biaya maintenance & fitur baru
                    </Text>
                  </View>
                </View>

                <ChevronRight size={20} color={primary} />
              </View>

              <View className="flex-row justify-between items-center">
                <View className="flex-row gap-4 items-center">
                  <View className="justify-center items-center w-10 aspect-square bg-primary-muted rounded-full">
                    <Star size={20} color={primary} />
                  </View>

                  <View>
                    <Text className="text-lg text-foreground font-semibold capitalize">
                      Beri rating
                    </Text>
                    <Text className="text-xs text-muted">
                      Bantu kami dengan memberikan rating
                    </Text>
                  </View>
                </View>

                <ChevronRight size={20} color={primary} />
              </View>

              <View className="flex-row justify-between items-center">
                <View className="flex-row gap-4 items-center">
                  <View className="justify-center items-center w-10 aspect-square bg-primary-muted rounded-full">
                    <Share2 size={20} color={primary} />
                  </View>

                  <View>
                    <Text className="text-lg text-foreground font-semibold capitalize">
                      Bagikan aplikasi
                    </Text>
                    <Text className="text-xs text-muted">
                      Ajak teman untuk menggunakan Qur'an Pesat
                    </Text>
                  </View>
                </View>

                <ChevronRight size={20} color={primary} />
              </View>

              <View className="flex-row justify-between items-center">
                <View className="flex-row gap-4 items-center">
                  <View className="justify-center items-center w-10 aspect-square bg-primary-muted rounded-full">
                    <Mail size={20} color={primary} />
                  </View>

                  <View>
                    <Text className="text-lg text-foreground font-semibold capitalize">
                      Kirim feedback
                    </Text>
                    <Text className="text-xs text-muted">
                      Sampaikan kritik & saran
                    </Text>
                  </View>
                </View>

                <ChevronRight size={20} color={primary} />
              </View>
            </Card>
          </View>

          <View className="gap-2">
            <Text className="text-sm text-muted font-medium uppercase">
              Tentang
            </Text>
            <Card>
              <View className="flex-row justify-between items-center">
                <View className="flex-row gap-4 items-center">
                  <View className="justify-center items-center w-10 aspect-square bg-primary-muted rounded-full">
                    <Info size={20} color={primary} />
                  </View>

                  <View>
                    <Text className="text-lg text-foreground font-semibold capitalize">
                      Tentang aplikasi
                    </Text>
                    <Text className="text-xs text-muted">
                      Versi 1.0.0
                    </Text>
                  </View>
                </View>

                <ChevronRight size={20} color={primary} />
              </View>

              <View className="flex-row justify-between items-center">
                <View className="flex-row gap-4 items-center">
                  <View className="justify-center items-center w-10 aspect-square bg-primary-muted rounded-full">
                    <Shield size={20} color={primary} />
                  </View>

                  <View>
                    <Text className="text-lg text-foreground font-semibold capitalize">
                      Kebijakan privasi
                    </Text>
                  </View>
                </View>

                <ChevronRight size={20} color={primary} />
              </View>

              <View className="flex-row justify-between items-center">
                <View className="flex-row gap-4 items-center">
                  <View className="justify-center items-center w-10 aspect-square bg-primary-muted rounded-full">
                    <CircleQuestionMark size={20} color={primary} />
                  </View>

                  <View>
                    <Text className="text-lg text-foreground font-semibold capitalize">
                      Bantuan & FAQ
                    </Text>
                  </View>
                </View>

                <ChevronRight size={20} color={primary} />
              </View>
            </Card>
          </View>

          {/* footer */}
          <View className="pt-8 justify-center items-center">
            <Text className="text-sm text-muted font-medium">
              Qur'an Pesat v1.0.0
            </Text>
            <Text className="text-xs text-muted">
              Dibuat dengan ❤️ oleh Mozarist
            </Text>
          </View>
        </View>
      </SafeAreaView>
    </ScrollView>
  );
}
