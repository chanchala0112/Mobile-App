import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, ActivityIndicator } from "react-native";
import { auth, db } from "../firebaseConfig"; 
import { collection, getDocs } from "firebase/firestore";

export default function CategoriesScreen({ navigation }) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all categories from Firebase
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const categoriesRef = collection(db, "Catergories");
        const snapshot = await getDocs(categoriesRef);
        const cats = snapshot.docs.map(doc => ({
          id: doc.id,
          name: doc.id,
          subcategories: doc.data()[doc.id] || []
        }));
        setCategories(cats);
      } catch (error) {
        console.log("Error fetching categories:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#f7931e" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>All Categories</Text>
      {categories.length === 0 && <Text style={styles.noData}>No categories available.</Text>}
      {categories.map((cat, index) => (
        <View key={cat.id || index} style={styles.categoryCard}>
          <Text style={styles.categoryName}>{cat.name}</Text>
          {cat.subcategories && cat.subcategories.length > 0 ? (
            cat.subcategories.map((sub, subIndex) => (
              <TouchableOpacity
                key={subIndex}
                style={styles.subcategoryCard}
                onPress={() =>
                  navigation.navigate("CategoryItems", {
                    category: cat.name,
                    subcategory: sub,
                  })
                }
              >
                <Text style={styles.subcategoryText}>{sub}</Text>
              </TouchableOpacity>
            ))
          ) : (
            <Text style={styles.noSub}>No subcategories</Text>
          )}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 50, backgroundColor: "#fff" },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, fontWeight: "bold", color: "#f7931e", textAlign: "center", marginBottom: 20 },
  noData: { textAlign: "center", color: "#888", fontSize: 16, marginTop: 20 },
  categoryCard: { marginBottom: 20, padding: 15, backgroundColor: "#fff", borderRadius: 15, elevation: 3 },
  categoryName: { fontSize: 18, fontWeight: "bold", marginBottom: 10, color: "#333" },
  subcategoryCard: { padding: 10, marginVertical: 5, backgroundColor: "#f3f3f3", borderRadius: 10 },
  subcategoryText: { fontSize: 16, color: "#555" },
  noSub: { fontSize: 14, color: "#aaa", fontStyle: "italic" },
});
