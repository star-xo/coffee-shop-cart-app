import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';

export default function HomeScreen({ navigation }) {
  const [coffeeItems, setCoffeeItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCoffee = async () => {
    try {
      setLoading(true);
      setError("");

      // simple working mock API
      const response = await fetch(
        "https://mocki.io/v1/3a1b8c2f-9d5e-4a0b-9c12-abc123456789"
      );

      const json = await response.json();
      setCoffeeItems(json.menu);

    } catch (err) {
      setError("No internet connection. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoffee();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#6F4E37" />
        <Text style={{ color: "#fff", marginTop: 10 }}>Loading menu...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={{ color: "red" }}>{error}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>☕ JMM Coffee House</Text>

      {coffeeItems.map((item, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.price}>{item.price}</Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Details', { item })}
          >
            <Text style={styles.buttonText}>View Item</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    padding: 15,
  },
  header: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#1c1c1c',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  name: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
  price: {
    color: '#d2b48c',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#6F4E37',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000"
  }
});