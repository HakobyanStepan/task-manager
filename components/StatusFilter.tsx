import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Props {
  filter: "all" | "done" | "todo";
  setFilter: (filter: "all" | "done" | "todo") => void;
}

export default function StatusFilter({ filter, setFilter }: Props) {
  return (
    <View style={styles.filterRow}>
      {["all", "done", "todo"].map((f) => (
        <TouchableOpacity
          key={f}
          onPress={() => setFilter(f as "all" | "done" | "todo")}
          style={styles.filterBtn}
        >
          <Text style={styles.filterText}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  filterRow: { flexDirection: "row", gap: 10, marginBottom: 10 },
  filterBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: "#2e2e2e",
    borderRadius: 6,
  },
  filterText: { color: "#ccc" },
});
