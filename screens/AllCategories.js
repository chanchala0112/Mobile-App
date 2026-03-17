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
        const colRef = collection(db, "Catergories");
        const snapshot = await getDocs(colRef);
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
    return <Text style={{ textAlign: "center", marginTop: 50 }}>Loading...</Text>;
  }

  return (
    <ScrollView style={styles.container}>

      {/* 🔥 Heading */}
      <Text style={styles.heading}>📂 All Categories</Text>

      {categories.map(cat => (
        <View key={cat.id} style={styles.categoryCard}>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("Subcategories", { category: cat.name })
            }
          >
            <Text style={styles.categoryText}>{cat.name}</Text>
          </TouchableOpacity>

          {cat.subcategories && cat.subcategories.map((sub, index) => (
            <TouchableOpacity
              key={index}
              onPress={() =>
                navigation.navigate("CategoryItems", {
                  category: cat.name,
                  subcategory: sub
                })
              }
            >
              <Text style={styles.subcategoryText}>- {sub}</Text>
            </TouchableOpacity>
          ))}
        </View>
      ))}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f9fafb",
    marginTop: 50
  },

  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#f7931e",
    textAlign: "center",
    marginBottom: 20,
  },

  categoryCard: {
    backgroundColor: "#ffffff",
    padding: 18,
    borderRadius: 15,
    marginBottom: 18,

    // shadow (iOS)
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },

    // elevation (Android)
    elevation: 4,
  },

  categoryText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: 10,
  },

  subcategoryText: {
    fontSize: 15,
    color: "#4b5563",
    marginLeft: 10,
    marginVertical: 4,
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: "#f3f4f6",
    borderRadius: 8,
    overflow: "hidden",
  },
});