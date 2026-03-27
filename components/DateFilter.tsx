import DateTimePicker from "@react-native-community/datetimepicker";
import { useState } from "react";
import { Platform, Text, TouchableOpacity } from "react-native";

interface Props {
  date: string;
  setDate: (date: string) => void;
}

export default function DateFilter({ date, setDate }: Props) {
  const [showPicker, setShowPicker] = useState(false);

  return (
    <>
      <TouchableOpacity
        onPress={() => setShowPicker(true)}
        style={{
          padding: 12,
          backgroundColor: "#2e2e2e",
          borderRadius: 10,
          marginBottom: 10,
        }}
      >
        <Text style={{ color: "#fff" }}>Filter Date: {date}</Text>
      </TouchableOpacity>

      {showPicker && (
        <DateTimePicker
          value={new Date(date)}
          mode="date"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={(e, selectedDate) => {
            setShowPicker(Platform.OS === "ios");
            if (selectedDate) setDate(selectedDate.toISOString().slice(0, 10));
          }}
        />
      )}
    </>
  );
}
