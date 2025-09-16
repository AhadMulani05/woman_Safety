import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function SOSButton({ onPress }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>SOS</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "#E63946",
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
  },
  text: {
    fontSize: 48,
    color: "#fff",
    fontWeight: "bold",
  },
});
