import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { auth, db } from "../firebaseConfig";
import { collection, getDocs } from "firebase/firestore";

export default function AllCategories({ navigation }) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const colRef = collection(db, "categories");
        const snapshot = await getDocs(colRef);
        const cats = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setCategories(cats);
      } catch (error) {
        console.log("Error fetching categories:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  if (loading) return <Text style={{ textAlign: "center", marginTop: 50 }}>Loading...</Text>;

  return (
    <ScrollView style={styles.container}>
      {categories.map(cat => (
        <TouchableOpacity
          key={cat.id}
          style={styles.categoryCard}
          onPress={() => navigation.navigate("CategoryItems", { category: cat.name })}
        >
          <Text style={styles.categoryText}>{cat.name}</Text>
          {cat.subcategories && cat.subcategories.map((sub, index) => (
            <Text key={index} style={styles.subcategoryText}>- {sub}</Text>
          ))}
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  categoryCard: { padding: 15, backgroundColor: "#f2f2f2", borderRadius: 10, marginBottom: 15 },
  categoryText: { fontSize: 16, fontWeight: "bold" },
  subcategoryText: { fontSize: 14, marginLeft: 10, color: "#555" },
});