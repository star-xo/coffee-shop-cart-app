import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DetailScreen({ route, navigation }) {
  const { coffee } = route.params;

  // Example descriptions for each coffee
  const descriptions = {
    Americano: "Bold and strong black coffee brewed with espresso shots.",
    Latte: "Smooth espresso blended with steamed milk and a light foam.",
    Cappuccino: "Rich espresso topped with frothy milk foam.",
    Mocha: "Chocolatey espresso drink with steamed milk and whipped cream.",
    "Flat White": "Velvety espresso with microfoam milk for a creamy texture.",
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Coffee Details</Text>
      <Text style={styles.category}>HOT DRINKS</Text>
      <Text style={styles.itemName}>{coffee.name}</Text>
      <Text style={styles.price}>Price: {coffee.price}</Text>
      <Text style={styles.description}>
        {descriptions[coffee.name] || `A delicious ${coffee.name} to brighten your day!`}
      </Text>

      <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
        <Text style={styles.buttonText}>← Back to Menu</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000', padding: 20 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#fff', marginBottom: 10 },
  category: { fontSize: 18, color: '#8B5E3C', marginBottom: 10 }, // brown accent
  itemName: { fontSize: 22, fontWeight: 'bold', color: '#fff' },
  price: { fontSize: 20, marginTop: 10, color: '#8B5E3C' }, // brown accent
  description: { marginTop: 20, fontSize: 16, color: '#ccc', textAlign: 'center' },
  button: { marginTop: 30, backgroundColor: '#8B5E3C', padding: 12, borderRadius: 6 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});