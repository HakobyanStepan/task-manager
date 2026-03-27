import { useRouter } from "expo-router";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { Task, useStore } from "../src/store/useStore";

export default function Home() {
  const router = useRouter();
  const { projects, tasks } = useStore();

  const getStats = (projectId: string) => {
    const projectTasks: Task[] = tasks.filter((t) => t.projectId === projectId);
    const done = projectTasks.filter((t) => t.completed).length;

    return {
      total: projectTasks.length,
      progress:
        projectTasks.length === 0
          ? 0
          : Math.round((done / projectTasks.length) * 100),
    };
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22 }}>Projects</Text>

      <FlatList
        data={projects}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const stats = getStats(item.id);

          return (
            <TouchableOpacity
              onPress={() => router.push(`/tasks?projectId=${item.id}`)}
            >
              <View
                style={{
                  padding: 16,
                  backgroundColor: "#fff",
                  borderRadius: 12,
                  marginTop: 10,
                  elevation: 3,
                }}
              >
                <Text>{item.name}</Text>
                <Text>{stats.total} tasks</Text>
                <Text>{stats.progress}% done</Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />

      <TouchableOpacity
        onPress={() => router.push("/add-project")}
        style={{
          position: "absolute",
          bottom: 20,
          right: 20,
          backgroundColor: "#4A90E2",
          padding: 18,
          borderRadius: 50,
        }}
      >
        <Text style={{ color: "#fff" }}>+</Text>
      </TouchableOpacity>
    </View>
  );
}
