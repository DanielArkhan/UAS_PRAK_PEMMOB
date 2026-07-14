import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Share,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import colors from '../../styles/colors';
import Loading from '../../components/Loading';
import CustomButton from '../../components/CustomButton';

import { fetchProductById } from '../../services/api';

import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';

const TABS = ['Description', 'Specifications', 'Reviews'];

export default function ProductDetailScreen({ route, navigation }) {
  const { productId } = route.params;

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('Description');

  const { isInWishlist, toggleWishlist } = useWishlist();

  const { addToCart } = useCart();

  useEffect(() => {
    let mounted = true;

    fetchProductById(productId).then((data) => {
      if (mounted) {
        setProduct(data);
        setLoading(false);
      }
    });

    return () => {
      mounted = false;
    };
  }, [productId]);

  const handleShare = async () => {
    try {
      await Share.share({
        message:
          `Cek produk ini di KampusMarket\n\n` +
          `${product.name}\n` +
          `Harga: $${product.price}.00\n` +
          `Rating: ⭐ ${product.rating}\n` +
          `Seller: ${product.seller}`,
      });
    } catch (error) {
      console.log('Share error:', error);
    }
  };

  if (loading || !product) {
    return <Loading message="Memuat detail produk..." />;
  }

  const liked = isInWishlist(product.id);

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={{
          paddingBottom: 120,
        }}
      >
        <View style={styles.imageWrapper}>
          <View style={styles.topBar}>
            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="chevron-back" size={20} color={colors.black} />
            </TouchableOpacity>

            <View style={styles.rightIcons}>
              <TouchableOpacity
                style={[styles.iconBtn, styles.shareBtn]}
                onPress={handleShare}
              >
                <Ionicons
                  name="share-social-outline"
                  size={18}
                  color={colors.black}
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.iconBtn}
                onPress={() => toggleWishlist(product)}
              >
                <Ionicons
                  name={liked ? 'heart' : 'heart-outline'}
                  size={18}
                  color={liked ? colors.primary : colors.black}
                />
              </TouchableOpacity>
            </View>
          </View>

          <Image
            source={{
              uri: product.image,
            }}
            style={styles.image}
            resizeMode="cover"
          />
        </View>

        <View style={styles.content}>
          <Text style={styles.name}>{product.name}</Text>

          <Text style={styles.price}>${product.price}.00</Text>

          <View style={styles.metaRow}>
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={14} color={colors.star} />

              <Text style={styles.ratingText}>
                {product.rating}({product.reviews} Reviews)
              </Text>
            </View>

            <Text style={styles.sellerText}>Seller: {product.seller}</Text>
          </View>

          <Text style={styles.label}>Color</Text>

          <View style={styles.colorRow}>
            {product.colors.map((color, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => setSelectedColor(index)}
                style={[
                  styles.colorSwatch,
                  {
                    backgroundColor: color,
                  },
                  selectedColor === index && styles.colorSwatchActive,
                ]}
              />
            ))}
          </View>

          <View style={styles.tabsRow}>
            {TABS.map((tab) => (
              <TouchableOpacity
                key={tab}
                style={styles.tabItem}
                onPress={() => setActiveTab(tab)}
              >
                <Text
                  style={[
                    styles.tabText,
                    activeTab === tab && styles.tabTextActive,
                  ]}
                >
                  {tab}
                </Text>

                {activeTab === tab && <View style={styles.tabUnderline} />}
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.description}>
            {activeTab === 'Description' && product.description}

            {activeTab === 'Specifications' &&
              'Berat: 250g • Bluetooth 5.0 • Baterai hingga 20 jam.'}

            {activeTab === 'Reviews' &&
              `Rating rata-rata ${product.rating} dari ${product.reviews} ulasan pembeli.`}
          </Text>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <View style={styles.quantityBox}>
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => setQuantity((q) => Math.max(1, q - 1))}
          >
            <Text style={styles.qtySign}>-</Text>
          </TouchableOpacity>

          <Text style={styles.qtyValue}>{quantity}</Text>

          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => setQuantity((q) => q + 1)}
          >
            <Text style={styles.qtySign}>+</Text>
          </TouchableOpacity>
        </View>

        <CustomButton
          title="Add to Cart"
          style={{
            flex: 1,
            marginLeft: 14,
          }}
          onPress={() => {
            addToCart(product, quantity);

            navigation.navigate('Cart');
          }}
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

  imageWrapper: {
    backgroundColor: '#FFF3E3',
    paddingBottom: 20,
  },

  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
  },

  rightIcons: {
    flexDirection: 'row',
  },

  shareBtn: {
    marginRight: 10,
  },

  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  image: {
    width: '100%',
    height: 260,
    marginTop: 10,
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  name: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.black,
  },

  price: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.black,
    marginTop: 4,
  },

  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  ratingText: {
    marginLeft: 6,
    color: colors.gray,
    fontSize: 13,
  },

  sellerText: {
    color: colors.gray,
    fontSize: 13,
  },

  label: {
    marginTop: 20,
    marginBottom: 10,
    fontWeight: '700',
    color: colors.black,
  },

  colorRow: {
    flexDirection: 'row',
  },

  colorSwatch: {
    width: 26,
    height: 26,
    borderRadius: 13,
    marginRight: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },

  colorSwatchActive: {
    borderColor: colors.primary,
  },

  tabsRow: {
    flexDirection: 'row',
    marginTop: 26,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  tabItem: {
    marginRight: 24,
    paddingBottom: 10,
  },

  tabText: {
    color: colors.gray,
    fontWeight: '600',
    fontSize: 13,
  },

  tabTextActive: {
    color: colors.black,
  },

  tabUnderline: {
    height: 2,
    backgroundColor: colors.primary,
    marginTop: 8,
  },

  description: {
    marginTop: 16,
    color: colors.gray,
    fontSize: 13,
    lineHeight: 20,
  },

  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },

  quantityBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.black,
    borderRadius: 26,
    height: 52,
    paddingHorizontal: 12,
  },

  qtyBtn: {
    paddingHorizontal: 8,
  },

  qtySign: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '700',
  },

  qtyValue: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '700',
    marginHorizontal: 10,
  },
});
