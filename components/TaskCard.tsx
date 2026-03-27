import { Task } from "@/src/store/useStore";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

interface Props {
  task: Task;
  onToggle: (id: string) => void;
}

export default function TaskCard({ task, onToggle }: Props) {
  return (
    <TouchableOpacity onPress={() => onToggle(task.id)}>
      <Text style={[styles.taskCard, task.completed && styles.completedTask]}>
        {task.title} {task.completed ? "✅" : ""}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  taskCard: {
    marginTop: 10,
    padding: 12,
    backgroundColor: "#2e2e2e",
    borderRadius: 10,
    color: "#fff",
  },
  completedTask: {
    textDecorationLine: "line-through",
    opacity: 0.6,
  },
});
