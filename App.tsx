import React, { useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";

export default function App() {
  const [input, setInput] = useState("");

  const handlePress = (value) => {
    if (value === "C") {
      setInput("");
      return;
    }
    if (value === "=") {
      try {
        setInput(eval(input).toString());
      } catch (e) {
        setInput("Error");
      }
      return;
    }
    setInput(input + value);
  };

  const buttons = [
    ["C", "/", "*", "⌫"],
    ["7", "8", "9", "-"],
    ["4", "5", "6", "+"],
    ["1", "2", "3", "="],
    ["0", ".", ""],
  ];

  const handleSpecial = (value) => {
    if (value === "⌫") {
      setInput(input.slice(0, -1));
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.display}>
        <Text style={styles.displayText}>{input || "0"}</Text>
      </View>

      <View style={styles.buttons}>
        {buttons.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((button, buttonIndex) => (
              <TouchableOpacity
                key={buttonIndex}
                style={styles.button}
                onPress={() =>
                  ["⌫"].includes(button)
                    ? handleSpecial(button)
                    : handlePress(button)
                }
              >
                <Text style={styles.buttonText}>{button}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1c1c1c",
  },
  display: {
    flex: 2,
    justifyContent: "flex-end",
    alignItems: "flex-end",
    padding: 20,
    backgroundColor: "#000",
  },
  displayText: {
    fontSize: 48,
    color: "white",
  },
  buttons: {
    flex: 5,
    backgroundColor: "#3d3d3d",
  },
  row: {
    flexDirection: "row",
    flex: 1,
  },
  button: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 0.5,
    borderColor: "#555",
  },
  buttonText: {
    fontSize: 28,
    color: "white",
  },
});
