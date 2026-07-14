import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import colors from '../../styles/colors';
import ProductCard from '../../components/ProductCard';
import EmptyState from '../../components/EmptyState';
import { useWishlist } from '../../context/WishlistContext';

export default function WishlistScreen({ navigation }) {
  const { items } = useWishlist();

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Wishlist</Text>
      </View>

      {items.length === 0 ? (
        <EmptyState
          icon="heart-outline"
          title="Belum ada produk favorit"
          subtitle="Tekan ikon hati pada produk untuk menyimpannya di sini"
        />
      ) : (
        <ScrollView contentContainerStyle={styles.container}>
          <View style={styles.grid}>
            {items.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onPress={() => navigation.navigate('ProductDetail', { productId: product.id })}
              />
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: colors.black, textAlign: 'center' },
  container: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 20 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
});