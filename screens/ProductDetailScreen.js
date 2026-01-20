import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const UNIT_PRICE = 8.5; // Bir məhsulun qiyməti

export default function ProductDetailScreen({ navigation }) {
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState("Original");
  const [selectedDrink, setSelectedDrink] = useState("Coca-Cola");
  const [totalPrice, setTotalPrice] = useState(UNIT_PRICE);

  // Say dəyişəndə qiyməti yenilə
  useEffect(() => {
    setTotalPrice((quantity * UNIT_PRICE).toFixed(2));
  }, [quantity]);

  const handleAddToBasket = () => {
    // Məlumatları Payment səhifəsinə göndəririk
    navigation.navigate("Payment", {
      initialQuantity: quantity,
      unitPrice: UNIT_PRICE,
      selectedOption,
      selectedDrink,
    });
  };

  const RadioButton = ({ label, checked, onPress }) => (
    <TouchableOpacity style={styles.radioContainer} onPress={onPress}>
      <View style={styles.radioCircle}>
        {checked && <View style={styles.selectedRb} />}
      </View>
      <Text style={styles.radioText}>{label}</Text>
      <Text style={styles.radioPrice}>0.00 ₼</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.addressContainer}>
          <Ionicons name="location-sharp" size={20} color="black" />
          <Text style={styles.addressText}>Fakhreddin Asadov</Text>
          <Ionicons name="chevron-down" size={16} color="black" />
        </View>
        <View style={styles.headerIcons}>
          <MaterialCommunityIcons
            name="map-marker-radius-outline"
            size={24}
            color="black"
            style={{ marginRight: 15 }}
          />
          <TouchableOpacity>
            <Ionicons name="close" size={24} color="black" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView>
        <View style={styles.imagePlaceholder}>
          <Ionicons name="camera-outline" size={60} color="white" />
          <Text style={styles.noImageText}>NO IMAGE</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>Shefburger Menu</Text>
          <View style={styles.priceContainer}>
            <Text style={styles.oldPrice}>{(UNIT_PRICE + 2).toFixed(2)} ₼</Text>
            <Text style={styles.newPrice}>{UNIT_PRICE.toFixed(2)} ₼</Text>
          </View>
          <Text style={styles.description}>
            Shefburger, Medium fries, Drink (of choice), Ketchup
          </Text>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Option</Text>
              <View style={styles.requiredBadge}>
                <Text style={styles.requiredText}>Required</Text>
              </View>
            </View>
            <RadioButton
              label="Original"
              checked={selectedOption === "Original"}
              onPress={() => setSelectedOption("Original")}
            />
            <RadioButton
              label="Spicy"
              checked={selectedOption === "Spicy"}
              onPress={() => setSelectedOption("Spicy")}
            />
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Drink Choose:</Text>
              <View style={styles.requiredBadge}>
                <Text style={styles.requiredText}>Required</Text>
              </View>
            </View>
            {["Coca-Cola", "Coca-Cola Zero", "Fanta", "Sprite"].map((drink) => (
              <RadioButton
                key={drink}
                label={drink}
                checked={selectedDrink === drink}
                onPress={() => setSelectedDrink(drink)}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <View style={styles.counterContainer}>
          <TouchableOpacity
            onPress={() => setQuantity(Math.max(1, quantity - 1))}
          >
            <Text style={styles.counterButton}>-</Text>
          </TouchableOpacity>
          <Text style={styles.counterText}>{quantity}</Text>
          <TouchableOpacity onPress={() => setQuantity(quantity + 1)}>
            <Text style={styles.counterButton}>+</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.addButton} onPress={handleAddToBasket}>
          <Text style={styles.addButtonText}>Add Basket {totalPrice} ₼</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
  },
  addressContainer: { flexDirection: "row", alignItems: "center" },
  addressText: { marginLeft: 5, marginRight: 5, fontWeight: "500" },
  headerIcons: { flexDirection: "row", alignItems: "center" },
  imagePlaceholder: {
    height: 200,
    backgroundColor: "#C4C4C4",
    justifyContent: "center",
    alignItems: "center",
  },
  noImageText: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 10,
  },
  content: { padding: 20 },
  title: { fontSize: 22, fontWeight: "bold" },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 5,
  },
  oldPrice: {
    textDecorationLine: "line-through",
    color: "gray",
    marginRight: 10,
  },
  newPrice: { fontWeight: "bold" },
  description: { color: "gray", marginBottom: 20 },
  section: { marginBottom: 20 },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  sectionTitle: { fontSize: 16, fontWeight: "bold", marginRight: 10 },
  requiredBadge: {
    backgroundColor: "#E0E0E0",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  requiredText: { color: "gray", fontSize: 12 },
  radioContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  radioCircle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "gray",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  selectedRb: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "black",
  },
  radioText: { flex: 1 },
  radioPrice: { color: "gray" },
  bottomBar: {
    flexDirection: "row",
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
    alignItems: "center",
  },
  counterContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 25,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginRight: 15,
  },
  counterButton: { fontSize: 20, paddingHorizontal: 10 },
  counterText: { fontSize: 16, paddingHorizontal: 10 },
  addButton: {
    flex: 1,
    backgroundColor: "#AFAFAF",
    borderRadius: 25,
    paddingVertical: 15,
    alignItems: "center",
  },
  addButtonText: { color: "white", fontSize: 16, fontWeight: "bold" },
});
