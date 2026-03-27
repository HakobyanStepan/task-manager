import DateTimePicker from "@react-native-community/datetimepicker";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  Button,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Task, useStore } from "../src/store/useStore";

export default function CreateTask() {
  const { projectId } = useLocalSearchParams<{ projectId: string }>();
  const { addTask } = useStore();
  const router = useRouter();

  const [title, setTitle] = useState<string>("");
  const [date, setDate] = useState<Date>(new Date());
  const [showPicker, setShowPicker] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const submit = () => {
    if (!title) {
      setError("All fields required");
      return;
    }

    const newTask: Task & { projectId: string; date: string } = {
      id: Date.now().toString(),
      title,
      projectId: projectId || "",
      date: date.toISOString().slice(0, 10),
      completed: false,
    };

    addTask(newTask);
    router.push("/");
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <Button
        title={`Date: ${date.toISOString().slice(0, 10)}`}
        onPress={() => setShowPicker(true)}
      />

      <DateTimePicker
        value={date}
        mode="date"
        display={Platform.OS === "ios" ? "spinner" : "default"}
        onChange={(event, selectedDate) => {
          setShowPicker(Platform.OS === "ios"); // iOS keep open
          if (selectedDate) setDate(selectedDate);
        }}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Button title="Create Task" onPress={submit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  input: {
    borderWidth: 1,
    marginBottom: 10,
    padding: 8,
    borderRadius: 6,
  },
  error: {
    color: "red",
    marginVertical: 5,
  },
});
