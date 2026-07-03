import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function MenuScreen() {
  const [menu, setMenu] = useState<any[]>([]);
  const [favorites, setFavorites] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadMenu();
    loadFavorites();
  }, []);

  const loadMenu = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      if (!response.ok) {
        throw new Error("Failed to load menu");
      }

      const data = await response.json();

      const coffees = data.slice(0, 6).map((item: any, index: number) => ({
        id: index + 1,
        name: [
          "Americano",
          "Latte",
          "Cappuccino",
          "Iced Coffee",
          "Caramel Frappe",
          "Mocha Frappe",
        ][index],
        price: 120 + index * 20,
      }));

      setMenu(coffees);
    } catch (error) {
      setError("No Internet Connection");
    } finally {
      setLoading(false);
    }
  };

  const loadFavorites = async () => {
    try {
      const savedFavorites = await AsyncStorage.getItem("favorites");

      if (savedFavorites) {
        setFavorites(JSON.parse(savedFavorites));
      }
    } catch (error) {
      console.log(error);
    }
  };

  const toggleFavorite = async (coffee: any) => {
  try {
    let updatedFavorites = [...favorites];

    const index = updatedFavorites.findIndex(
      (item) => item.id === coffee.id
    );

    if (index >= 0) {
      // Remove favorite
      updatedFavorites.splice(index, 1);
    } else {
      // Add favorite
      updatedFavorites.push(coffee);
    }

    setFavorites(updatedFavorites);

    await AsyncStorage.setItem(
      "favorites",
      JSON.stringify(updatedFavorites)
    );
  } catch (error) {
    console.log(error);
  }
};;

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#6F4E37" />
        <Text>Loading Menu...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>☕ JMM Coffee Shop Menu</Text>

      <FlatList
        data={menu}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => {
          const isFavorite = favorites.some(
            (fav) => fav.id === item.id
          );

          return (
            <View style={styles.card}>
              <Text style={styles.name}>{item.name}</Text>

              <Text style={styles.price}>₱{item.price}</Text>

              <TouchableOpacity
                style={styles.button}
                onPress={() => toggleFavorite(item)}
              >
                <Text style={styles.buttonText}>
                  {isFavorite
                    ? "X Remove Favorite"
                    : "🤍 Add Favorite"}
                </Text>
              </TouchableOpacity>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#FFF8F0",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "#6F4E37",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "white",
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
    elevation: 2,
  },

  name: {
    fontSize: 20,
    fontWeight: "bold",
  },

  price: {
    fontSize: 16,
    marginVertical: 10,
  },

  button: {
    backgroundColor: "#6F4E37",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },

  error: {
    color: "red",
    fontSize: 18,
  },
});