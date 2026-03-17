import React, { useState } from "react";
import { 
  View, Text, StyleSheet, Image, TouchableOpacity, 
  TextInput, ScrollView, Modal 
} from "react-native";

export default function ItemDetails({ route, navigation }) {
  const { name, image, description, price, rentPricePerDay } = route.params;

  const [selectedOption, setSelectedOption] = useState("buy");
  const [quantity, setQuantity] = useState("1");
  const [rentDays, setRentDays] = useState("1");
  const [rentModalVisible, setRentModalVisible] = useState(false);
  const [buyModalVisible, setBuyModalVisible] = useState(false);

  const totalBuy = (parseInt(quantity) || 1) * price;
  const totalRent = (parseInt(rentDays) || 1) * rentPricePerDay;

  const handleAddToCart = () => {
    setBuyModalVisible(true); // Show Buy modal
  };

  const handleRent = () => {
    const days = parseInt(rentDays);
    if (!days || days <= 0) return;
    setRentModalVisible(true); // Show Rent modal
  };

  return (
    <ScrollView style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backButtonText}>⬅ Back to Home</Text>
      </TouchableOpacity>

      {/* Item Image and Title */}
      <Image source={image} style={styles.image} />
      <Text style={styles.title}>{name}</Text>

      <Text style={{ marginBottom: 10, color: "#555" }}>{description}</Text>

      {/* Option Selector */}
      <View style={styles.optionContainer}>
        <TouchableOpacity
          style={[styles.optionButton, selectedOption === "buy" && styles.optionSelected]}
          onPress={() => setSelectedOption("buy")}
        >
          <Text style={[styles.optionText, { color: selectedOption === "buy" ? "#fff" : "#333" }]}>Buy</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.optionButton, selectedOption === "rent" && styles.optionSelected]}
          onPress={() => setSelectedOption("rent")}
        >
          <Text style={[styles.optionText, { color: selectedOption === "rent" ? "#fff" : "#333" }]}>Rent</Text>
        </TouchableOpacity>
      </View>

      {/* Item Details Section */}
      <View style={styles.itemDetailsContainer}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Price:</Text>
          <Text style={styles.detailValue}>${price}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Rent Per Day:</Text>
          <Text style={styles.detailValue}>${rentPricePerDay}</Text>
        </View>

        {selectedOption === "buy" && (
          <>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Quantity:</Text>
              <Text style={styles.detailValue}>{quantity}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Total Buy:</Text>
              <Text style={styles.detailValue}>${totalBuy}</Text>
            </View>
          </>
        )}

        {selectedOption === "rent" && (
          <>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Days:</Text>
              <Text style={styles.detailValue}>{rentDays}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Total Rent:</Text>
              <Text style={styles.detailValue}>${totalRent}</Text>
            </View>
          </>
        )}
      </View>

      {/* Buy Section */}
      {selectedOption === "buy" && (
        <View style={styles.quantityContainer}>
          <Text style={styles.quantityLabel}>Enter Quantity:</Text>
          <TextInput
            style={styles.quantityInput}
            keyboardType="numeric"
            value={quantity}
            onChangeText={setQuantity}
          />
          <TouchableOpacity style={styles.buyButton} onPress={handleAddToCart}>
            <Text style={styles.buttonText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Rent Section */}
      {selectedOption === "rent" && (
        <View style={styles.rentSection}>
          <Text style={styles.quantityLabel}>Enter Days:</Text>
          <TextInput
            style={styles.rentInput}
            keyboardType="numeric"
            value={rentDays}
            onChangeText={setRentDays}
          />
          <TouchableOpacity style={styles.rentButton} onPress={handleRent}>
            <Text style={styles.buttonText}>Rent</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Buy Modal */}
      <Modal transparent={true} visible={buyModalVisible} animationType="fade">
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Purchase Confirmation</Text>
            <Text style={styles.modalText}>
              You have added <Text style={{ fontWeight: "bold" }}>{name}</Text> to your cart.
            </Text>
            <Text style={styles.modalText}>
              Quantity: <Text style={{ fontWeight: "bold" }}>{quantity}</Text>
            </Text>
            <Text style={styles.modalText}>
              Total Price: <Text style={{ fontWeight: "bold" }}>${totalBuy}</Text>
            </Text>
            <TouchableOpacity style={styles.modalButton} onPress={() => setBuyModalVisible(false)}>
              <Text style={styles.buttonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Rent Modal */}
      <Modal transparent={true} visible={rentModalVisible} animationType="fade">
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Rent Confirmation</Text>
            <Text style={styles.modalText}>
              You have rented <Text style={{ fontWeight: "bold" }}>{name}</Text> for <Text style={{ fontWeight: "bold" }}>{rentDays}</Text> day(s).
            </Text>
            <Text style={styles.modalText}>
              Total Rent: <Text style={{ fontWeight: "bold" }}>${totalRent}</Text>
            </Text>
            <TouchableOpacity style={styles.modalButton} onPress={() => setRentModalVisible(false)}>
              <Text style={styles.buttonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9", padding: 20 },
  backButton: { marginBottom: 10, marginTop: 25 },
  backButtonText: { color: "#f7931e", fontSize: 16, fontWeight: "bold" },
  image: { width: "100%", height: 250, borderRadius: 15, marginBottom: 20, resizeMode: "cover" },
  title: { fontSize: 24, fontWeight: "bold", color: "#333", marginBottom: 10 },
  optionContainer: { flexDirection: "row", marginBottom: 20 },
  optionButton: { flex: 1, padding: 12, borderRadius: 10, alignItems: "center", marginHorizontal: 5, backgroundColor: "#c7c5c5" },
  optionSelected: { backgroundColor: "#f7931e" },
  optionText: { fontSize: 16, fontWeight: "bold" },

  itemDetailsContainer: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  detailRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  detailLabel: { fontSize: 16, fontWeight: "500", color: "#555" },
  detailValue: { fontSize: 16, fontWeight: "600", color: "#333" },

  quantityContainer: { marginBottom: 20 },
  quantityLabel: { fontSize: 16, marginBottom: 10, fontWeight: "500" },
  quantityInput: { width: 80, borderWidth: 1, borderColor: "#ccc", borderRadius: 10, padding: 10, backgroundColor: "#fff", textAlign: "center", fontSize: 16, marginBottom: 10 },
  totalPrice: { fontSize: 16, fontWeight: "600", color: "#1a1a1a", marginBottom: 10 },

  rentSection: { marginBottom: 20 },
  rentInput: { width: 80, borderWidth: 1, borderColor: "#ccc", borderRadius: 10, padding: 10, backgroundColor: "#fff", textAlign: "center", fontSize: 16, marginBottom: 10 },
  totalRentText: { fontSize: 16, fontWeight: "600", color: "#ff6600", marginBottom: 10 },

  buyButton: { backgroundColor: "#f7931e", paddingVertical: 15, borderRadius: 12, alignItems: "center" },
  rentButton: { backgroundColor: "#f7931e", paddingVertical: 12, borderRadius: 10, alignItems: "center" },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },

  modalBackground: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", alignItems: "center" },
  modalContainer: { width: 300, backgroundColor: "#fff", borderRadius: 12, padding: 20, alignItems: "center" },
  modalTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 15 },
  modalText: { fontSize: 16, textAlign: "center", marginBottom: 10 },
  modalButton: { backgroundColor: "#f7931e", paddingVertical: 12, paddingHorizontal: 30, borderRadius: 10, marginTop: 10 }
});