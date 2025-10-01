import { useDimensions } from "@react-native-community/hooks";
import React from "react";
import { FlatList, StatusBar, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const DATA = Array.from({ length: 12 }, (_, i) => `Item ${i + 1}`);

export default function Homework07() {
  const { screen } = useDimensions();
  const isPortrait = screen.height >= screen.width;
  const numColumns = isPortrait ? 1 : 2;

  const renderItem = ({ item }: { item: string }) => (
    <View style={[styles.card, !isPortrait && styles.cardLandscape]}>
      <Text style={styles.cardText}>{item}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.title}>Trang chủ</Text>

      <Text style={styles.mode}>
        Chế độ hiển thị: {isPortrait ? "Dọc (Portrait)" : "Ngang (Landscape)"}
      </Text>

      <FlatList
        data={DATA}
        keyExtractor={(x) => x}
        renderItem={renderItem}
        key={numColumns}
        numColumns={numColumns}
        columnWrapperStyle={!isPortrait ? { gap: 12 } : undefined}
        contentContainerStyle={{ padding: 12, gap: 12 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  title: {
    fontSize: 22,
    fontWeight: "700",
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 4,
  },
  mode: {
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
  },
  card: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
  },
  cardLandscape: {
    // Khi 2 cột, mỗi card chia đều hàng
    minWidth: 0,
  },
});
