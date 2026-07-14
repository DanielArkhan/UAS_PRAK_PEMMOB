import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../styles/colors';
import { useWishlist } from '../context/WishlistContext';

export default function ProductCard({ product, onPress, style }) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const liked = isInWishlist(product.id);

  return (
    <TouchableOpacity style={[styles.card, style]} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.imageWrapper}>
        <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />
        <TouchableOpacity style={styles.heartBtn} onPress={() => toggleWishlist(product)}>
          <Ionicons
            name={liked ? 'heart' : 'heart-outline'}
            size={16}
            color={liked ? colors.primary : colors.gray}
          />
        </TouchableOpacity>
      </View>
      <Text numberOfLines={1} style={styles.name}>
        {product.name}
      </Text>
      <View style={styles.bottomRow}>
        <Text style={styles.price}>${product.price}.00</Text>
        <View style={styles.dots}>
          {(product.colors || []).slice(0, 3).map((c, idx) => (
            <View key={idx} style={[styles.dot, { backgroundColor: c }]} />
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 10,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  imageWrapper: {
    backgroundColor: colors.cardBg,
    borderRadius: 12,
    height: 110,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  image: { width: '100%', height: '100%', borderRadius: 12 },
  heartBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 5,
  },
  name: { fontSize: 13, fontWeight: '600', color: colors.black, marginBottom: 4 },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontSize: 14, fontWeight: '700', color: colors.black },
  dots: { flexDirection: 'row' },
  dot: { width: 8, height: 8, borderRadius: 4, marginLeft: 3 },
});