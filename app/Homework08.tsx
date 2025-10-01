import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useDebounce } from "./custom08";

// Mock “API” tìm kiếm: trả kết quả sau 400ms
async function searchApi(query: string): Promise<string[]> {
  const SOURCE = [
    "React",
    "React Native",
    "Redux",
    "React Navigation",
    "Tailwind",
    "TypeScript",
    "Java",
    "Spring Boot",
    "JWT",
    "MongoDB",
    "MySQL",
    "Docker",
    "Kotlin",
    "Swift",
    "Flutter",
    "Node.js",
    "Express",
    "Next.js",
  ];

  // giả lập network delay
  await new Promise((r) => setTimeout(r, 400));
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return SOURCE.filter((x) => x.toLowerCase().includes(q));
}

export default function Homework08() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const debouncedQuery = useDebounce(query, 500);

  const requestId = useRef(0);

  useEffect(() => {
    let isActive = true;
    const run = async () => {
      setError(null);
      if (!debouncedQuery.trim()) {
        setResults([]);
        setLoading(false);
        return;
      }
      setLoading(true);
      const id = ++requestId.current;
      try {
        const data = await searchApi(debouncedQuery);
        if (isActive && id === requestId.current) {
          setResults(data);
        }
      } catch (e) {
        if (isActive && id === requestId.current) {
          setError("Có lỗi khi tìm kiếm");
        }
      } finally {
        if (isActive && id === requestId.current) {
          setLoading(false);
        }
      }
    };
    run();

    return () => {
      isActive = false;
    };
  }, [debouncedQuery]);

  const listEmptyComp = useMemo(
    () => (
      <View style={{ paddingVertical: 24 }}>
        <Text style={{ textAlign: "center", color: "#6B7280" }}>
          {debouncedQuery.trim()
            ? "Không có kết quả phù hợp"
            : "Nhập từ khóa để bắt đầu tìm kiếm"}
        </Text>
      </View>
    ),
    [debouncedQuery]
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Tìm kiếm (debounce)</Text>

      <View style={styles.inputRow}>
        <TextInput
          placeholder="Nhập từ khóa..."
          value={query}
          onChangeText={setQuery}
          style={styles.input}
          returnKeyType="search"
        />
        <TouchableOpacity
          style={styles.clearBtn}
          onPress={() => {
            setQuery("");
            setResults([]);
            setError(null);
          }}
        >
          <Text style={styles.clearText}>Xóa</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.statusRow}>
        <Text style={styles.statusText}>
          Giá trị debounced: <Text style={styles.bold}>{debouncedQuery}</Text>
        </Text>
        {loading && <ActivityIndicator />}
      </View>

      {error ? (
        <Text style={[styles.statusText, { color: "#DC2626" }]}>{error}</Text>
      ) : null}

      <FlatList
        data={results}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemText}>{item}</Text>
          </View>
        )}
        ListEmptyComponent={listEmptyComp}
        contentContainerStyle={{ paddingVertical: 8 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  inputRow: { flexDirection: "row", gap: 8, marginBottom: 8 },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  clearBtn: {
    backgroundColor: "#111827",
    paddingHorizontal: 14,
    justifyContent: "center",
    borderRadius: 10,
  },
  clearText: { color: "#fff", fontWeight: "700" },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 8,
    justifyContent: "space-between",
  },
  statusText: { color: "#374151" },
  bold: { fontWeight: "700" },
  item: {
    backgroundColor: "#F3F4F6",
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  itemText: { fontSize: 16, fontWeight: "600", color: "#111827" },
});
