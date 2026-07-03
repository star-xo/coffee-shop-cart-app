import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function ProfileScreen() {
  const [name, setName] = useState("");

  useEffect(() => {
    loadName();
  }, []);

  const loadName = async () => {
    try {
      const savedName = await AsyncStorage.getItem("profileName");

      if (savedName !== null) {
        setName(savedName);
      }
    } catch (error) {
      console.log("Error loading profile:", error);
    }
  };

  const saveName = async (text: string) => {
    try {
      setName(text);
      await AsyncStorage.setItem("profileName", text);
    } catch (error) {
      console.log("Error saving profile:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👤 Profile</Text>

      <Text style={styles.label}>Your Name</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={name}
        onChangeText={saveName}
      />

      <Text style={styles.saved}>
        Your name is automatically saved.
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
    borderWidth: 1,
    borderColor: "#ccc",
    fontSize: 16,
  },
  saved: {
    marginTop: 20,
    textAlign: "center",
    color: "gray",
  },
});