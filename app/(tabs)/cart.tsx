import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function CartScreen() {
  const [note, setNote] = useState("");

  useEffect(() => {
    loadNote();
  }, []);

  const loadNote = async () => {
    try {
      const savedNote = await AsyncStorage.getItem("cartNote");

      if (savedNote !== null) {
        setNote(savedNote);
      }
    } catch (error) {
      console.log("Error loading cart note:", error);
    }
  };

  const saveNote = async (text: string) => {
    try {
      setNote(text);
      await AsyncStorage.setItem("cartNote", text);
    } catch (error) {
      console.log("Error saving cart note:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛒 Cart</Text>

      <Text style={styles.label}>Special Instructions</Text>

      <TextInput
        style={styles.input}
        placeholder="Example: Less sugar, Extra ice..."
        value={note}
        onChangeText={saveNote}
        multiline
      />

      <Text style={styles.saved}>
        Your note is automatically saved.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8F0",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#6F4E37",
    marginBottom: 20,
    textAlign: "center",
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: "bold",
  },
  input: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 15,
    height: 120,
    textAlignVertical: "top",
    borderWidth: 1,
    borderColor: "#ccc",
  },
  saved: {
    marginTop: 20,
    textAlign: "center",
    color: "gray",
  },
});