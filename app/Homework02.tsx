import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Homework02() {
  // State lưu thời gian hiện tại
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    // Tạo interval cập nhật mỗi giây
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // Cleanup: clearInterval khi component bị unmount
    return () => clearInterval(timer);
  }, []);

  // Format thời gian: HH:MM:SS
  const formatTime = (date: Date) => {
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.clock}>{formatTime(time)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000", // nền đen giống hình
  },
  clock: {
    fontSize: 50,
    fontWeight: "bold",
    color: "#fff", // chữ trắng
  },
});
