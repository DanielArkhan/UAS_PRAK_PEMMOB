import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import colors from '../../styles/colors';

import CustomButton from '../../components/CustomButton';

import EmptyState from '../../components/EmptyState';

import { useCart } from '../../context/CartContext';

import { useOrder } from '../../context/OrderContext';

export default function CartScreen({ navigation }) {
  const { items, updateQuantity, removeFromCart, subtotal, clearCart } =
    useCart();

  const { createOrder } = useOrder();

  const [discountCode, setDiscountCode] = useState('');

  const [discount, setDiscount] = useState(0);

  const applyDiscount = () => {
    const code = discountCode.toUpperCase();

    if (code === 'SALE50') {
      setDiscount(0.5);

      Alert.alert('Diskon Berhasil', 'Diskon 50% berhasil diterapkan');
    } else if (code === 'SAVE10') {
      setDiscount(0.1);

      Alert.alert('Diskon Berhasil', 'Diskon 10% berhasil diterapkan');
    } else {
      setDiscount(0);

      Alert.alert('Kode Tidak Valid', 'Gunakan kode SALE50 atau SAVE10');
    }
  };

  const discountAmount = subtotal * discount;

  const total = subtotal - discountAmount;

  const handleCheckout = () => {
    if (items.length === 0) {
      Alert.alert('Keranjang Kosong', 'Tambahkan produk terlebih dahulu');

      return;
    }

    const order = createOrder({
      items,

      subtotal,

      discount: discountAmount,

      total,
    });

    clearCart();

    Alert.alert(
      'Checkout Berhasil',

      `Pesanan ${order.id} berhasil dibuat`,

      [
        {
          text: 'Lihat Pesanan',

          onPress: () => {
            navigation.navigate('OrderHistory');
          },
        },
      ]
    );
  };

  if (items.length === 0) {
    return (
      <View style={styles.screen}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Cart</Text>
        </View>

        <EmptyState
          icon="cart-outline"
          title="Keranjang kamu masih kosong"
          subtitle="Yuk mulai belanja produk favoritmu di KampusMarket"
        />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Cart</Text>
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingBottom: 20,
        }}
      >
        <View style={styles.container}>
          {items.map((item) => (
            <View key={item.id} style={styles.cartItem}>
              <Image
                source={{
                  uri: item.image,
                }}
                style={styles.itemImage}
              />

              <View
                style={{
                  flex: 1,
                  marginLeft: 12,
                }}
              >
                <Text style={styles.itemName}>{item.name}</Text>

                <Text style={styles.itemCategory}>{item.category}</Text>

                <Text style={styles.itemPrice}>${item.price}.00</Text>
              </View>

              <View style={styles.itemActions}>
                <TouchableOpacity onPress={() => removeFromCart(item.id)}>
                  <Ionicons
                    name="trash-outline"
                    size={16}
                    color={colors.primary}
                  />
                </TouchableOpacity>

                <View style={styles.qtyRow}>
                  <TouchableOpacity
                    onPress={() => updateQuantity(item.id, -1)}
                    style={styles.qtyBtn}
                  >
                    <Text style={styles.qtySign}>-</Text>
                  </TouchableOpacity>

                  <Text style={styles.qtyValue}>{item.quantity}</Text>

                  <TouchableOpacity
                    onPress={() => updateQuantity(item.id, 1)}
                    style={styles.qtyBtn}
                  >
                    <Text style={styles.qtySign}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.discountRow}>
          <TextInput
            style={styles.discountInput}
            placeholder="Enter Discount Code"
            placeholderTextColor={colors.gray}
            value={discountCode}
            onChangeText={setDiscountCode}
          />

          <TouchableOpacity onPress={applyDiscount}>
            <Text style={styles.applyText}>Apply</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Subtotal</Text>

          <Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Diskon</Text>

          <Text style={styles.summaryValue}>-${discountAmount.toFixed(2)}</Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabelBold}>Total</Text>

          <Text style={styles.summaryValueBold}>${total.toFixed(2)}</Text>
        </View>

        <CustomButton
          title="Checkout"
          style={{
            marginTop: 14,
          }}
          onPress={handleCheckout}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.white,
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.black,
    textAlign: 'center',
  },

  container: {
    paddingHorizontal: 20,
    marginTop: 10,
  },

  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBg,
    borderRadius: 16,
    padding: 12,
    marginBottom: 14,
  },

  itemImage: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: colors.white,
  },

  itemName: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.black,
  },

  itemCategory: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 2,
  },

  itemPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.black,
    marginTop: 4,
  },

  itemActions: {
    alignItems: 'flex-end',
  },

  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 20,
    marginTop: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },

  qtyBtn: {
    paddingHorizontal: 6,
  },

  qtySign: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.black,
  },

  qtyValue: {
    marginHorizontal: 8,
    fontSize: 13,
    fontWeight: '700',
    color: colors.black,
  },

  footer: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    padding: 20,
  },

  discountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.cardBg,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 48,
    marginBottom: 16,
  },

  discountInput: {
    flex: 1,
    fontSize: 13,
    color: colors.black,
  },

  applyText: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 13,
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },

  summaryLabel: {
    fontSize: 13,
    color: colors.gray,
  },

  summaryValue: {
    fontSize: 13,
    color: colors.black,
    fontWeight: '600',
  },

  summaryLabelBold: {
    fontSize: 15,
    color: colors.black,
    fontWeight: '700',
  },

  summaryValueBold: {
    fontSize: 15,
    color: colors.black,
    fontWeight: '800',
  },
});
