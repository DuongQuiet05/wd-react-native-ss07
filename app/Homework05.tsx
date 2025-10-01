import React, { useReducer, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type Todo = {
  id: string;
  name: string;
  completed: boolean;
};

type Action =
  | { type: "ADD_TODO"; payload: { name: string } }
  | { type: "TOGGLE_TODO"; payload: { id: string } }
  | { type: "DELETE_TODO"; payload: { id: string } };

function todoReducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case "ADD_TODO": {
      const name = action.payload.name.trim();
      if (!name) return state;
      const newTodo: Todo = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name,
        completed: false,
      };
      return [newTodo, ...state];
    }
    case "TOGGLE_TODO":
      return state.map((t) =>
        t.id === action.payload.id ? { ...t, completed: !t.completed } : t
      );
    case "DELETE_TODO":
      return state.filter((t) => t.id !== action.payload.id);
    default:
      return state;
  }
}

export default function Homework05() {
  const [todos, dispatch] = useReducer(todoReducer, [
    { id: "1", name: "Create API login", completed: false },
    { id: "2", name: "Update API Register", completed: false },
  ]);
  const [text, setText] = useState("");

  const addTodo = () => {
    dispatch({ type: "ADD_TODO", payload: { name: text } });
    setText("");
  };

  const renderItem = ({ item }: { item: Todo }) => (
    <View style={styles.item}>
      <TouchableOpacity
        style={styles.itemContent}
        onPress={() =>
          dispatch({ type: "TOGGLE_TODO", payload: { id: item.id } })
        }
      >
        <Text style={[styles.itemText, item.completed && styles.completedText]}>
          {item.name}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.deleteBtn}
        onPress={() =>
          dispatch({ type: "DELETE_TODO", payload: { id: item.id } })
        }
      >
        <Text style={styles.deleteText}>X</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Trang chủ</Text>

      <View style={styles.inputRow}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Thêm công việc mới..."
          style={styles.input}
          onSubmitEditing={addTodo}
          returnKeyType="done"
        />
        <TouchableOpacity style={styles.addBtn} onPress={addTodo}>
          <Text style={styles.addBtnText}>THÊM</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingVertical: 8 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 12,
  },
  inputRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  addBtn: {
    backgroundColor: "#1E88E5",
    paddingHorizontal: 14,
    justifyContent: "center",
    borderRadius: 8,
  },
  addBtnText: {
    color: "#fff",
    fontWeight: "700",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f3f4f6",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 10,
    elevation: 2,
  },
  itemContent: {
    flex: 1,
  },
  itemText: {
    fontSize: 16,
    fontWeight: "500",
  },
  completedText: {
    textDecorationLine: "line-through",
    color: "#9ca3af",
  },
  deleteBtn: {
    marginLeft: 12,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#fee2e2",
    alignItems: "center",
    justifyContent: "center",
  },
  deleteText: {
    color: "#ef4444",
    fontWeight: "800",
  },
});
