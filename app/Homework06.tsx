import React, { createContext, useContext, useMemo, useState } from "react";
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";

type ThemeName = "light" | "dark";

type Theme = {
  name: ThemeName;
  bg: string;
  text: string;
  card: string;
  mutedText: string;
};

const LIGHT: Theme = {
  name: "light",
  bg: "#F3F4F6",
  text: "#111827",
  card: "#FFFFFF",
  mutedText: "#6B7280",
};

const DARK: Theme = {
  name: "dark",
  bg: "#0F0F0F",
  text: "#F9FAFB",
  card: "#2A2A2A",
  mutedText: "#9CA3AF",
};

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}

export default function Homework06() {
  const [name, setName] = useState<ThemeName>("light");

  const value = useMemo<ThemeContextValue>(() => {
    const theme = name === "light" ? LIGHT : DARK;
    return {
      theme,
      toggleTheme: () => setName((p) => (p === "light" ? "dark" : "light")),
    };
  }, [name]);

  const isDark = value.theme.name === "dark";

  return (
    <ThemeContext.Provider value={value}>
      <SafeAreaView style={{ flex: 1, backgroundColor: value.theme.bg }}>
        <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
        <Screen />
      </SafeAreaView>
    </ThemeContext.Provider>
  );
}

function Screen() {
  const { theme, toggleTheme } = useTheme();
  const s = styles(theme);

  return (
    <View style={s.container}>
      <Text style={s.title}>Trang chủ</Text>

      <View style={s.card}>
        <View style={s.row}>
          <Text style={[s.h2, { flex: 1 }]}>Theme Switcher</Text>
          <Switch
            value={theme.name === "dark"}
            onValueChange={toggleTheme}
            thumbColor="#e5e7eb"
            trackColor={{ false: "#9CA3AF", true: "#2563EB" }}
          />
        </View>

        <Text style={s.p}>Đây là Component Con</Text>
        <Child />
      </View>
    </View>
  );
}

function Child() {
  const { theme } = useTheme();
  const s = styles(theme);

  return (
    <View style={[s.innerCard, { marginTop: 8 }]}>
      <GrandChild />
    </View>
  );
}

function GrandChild() {
  const { theme } = useTheme();
  const s = styles(theme);

  return <Text style={s.mutedBox}>Tôi là Component Cháu</Text>;
}

const styles = (t: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: t.bg,
      padding: 16,
    },
    title: {
      fontSize: 22,
      fontWeight: "700",
      color: t.text,
      marginBottom: 12,
    },
    card: {
      backgroundColor: t.bg === LIGHT.bg ? "#ECEFF3" : "#141414",
      borderRadius: 12,
      padding: 16,
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 16,
    },
    h2: {
      fontSize: 18,
      fontWeight: "700",
      color: t.text,
    },
    p: {
      color: t.text,
      marginBottom: 8,
      fontSize: 16,
    },
    innerCard: {
      backgroundColor: t.card,
      borderRadius: 10,
      padding: 12,
    },
    mutedBox: {
      color: t.mutedText,
      fontSize: 16,
      fontWeight: "600",
    },
  });
