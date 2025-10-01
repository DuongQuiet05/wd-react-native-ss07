import React, { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Homework01() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.counter}>{count}</Text>

      <View style={styles.buttonContainer}>
        <Button title="GIẢM (-)" onPress={() => setCount(count - 1)} />
        <Button title="TĂNG (+)" onPress={() => setCount(count + 1)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5fcff",
  },
  counter: {
    fontSize: 60,
    fontWeight: "bold",
    marginBottom: 30,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 10,
  },
});
