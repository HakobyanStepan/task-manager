import { useRouter } from "expo-router";
import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";
import { useStore } from "../src/store/useStore";

interface Project {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
}

export default function AddProject() {
  const [name, setName] = useState<string>("");
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [error, setError] = useState<string>("");

  const { addProject } = useStore();
  const router = useRouter();

  const submit = () => {
    if (!name || !startDate || !endDate) {
      setError("All fields required");
      return;
    }

    if (startDate > endDate) {
      setError("Invalid dates");
      return;
    }

    const newProject: Project = {
      id: Date.now().toString(),
      name,
      startDate,
      endDate,
    };

    addProject(newProject);
    router.push("/");
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, padding: 5 }}
      />
      <TextInput
        placeholder="Start YYYY-MM-DD"
        value={startDate}
        onChangeText={setStartDate}
        style={{ borderWidth: 1, marginTop: 10, padding: 5 }}
      />
      <TextInput
        placeholder="End YYYY-MM-DD"
        value={endDate}
        onChangeText={setEndDate}
        style={{ borderWidth: 1, marginTop: 10, padding: 5 }}
      />

      {error ? (
        <Text style={{ color: "red", marginTop: 5 }}>{error}</Text>
      ) : null}

      <Button title="Create" onPress={submit} />
    </View>
  );
}
