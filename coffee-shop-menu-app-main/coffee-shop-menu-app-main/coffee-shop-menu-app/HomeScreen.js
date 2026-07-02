import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const menu = {
  "Hot Drinks": [
    { id: '1', name: 'Americano', price: '$2.50' },
    { id: '2', name: 'Latte', price: '$3.50' },
    { id: '3', name: 'Cappuccino', price: '$3.00' },
    { id: '4', name: 'Mocha', price: '$3.75' },
    { id: '5', name: 'Flat White', price: '$3.25' },
  ],
  "Desserts": [
    { id: '6', name: 'Cheesecake', price: '$4.00' },
    { id: '7', name: 'Brownie', price: '$3.25' },
  ],
  "Cold Drinks": [
    { id: '8', name: 'Iced Coffee', price: '$3.00' },
    { id: '9', name: 'Caramel Frappe', price: '$4.50' },
  ],
};

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>JMM's Coffee House Menu</Text>
      {Object.keys(menu).map((category) => (
        <View key={category} style={styles.section}>
          <Text style={styles.sectionTitle}>{category}</Text>
          {menu[category].map((item) => (
            <View key={item.id} style={styles.item}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>{item.price}</Text>
              <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate('Detail', { coffee: item })}
              >
                <Text style={styles.buttonText}>View Item</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#000' }, // black background
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 20, textAlign: 'center' },
  section: { marginBottom: 25 },
  sectionTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 10, color: '#fff' },
  item: { marginBottom: 15 },
  itemName: { fontSize: 18, color: '#fff' },
  itemPrice: { color: '#ccc', marginBottom: 5 },
  button: { backgroundColor: '#8B5E3C', padding: 10, borderRadius: 6, alignItems: 'center' }, // brown button
  buttonText: { color: '#fff', fontWeight: 'bold' },
});