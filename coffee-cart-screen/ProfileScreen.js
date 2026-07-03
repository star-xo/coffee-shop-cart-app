import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, StyleSheet, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProfileScreen() {
  const [name, setName] = useState("");
  const [savedName, setSavedName] = useState("");

  const saveName = async () => {
    const data = { name };
    await AsyncStorage.setItem("profile_name", JSON.stringify(data));
    setSavedName(name);
  };

  const loadName = async () => {
    const value = await AsyncStorage.getItem("profile_name");
    if (value) {
      const parsed = JSON.parse(value);
      setSavedName(parsed.name);
    }
  };

  useEffect(() => {
    loadName();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      <TextInput
        placeholder="Enter your name"
        placeholderTextColor="#999"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <Button title="Save Name" onPress={saveName} />

      <Text style={styles.saved}>
        Saved: {savedName}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    padding: 20
  },
  title: {
    fontSize: 22,
    color: "#fff",
    marginBottom: 10
  },
  input: {
    borderWidth: 1,
    borderColor: "#555",
    padding: 10,
    color: "#fff",
    marginBottom: 10
  },
  saved: {
    color: "#d2b48c",
    marginTop: 10
  }
});