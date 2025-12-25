import { Text } from "@/components/ui/text";
import { FlatList, ScrollView, View, Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useImage, Image } from "expo-image";
import { cssInterop } from "nativewind";

cssInterop(Image, { className: "style" });

const win = Dimensions.get("window");

export default function Home() {
  const imageUrls = [
    "https://img-r1.2xstorage.com/apocalypse-sword-god/85/1.webp",
    "https://img-r1.2xstorage.com/apocalypse-sword-god/85/2.webp",
    "https://img-r1.2xstorage.com/apocalypse-sword-god/85/3.webp",
    "https://img-r1.2xstorage.com/apocalypse-sword-god/85/4.webp",
    "https://img-r1.2xstorage.com/apocalypse-sword-god/85/5.webp",
    "https://img-r1.2xstorage.com/apocalypse-sword-god/85/6.webp",
    "https://img-r1.2xstorage.com/apocalypse-sword-god/85/7.webp",
    "https://img-r1.2xstorage.com/apocalypse-sword-god/85/8.webp",
  ];

  Image.prefetch(imageUrls, {
    headers: { Referer: "https://www.natomanga.com/" },
  });

  const images = imageUrls.map((url) =>
    useImage(url, {
      onError(error, retry) {
        console.error("Loading failed:", error.message);
      },
    })
  );

  return (
    <FlatList
      className="flex-1"
      data={images}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item }) => {
        return (
          <Image
            source={item}
            cachePolicy={"memory-disk"}
            style={{
              width: win.width,
              height: (item?.height * win.width) / item?.width,
            }}
            contentFit="cover"
          />
        );
      }}
    />
  );
}
