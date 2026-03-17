import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, ActivityIndicator } from "react-native";
import { db } from "../firebaseConfig"; 
import { doc, getDoc } from "firebase/firestore";

export default function SubcategoriesScreen({ route, navigation }) {
  const { category } = route.params;
  const [subcategories, setSubcategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSubcategories = async () => {
      try {
        const docRef = doc(db, "Catergories", category);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setSubcategories(data[category] || []);
        } else {
          setSubcategories([]);
        }
      } catch (error) {
        console.log("Error fetching subcategories:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSubcategories();
  }, [category]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#f7931e" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{category}</Text>
      
      <TouchableOpacity
        style={styles.viewItemsButton}
        onPress={() => navigation.navigate("CategoryItems", { category })}
      >
        <Text style={styles.viewItemsText}>View All {category} Items</Text>
      </TouchableOpacity>

      {subcategories.length === 0 && (
        <View style={styles.noDataContainer}>
            <Text style={styles.noData}>No subcategories available.</Text>
        </View>
      )}

      {subcategories.map((sub, index) => (
        <TouchableOpacity
          key={index}
          style={styles.subcategoryCard}
          onPress={() =>
            navigation.navigate("CategoryItems", {
              category: category,
              subcategory: sub,
            })
          }
        >
          <Text style={styles.subcategoryText}>{sub}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 50, backgroundColor: "#fff" },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, fontWeight: "bold", color: "#f7931e", textAlign: "center", marginBottom: 20 },
  noDataContainer: { alignItems: "center", marginTop: 20 },
  noData: { textAlign: "center", color: "#888", fontSize: 16, marginBottom: 20 },
  viewItemsButton: { backgroundColor: "#f7931e", padding: 15, borderRadius: 10, alignItems: "center", marginBottom: 20 },
  viewItemsText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  subcategoryCard: { padding: 15, marginVertical: 8, backgroundColor: "#f3f3f3", borderRadius: 10, elevation: 2 },
  subcategoryText: { fontSize: 18, color: "#333", fontWeight: "500" },
});
