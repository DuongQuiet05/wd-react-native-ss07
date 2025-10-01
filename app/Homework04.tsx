import { useNetInfo } from "@react-native-community/netinfo";
import React from "react";
import { StatusBar, StyleSheet, Text, View } from "react-native";

export default function Homework04() {
  const netInfo = useNetInfo();

  const connected = netInfo.isConnected ?? false;
  const type = netInfo.type ?? "unknown";
  const reachable = netInfo.isInternetReachable ?? connected;

  return (
    <View style={styles.container}>
      <StatusBar barStyle={connected ? "dark-content" : "light-content"} />

      {!reachable && (
        <View style={styles.offlineBanner}>
          <Text style={styles.offlineText}>Không có kết nối mạng</Text>
        </View>
      )}

      <Text style={styles.screenTitle}>Trang chủ</Text>

      <View style={styles.card}>
        <Text style={styles.title}>Trạng thái kết nối mạng</Text>

        <Text style={styles.row}>
          Có kết nối không?{" "}
          <Text style={styles.bold}>{reachable ? "Có" : "Không"}</Text>
        </Text>

        <Text style={styles.row}>
          Loại kết nối: <Text style={styles.bold}>{type}</Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 16,
  },
  screenTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginHorizontal: 16,
    marginBottom: 12,
  },
  card: {
    marginHorizontal: 16,
    backgroundColor: "#f3f4f6",
    borderRadius: 8,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },
  row: {
    fontSize: 16,
    marginTop: 6,
  },
  bold: {
    fontWeight: "700",
  },
  offlineBanner: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: "#ef4444", // đỏ
    paddingTop: 12, // để chữ không dính cạnh trên
    paddingBottom: 10,
    alignItems: "center",
    zIndex: 10,
  },
  offlineText: {
    color: "#fff",
    fontWeight: "700",
  },
});
