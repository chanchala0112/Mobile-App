import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  ImageBackground,
  ScrollView,
  TextInput,
  Image,
} from "react-native";
import { auth, db } from "../firebaseConfig";
import { doc, getDoc } from "firebase/firestore";

export default function HomeScreen({ navigation }) {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const user = auth.currentUser;
        if (user) {
          const docRef = doc(db, "users", user.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setUserData(docSnap.data());
          } else {
            console.log("No such user document!");
          }
        }
      } catch (error) {
        console.log("Error fetching user data: ", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#f7931e" />
      </View>
    );
  }

  const userName = userData?.name || "User";

  // Popular items
  const popularItems = [
    {
      name: "Scaffolding Set",
      image: require("../assets/scafold.jpg"),
      description: "Strong and durable scaffolding set for construction work.",
      price: 1500,
      rentPricePerDay: 200,
    },
    {
      name: "Power Drill",
      image: require("../assets/drill.jpg"),
      description: "High-performance electric drill for professional and home use.",
      price: 800,
      rentPricePerDay: 100,
    },
    {
      name: "Cement Package",
      image: require("../assets/cement.jpg"),
      description: "Premium quality cement for building and construction.",
      price: 500,
      rentPricePerDay: 50,
    },
    {
      name: "Wood Boards",
      image: require("../assets/boards.jpg"),
      description: "High-quality wooden boards for construction and furniture.",
      price: 400,
      rentPricePerDay: 40,
    },
  ];

  // All items
  const allItems = [
    {
      name: "Scaffolding Set",
      image: require("../assets/cover.jpg"),
      description: "Strong and durable scaffolding set for construction work.",
      price: 1000,
      rentPricePerDay: 600,
    },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput placeholder="Search..." style={styles.searchInput} />
        <TouchableOpacity style={styles.searchButton}>
          <Text style={styles.searchButtonText}>Search</Text>
        </TouchableOpacity>
      </View>

      {/* Hero Section */}
      <ImageBackground
        source={require("../assets/cover.jpg")}
        style={styles.hero}
        imageStyle={{ borderRadius: 25 }}
      >
        <View style={styles.overlay}>
          <Text style={styles.heroTitle}>Hello, {userName}!</Text>
          <Text style={styles.heroSubtitle}>Manage everything in one place.</Text>
        </View>
      </ImageBackground>
      {/* All Categories Button */}
<TouchableOpacity
  style={styles.allCategoriesButton}
  onPress={() => navigation.navigate("AllCategories")}
>
  <Text style={styles.allCategoriesButtonText}>All Categories</Text>
</TouchableOpacity>

      {/* Categories */}
      <View style={styles.categoryContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity
            style={styles.categoryCard}
            onPress={() =>
              navigation.navigate("CategoryItems", { category: "Scaffolding" })
            }
          >
            <View style={styles.iconBox}>
              <Text style={styles.iconText}>🏗️</Text>
            </View>
            <Text style={styles.categoryText}>Scaffolding</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.categoryCard}
            onPress={() => navigation.navigate("CategoryItems", { category: "Tools" })}
          >
            <View style={styles.iconBox}>
              <Text style={styles.iconText}>🛠️🔩</Text>
            </View>
            <Text style={styles.categoryText}>Tools</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.categoryCard}
            onPress={() => navigation.navigate("CategoryItems", { category: "Machinery" })}
          >
            <View style={styles.iconBox}>
              <Text style={styles.iconText}>⚙️</Text>
            </View>
            <Text style={styles.categoryText}>Machinery</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.categoryCard}
            onPress={() => navigation.navigate("CategoryItems", { category: "Packages" })}
          >
            <View style={styles.iconBox}>
              <Text style={styles.iconText}>📦</Text>
            </View>
            <Text style={styles.categoryText}>Packages</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.categoryCard}
            onPress={() => navigation.navigate("CategoryItems", { category: "Boards" })}
          >
            <View style={styles.iconBox}>
              <Text style={styles.iconText}>🪵</Text>
            </View>
            <Text style={styles.categoryText}>Boards</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Popular Items */}
      <View style={styles.itemsContainer}>
        <Text style={styles.itemsTitle}>Popular Items</Text>
        <View style={styles.itemsGrid}>
          {popularItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.itemCard}
              onPress={() =>
                navigation.navigate("ItemDetails", {
                  name: item.name,
                  image: item.image,
                  description: item.description,
                  price: item.price,
                  rentPricePerDay: item.rentPricePerDay,
                })
              }
            >
              <Image source={item.image} style={styles.itemImage} />
              <Text style={styles.itemText}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Hero Section 2 */}
      <ImageBackground
        source={require("../assets/machine.jpg")}
        style={styles.hero2}
        imageStyle={{ borderRadius: 25 }}
      >
        <View style={styles.overlay}>
          <Text
            style={{
              fontSize: 20,
              color: "#fff",
              textAlign: "center",
              fontWeight: "bold",
            }}
          >
            More Tools are Available for You! Explore Now!
          </Text>
        </View>
      </ImageBackground>

      {/* Quick Access Cards */}
      <View style={styles.cardsContainer}>
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("Orders")}>
          <Text style={styles.cardText}>Orders</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("Cart")}>
          <Text style={styles.cardText}>Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("Profile")}>
          <Text style={styles.cardText}>Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("Settings")}>
          <Text style={styles.cardText}>Settings</Text>
        </TouchableOpacity>
      </View>

      {/* All Items Section */}
      <View style={styles.itemsContainer}>
        <Text style={styles.itemsTitle}>All Items</Text>
        <View style={styles.itemsGrid}>
          {allItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.itemCard}
              onPress={() =>
                navigation.navigate("ItemDetails", {
                  name: item.name,
                  image: item.image,
                  description: item.description,
                  price: item.price,
                  rentPricePerDay: item.rentPricePerDay,
                })
              }
            >
              <Image source={item.image} style={styles.itemImage} />
              <Text style={styles.itemText}>{item.name}</Text>
              <Text style={{ fontSize: 12, color: "#555", marginTop: 5 }}>
                {item.description}
              </Text>
              <Text style={{ fontSize: 14, fontWeight: "bold", marginTop: 3 }}>
                Price: ${item.price} | Rent: ${item.rentPricePerDay}/day
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  searchContainer: { flexDirection: "row", alignItems: "center", marginBottom: -10, marginTop: 25 },
  searchInput: { flex: 1, backgroundColor: "#f1f1f1", padding: 12, borderRadius: 10, fontSize: 16, marginRight: 10 },
  searchButton: { backgroundColor: "#f7931e", paddingVertical: 12, paddingHorizontal: 15, borderRadius: 10 },
  searchButtonText: { color: "#fff", fontWeight: "bold" },
  hero: { width: "100%", height: 200, marginBottom: 30, marginTop: 25, justifyContent: "center", alignItems: "center", overflow: "hidden" },
  hero2: { width: "100%", height: 200, marginBottom: 30, marginTop: -20, justifyContent: "center", alignItems: "center", overflow: "hidden" },
  overlay: { backgroundColor: "rgba(0,0,0,0.4)", width: "100%", height: "100%", justifyContent: "center", alignItems: "center", borderRadius: 25, padding: 20 },
  heroTitle: { fontSize: 24, fontWeight: "bold", color: "#fff" },
  heroSubtitle: { fontSize: 16, color: "#fff" },
  categoryContainer: { marginBottom: 25 },
  categoryCard: { alignItems: "center", marginRight: 15 },
  iconBox: { width: 100, height: 100, backgroundColor: "#f2f2f2", borderRadius: 20, justifyContent: "center", alignItems: "center", marginBottom: 5 },
  categoryText: { fontSize: 12, fontWeight: "500" },
  iconText: { fontSize: 30 },
  itemsContainer: { marginBottom: 30 },
  itemsTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  itemsGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  itemCard: { width: "48%", backgroundColor: "#fff", padding: 15, borderRadius: 15, marginBottom: 15, elevation: 3 },
  itemText: { fontSize: 14, fontWeight: "500" },
  itemImage: { width: "100%", height: 120, borderRadius: 10, marginBottom: 8 },
  cardsContainer: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  card: { width: "45%", backgroundColor: "#f7931e", padding: 20, borderRadius: 15, marginBottom: 15, alignItems: "center" },
  cardText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
allCategoriesButton: {
  backgroundColor: "#f7931e",
  paddingVertical: 12,
  borderRadius: 12,
  marginBottom: 15,
  alignItems: "center",
},
allCategoriesButtonText: {
  color: "#fff",
  fontSize: 16,
  fontWeight: "bold",
},
});