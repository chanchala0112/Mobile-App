import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, ActivityIndicator, Image } from "react-native";
import { db } from "../firebaseConfig"; // make sure your firebase config file path is correct
import { collection, query, where, getDocs } from "firebase/firestore";

export default function CategoryItemsScreen({ route, navigation }) {
  const { category, subcategory } = route.params; // selected category and optional subcategory
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const itemsRef = collection(db, "items");

        // Build query: filter by category, optionally subcategory
        let q = query(itemsRef, where("category", "==", category));
        if (subcategory) {
          q = query(itemsRef, where("category", "==", category), where("subcategory", "==", subcategory));
        }

        const snapshot = await getDocs(q);
        const fetchedItems = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setItems(fetchedItems);
      } catch (error) {
        console.log("Error fetching items:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, [category, subcategory]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#f7931e" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        {subcategory ? `${subcategory} in ${category}` : `${category} Items`}
      </Text>

      {items.length === 0 && <Text style={styles.noData}>No items found.</Text>}

      <View style={styles.itemsGrid}>
        {items.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.itemCard}
            onPress={() => navigation.navigate("ItemDetails", { item })}
          >
            <Image source={{ uri: item.image }} style={styles.itemImage} />
            <Text style={styles.itemText}>{item.name}</Text>
            <Text style={styles.itemDescription}>{item.description}</Text>
            <Text style={styles.itemPrice}>
              Price: ${item.price} | Rent: ${item.rentPricePerDay}/day
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff", marginTop: 50 },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, fontWeight: "bold", color: "#f7931e", textAlign: "center", marginBottom: 20 },
  noData: { textAlign: "center", color: "#888", fontSize: 16, marginTop: 20 },
  itemsGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  itemCard: { width: "48%", backgroundColor: "#fff", padding: 15, borderRadius: 15, marginBottom: 15, elevation: 3 },
  itemText: { fontSize: 16, fontWeight: "500", marginTop: 5 },
  itemDescription: { fontSize: 12, color: "#555", marginTop: 5 },
  itemPrice: { fontSize: 14, fontWeight: "bold", marginTop: 5 },
  itemImage: { width: "100%", height: 120, borderRadius: 10 },
});