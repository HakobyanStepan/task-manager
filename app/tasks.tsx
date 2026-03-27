// src/screens/Tasks.tsx
import { Task, useStore } from "@/src/store/useStore";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import DateFilter from "../components/DateFilter";
import StatusFilter from "../components/StatusFilter";
import TaskCard from "../components/TaskCard";

export default function Tasks() {
  const { projectId } = useLocalSearchParams<{ projectId: string }>();
  const router = useRouter();
  const { tasks, toggleTask } = useStore();

  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [filter, setFilter] = useState<"all" | "done" | "todo">("all");

  const filtered: Task[] = tasks.filter((task) => {
    if (task.projectId !== projectId) return false;
    const matchDate = task.date === date;
    const matchStatus =
      filter === "all" ||
      (filter === "done" && task.completed) ||
      (filter === "todo" && !task.completed);
    return matchDate && matchStatus;
  });

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Tasks</Text>
      <DateFilter date={date} setDate={setDate} />
      <StatusFilter filter={filter} setFilter={setFilter} />
      {filtered.map((task) => (
        <TaskCard key={task.id} task={task} onToggle={toggleTask} />
      ))}

      <TouchableOpacity
        onPress={() => router.push(`/create-task?projectId=${projectId}`)}
        style={styles.fab}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#1f1f1f" },
  header: { fontSize: 22, color: "#ccc", marginBottom: 10 },
  fab: {
    position: "absolute",
    bottom: 20,
    right: 20,
    backgroundColor: "#4A90E2",
    padding: 18,
    borderRadius: 50,
  },
  fabText: { color: "#fff", fontSize: 24, textAlign: "center" },
});
