import { useTailwindColor } from "@/hooks/use-tailwind-color";
import { Newspaper, PencilLine, SquarePen, User } from "lucide-react-native";
import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Linking,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Articles() {
  const primary = useTailwindColor("primary");
  const primaryMuted = useTailwindColor("primary-muted");
  const muted = useTailwindColor("muted");

  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [query, setQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [categories, setCategories] = useState<string[]>(["Semua"]);

  useEffect(() => {
    let mounted = true;
    async function fetchArticles() {
      try {
        setLoading(true);
        const res = await fetch(
          "https://api.rss2json.com/v1/api.json?rss_url=https://republika.co.id/rss/khazanah",
        );
        const json = await res.json();
        const list = Array.isArray(json)
          ? json
          : (json.items ?? json.data ?? []);
        if (mounted) {
          setArticles(list);

          const setCats = new Set<string>();
          list.forEach((it: any) => {
            const cats = it.categories ?? [];
            if (Array.isArray(cats)) {
              cats.forEach((c: string) => {
                if (c && c.trim()) setCats.add(c.trim());
              });
            } else if (typeof cats === "string" && cats.trim()) {
              setCats.add(cats.trim());
            }
          });
          setCategories(["Semua", ...Array.from(setCats)]);
        }
      } catch (e) {
        console.warn("Failed to fetch articles", e);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchArticles();
    return () => {
      mounted = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((it) => {
      const title = (it.title || "").toLowerCase();
      const matchesQuery = q === "" || title.includes(q);
      if (!matchesQuery) return false;

      if (!selectedCategory || selectedCategory === "Semua") return true;
      const cats = it.categories ?? [];
      if (Array.isArray(cats)) return cats.includes(selectedCategory);
      if (typeof cats === "string") return cats === selectedCategory;
      return false;
    });
  }, [articles, query, selectedCategory]);

  function stripHtml(html: string) {
    return html.replace(/<[^>]+>/g, "");
  }

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <View className="gap-2 p-4 border-b border-border">
        <View className="gap-2">
          <View className="flex-row gap-3 items-center">
            <Newspaper size={26} color={primary} />
            <Text className="text-foreground text-2xl font-semibold">
              Artikel Islami
            </Text>
          </View>
          <Text className="text-muted text-sm">
            Berita dan artikel islami setiap hari
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="pt-2"
        >
          {categories.map((cat) => {
            const active = cat === selectedCategory;
            return (
              <Pressable
                key={cat}
                onPress={() => setSelectedCategory(cat)}
                className={`mr-3 px-4 py-2 rounded-full border ${
                  active
                    ? "border-primary bg-primary-muted/10"
                    : "border-border"
                }`}
              >
                <Text
                  className={`text-sm font-medium capitalize ${
                    active ? "text-primary" : "text-muted"
                  }`}
                >
                  {cat}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>
      <View className="flex-1 bg-background">
        {loading ? (
          <View className="flex-1 justify-center items-center">
            <ActivityIndicator size="large" color={primary} />
          </View>
        ) : (
          <FlatList
            data={filtered}
            keyExtractor={(item) =>
              String(item.guid ?? item.link ?? item.title)
            }
            contentContainerStyle={{ paddingBottom: 32 }}
            renderItem={({ item }) => {
              // robust image detection: try several possible fields
              const imageUrl =
                item.thumbnail ||
                (item.enclosure &&
                  (item.enclosure.link || item.enclosure.url)) ||
                item.image ||
                (item.media && item.media.content && item.media.content.url) ||
                item["media:content"]?.url ||
                null;

              const author =
                item.author ||
                item.creator ||
                item["dc:creator"] ||
                item.feed?.author ||
                "";

              return (
                <Pressable
                  onPress={() => {
                    if (item.link) Linking.openURL(item.link).catch(() => {});
                  }}
                >
                  <View className="bg-primary-foreground p-4 gap-3 border-b border-border">
                    {imageUrl ? (
                      <Image
                        source={{ uri: imageUrl }}
                        resizeMode="cover"
                        className="w-full h-40 rounded-lg"
                      />
                    ) : (
                      <View className="w-full h-40 rounded-lg bg-primary-muted" />
                    )}

                    <View className="flex-1 gap-1">
                      <View className="flex-row justify-between items-center">
                        <Text className="text-xs text-muted font-medium">
                          {item.pubDate
                            ? new Date(item.pubDate).toLocaleString()
                            : ""}
                        </Text>
                        {item.categories && item.categories.length > 0 ? (
                          <Text className="text-sm text-primary font-medium">
                            {Array.isArray(item.categories)
                              ? item.categories.join(", ")
                              : item.categories}
                          </Text>
                        ) : null}
                      </View>

                      <View className="gap-3">
                        <View>
                          <Text className="text-base text-foreground font-semibold">
                            {item.title}
                          </Text>
                          <Text className="text-sm text-muted">
                            {stripHtml(item.description || "").slice(0, 120)}
                            {item.description && item.description.length > 120
                              ? "..."
                              : ""}
                          </Text>
                        </View>

                        {author ? (
                          <View className="flex-row gap-1 items-center">
                            <SquarePen size={12} color={primary} />
                            <Text className="text-xs text-primary font-semibold">
                              {author}
                            </Text>
                          </View>
                        ) : null}
                      </View>
                    </View>
                  </View>
                </Pressable>
              );
            }}
          />
        )}
      </View>
    </SafeAreaView>
  );
}
