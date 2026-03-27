import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Button, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const check = async () => {
      const seen = await AsyncStorage.getItem("seen");
      if (seen) router.replace("/home");
    };
    check();
  }, []);

  const start = async () => {
    await AsyncStorage.setItem("seen", "true");
    router.replace("/home");
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24 }}>Task Manager</Text>
      <Button title="Let's Start" onPress={start} />
    </View>
  );
}
