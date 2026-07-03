import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, StyleSheet, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function CartScreen({ route }) {
  const [note, setNote] = useState("");
  const [savedNote, setSavedNote] = useState("");

  const item = route?.params?.item;

  const saveNote = async () => {
    const data = { note };
    await AsyncStorage.setItem("cart_note", JSON.stringify(data));
    setSavedNote(note);
  };

  const loadNote = async () => {
    const value = await AsyncStorage.getItem("cart_note");
    if (value) {
      const parsed = JSON.parse(value);
      setSavedNote(parsed.note);
    }
  };

  useEffect(() => {
    loadNote();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cart</Text>

      {item && (
        <Text style={styles.text}>
          {item.name} - {item.price}
        </Text>
      )}

      <TextInput
        placeholder="Special instructions..."
        placeholderTextColor="#999"
        value={note}
        onChangeText={setNote}
        style={styles.input}
      />

      <Button title="Save Instruction" onPress={saveNote} />

      <Text style={styles.saved}>
        Saved: {savedNote}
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
  text: {
    color: "#ccc",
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