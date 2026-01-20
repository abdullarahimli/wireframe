import { Ionicons } from "@expo/vector-icons";
import { useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  PanResponder,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const BUTTON_HEIGHT = 60;
const BUTTON_WIDTH = Dimensions.get("window").width - 30;
const SWIPEABLE_DIMENSIONS = BUTTON_WIDTH - BUTTON_HEIGHT;

const SwipeButton = ({ onConfirm }) => {
  const [isConfirmed, setIsConfirmed] = useState(false);
  const pan = useRef(new Animated.ValueXY()).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        pan.setOffset({ x: pan.x._value, y: 0 });
      },
      onPanResponderMove: (_, gestureState) => {
        if (
          !isConfirmed &&
          gestureState.dx > 0 &&
          gestureState.dx <= SWIPEABLE_DIMENSIONS
        ) {
          pan.setValue({ x: gestureState.dx, y: 0 });
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx > SWIPEABLE_DIMENSIONS - 20) {
          Animated.spring(pan, {
            toValue: { x: SWIPEABLE_DIMENSIONS, y: 0 },
            useNativeDriver: false,
          }).start();
          setIsConfirmed(true);
          onConfirm();
        } else {
          Animated.spring(pan, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: false,
          }).start();
        }
      },
    }),
  ).current;

  return (
    <View
      style={[
        styles.swipeContainer,
        isConfirmed && styles.swipeContainerConfirmed,
      ]}
    >
      <View style={styles.textContainer}>
        <Text style={styles.swipeText}>
          {isConfirmed ? "Confirmed!" : "Place order"}
        </Text>
        {!isConfirmed && <Text style={styles.subText}>Slide to confirm</Text>}
      </View>
      <Animated.View
        style={{ transform: [{ translateX: pan.x }] }}
        {...panResponder.panHandlers}
      >
        <View style={styles.swipeIcon}>
          <Ionicons
            name={isConfirmed ? "checkmark" : "arrow-forward"}
            size={24}
            color={isConfirmed ? "green" : "gray"}
          />
        </View>
      </Animated.View>
    </View>
  );
};

export default function PaymentScreen({ route, navigation }) {
  // Əvvəlki səhifədən gələn datalar (Default qiymətlər qoydum ki, xəta verməsin)
  const {
    initialQuantity = 1,
    unitPrice = 8.5,
    selectedOption = "Original",
    selectedDrink = "Coca-Cola",
  } = route.params || {};

  const [quantity, setQuantity] = useState(initialQuantity);
  const [isChecked, setIsChecked] = useState(false);

  // Sabit xərclər
  const DISCOUNT = 2.2;
  const DELIVERY_FEE = 1.5;
  const DELIVERY_DISCOUNT = 1.5;

  // Dinamik Hesablamalar
  const subTotal = quantity * unitPrice;
  const total = subTotal + DELIVERY_FEE - DELIVERY_DISCOUNT - DISCOUNT;
  const finalTotal = Math.max(0, total); // Mənfi qiymət olmasın

  const handleOrderConfirm = () => {
    alert(`Sifariş qəbul olundu! Cəmi: ${finalTotal.toFixed(2)} ₼`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.orderItem}>
          <View style={styles.itemImagePlaceholder}>
            <Ionicons name="camera-outline" size={24} color="white" />
            <Text style={styles.itemNoImageText}>NO IMAGE</Text>
          </View>
          <View style={styles.itemDetails}>
            <Text style={styles.itemTitle}>Shefburger Menu</Text>
            <Text style={styles.itemSubtitle}>{selectedOption}</Text>
            <Text style={styles.itemSubtitle}>{selectedDrink}</Text>
            <View style={styles.priceContainer}>
              <Text style={styles.newPrice}>{unitPrice.toFixed(2)} ₼</Text>
            </View>
          </View>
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
        </View>

        <View style={styles.priceBreakdown}>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Discount</Text>
            <Text style={[styles.priceValue, styles.discountText]}>
              -{DISCOUNT.toFixed(2)} ₼
            </Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabelBold}>Subtotal</Text>
            <Text style={styles.priceValueBold}>{subTotal.toFixed(2)} ₼</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Delivery fee</Text>
            <Text style={styles.priceValue}>{DELIVERY_FEE.toFixed(2)} ₼</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Delivery discount</Text>
            <Text style={[styles.priceValue, styles.discountText]}>
              -{DELIVERY_DISCOUNT.toFixed(2)} ₼
            </Text>
          </View>
          <View style={[styles.priceRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{finalTotal.toFixed(2)} ₼</Text>
          </View>
        </View>

        <View style={styles.infoSection}>
          <View style={styles.infoRow}>
            <Ionicons
              name="time-outline"
              size={24}
              color="gray"
              style={styles.infoIcon}
            />
            <Text style={styles.infoText}>20 - 25 min</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons
              name="location-outline"
              size={24}
              color="gray"
              style={styles.infoIcon}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.infoText}>Fakhreddin Asadov</Text>
              <View style={styles.mapPlaceholder}>
                <Ionicons name="map" size={50} color="#D3D3D3" />
              </View>
            </View>
            <Ionicons name="chevron-forward" size={24} color="gray" />
          </View>
        </View>

        <View style={styles.paymentSection}>
          <View style={styles.paymentHeader}>
            <Text style={styles.paymentTitle}>Total</Text>
            <Text style={styles.paymentTitle}>{finalTotal.toFixed(2)} ₼</Text>
          </View>
          <View style={styles.paymentMethod}>
            <View style={styles.paymentIcon}>
              <Ionicons name="cash-outline" size={20} color="gray" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.paymentMethodTitle}>Cash</Text>
              <TouchableOpacity onPress={() => navigation.navigate("AddCard")}>
                <Text style={styles.changeText}>Change</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.paymentValue}>{finalTotal.toFixed(2)} ₼</Text>
          </View>
        </View>

        <View style={styles.termsContainer}>
          <TouchableOpacity
            style={styles.checkbox}
            onPress={() => setIsChecked(!isChecked)}
          >
            {isChecked && <Ionicons name="checkmark" size={18} color="black" />}
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={styles.termsText}>
              Cash order. I agree that the change can be left as a tip for the
              courier.
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <SwipeButton onConfirm={handleOrderConfirm} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F8F8" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    backgroundColor: "white",
  },
  headerTitle: { fontSize: 18, fontWeight: "bold" },
  scrollView: { flex: 1 },
  orderItem: {
    flexDirection: "row",
    padding: 15,
    backgroundColor: "white",
    marginBottom: 10,
  },
  itemImagePlaceholder: {
    width: 80,
    height: 80,
    backgroundColor: "#C4C4C4",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
    borderRadius: 8,
  },
  itemNoImageText: { color: "white", fontSize: 10, marginTop: 5 },
  itemDetails: { flex: 1, justifyContent: "center" },
  itemTitle: { fontWeight: "bold", fontSize: 16 },
  itemSubtitle: { color: "gray" },
  priceContainer: { flexDirection: "row", alignItems: "center", marginTop: 5 },
  oldPrice: {
    textDecorationLine: "line-through",
    color: "gray",
    marginRight: 10,
    fontSize: 12,
  },
  newPrice: { fontWeight: "bold", fontSize: 12 },
  counterContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 20,
    height: 30,
  },
  counterButton: { paddingHorizontal: 10, fontSize: 16 },
  counterText: { paddingHorizontal: 5 },
  priceBreakdown: { padding: 15, backgroundColor: "white", marginBottom: 10 },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  priceLabel: { color: "gray" },
  priceValue: { color: "black" },
  priceLabelBold: { fontWeight: "bold" },
  priceValueBold: { fontWeight: "bold" },
  discountText: { color: "red" },
  totalRow: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
  },
  totalLabel: { fontWeight: "bold", fontSize: 16 },
  totalValue: { fontWeight: "bold", fontSize: 16 },
  infoSection: { padding: 15, backgroundColor: "white", marginBottom: 10 },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  infoIcon: { marginRight: 15 },
  infoText: { fontSize: 16 },
  mapPlaceholder: {
    height: 100,
    backgroundColor: "#E0E0E0",
    marginTop: 10,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  paymentSection: { padding: 15, backgroundColor: "white" },
  paymentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  paymentTitle: { fontWeight: "bold", fontSize: 18 },
  paymentMethod: { flexDirection: "row", alignItems: "center" },
  paymentIcon: {
    width: 40,
    height: 40,
    backgroundColor: "#F0F0F0",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  paymentMethodTitle: { fontWeight: "bold" },
  changeText: { color: "green" },
  paymentValue: { fontWeight: "bold" },
  termsContainer: {
    flexDirection: "row",
    padding: 15,
    alignItems: "flex-start",
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 4,
    marginRight: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  termsText: { color: "gray", flexWrap: "wrap" },
  bottomBar: { padding: 15, backgroundColor: "white" },
  swipeContainer: {
    height: BUTTON_HEIGHT,
    backgroundColor: "#AFAFAF",
    borderRadius: BUTTON_HEIGHT / 2,
    padding: 5,
    justifyContent: "center",
    width: "100%",
    position: "relative",
  },
  swipeContainerConfirmed: { backgroundColor: "#4CD964" },
  textContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
    justifyContent: "center",
    zIndex: -1,
  },
  swipeText: { color: "white", fontSize: 16, fontWeight: "bold" },
  subText: { color: "white", fontSize: 12, opacity: 0.8 },
  swipeIcon: {
    width: BUTTON_HEIGHT - 10,
    height: BUTTON_HEIGHT - 10,
    backgroundColor: "white",
    borderRadius: (BUTTON_HEIGHT - 10) / 2,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
});
