import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  FlatList,
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import colors from '../../styles/colors';
import Loading from '../../components/Loading';
import ProductCard from '../../components/ProductCard';
import SearchBar from '../../components/SearchBar';
import FilterModal from '../../components/FilterModal';

import useProducts from '../../hooks/useProducts';
import { CATEGORIES } from '../../utils/constants';

export default function HomeScreen({ navigation }) {
  const { products, loading } = useProducts();

  // ==========================
  // SEARCH
  // ==========================

  const [search, setSearch] = useState('');

  // ==========================
  // FILTER
  // ==========================

  const [selectedCategory, setSelectedCategory] = useState('All');

  const [sortBy, setSortBy] = useState('none');

  const [showFilter, setShowFilter] = useState(false);

  // ==========================
  // SEARCH + FILTER
  // ==========================

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // ==========================
    // SEARCH
    // ==========================

    if (search.trim() !== '') {
      const keyword = search.toLowerCase();

      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(keyword) ||
          product.category.toLowerCase().includes(keyword) ||
          product.seller.toLowerCase().includes(keyword)
      );
    }

    // ==========================
    // FILTER CATEGORY
    // ==========================

    if (selectedCategory !== 'All') {
      result = result.filter(
        (product) => product.category === selectedCategory
      );
    }

    // ==========================
    // SORTING
    // ==========================

    if (sortBy === 'price_low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, search, selectedCategory, sortBy]);

  if (loading) {
    return <Loading message="Memuat produk..." />;
  }

  return (
    <>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={{
          paddingBottom: 30,
        }}
      >
        {/* SEARCH */}

        <SearchBar
          value={search}
          onChangeText={setSearch}
          onFilterPress={() => setShowFilter(true)}
        />

        {/* BANNER */}

        <View style={styles.banner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerTitle}>Super Sale{'\n'}Discount</Text>

            <Text style={styles.bannerSubtitle}>Up to 50%</Text>

            <TouchableOpacity style={styles.bannerBtn}>
              <Text style={styles.bannerBtnText}>Shop Now</Text>
            </TouchableOpacity>
          </View>

          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=300',
            }}
            style={styles.bannerImage}
          />
        </View>

        {/* CATEGORY */}

        <FlatList
          horizontal
          data={CATEGORIES}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 20,
            marginTop: 20,
          }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.categoryItem,
                selectedCategory === item.name && styles.categoryActive,
              ]}
              onPress={() => {
                setSelectedCategory(item.name);
              }}
            >
              <View
                style={[
                  styles.categoryIconWrapper,
                  selectedCategory === item.name && styles.categoryIconActive,
                ]}
              >
                <MaterialCommunityIcons
                  name={item.icon}
                  size={22}
                  color={
                    selectedCategory === item.name ? '#FFFFFF' : colors.primary
                  }
                />
              </View>

              <Text
                style={[
                  styles.categoryLabel,
                  selectedCategory === item.name && styles.categoryLabelActive,
                ]}
                numberOfLines={1}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          )}
        />

        {/* HEADER */}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Special For You</Text>

          <TouchableOpacity
            onPress={() => {
              setSearch('');
              setSelectedCategory('All');
            }}
          >
            <Text style={styles.seeAll}>Reset</Text>
          </TouchableOpacity>
        </View>

        {/* INFORMASI FILTER */}

        {selectedCategory !== 'All' && (
          <View style={styles.activeFilter}>
            <Text style={styles.activeFilterText}>
              Category : {selectedCategory}
            </Text>
          </View>
        )}

        {/* EMPTY */}

        {filteredProducts.length === 0 && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Produk tidak ditemukan</Text>
          </View>
        )}

        {/* PRODUCT GRID */}

        <View style={styles.grid}>
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onPress={() =>
                navigation.navigate('ProductDetail', {
                  productId: product.id,
                })
              }
            />
          ))}
        </View>
      </ScrollView>

      {/* FILTER MODAL */}

      <FilterModal
        visible={showFilter}
        selectedCategory={selectedCategory}
        sortBy={sortBy}
        onSelectCategory={(category) => {
          setSelectedCategory(category);
        }}
        onSelectSort={(sort) => {
          setSortBy(sort);
        }}
        onClose={() => setShowFilter(false)}
      />
    </>
  );
}

// ==========================
// STYLES
// ==========================

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  // ==========================
  // BANNER
  // ==========================

  banner: {
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },

  bannerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },

  bannerSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 15,
  },

  bannerBtn: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },

  bannerBtnText: {
    color: colors.primary,
    fontWeight: 'bold',
    fontSize: 14,
  },

  bannerImage: {
    width: 120,
    height: 120,
    borderRadius: 15,
    marginLeft: 10,
  },

  // ==========================
  // CATEGORY
  // ==========================

  categoryItem: {
    width: 90,
    height: 90,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
    borderRadius: 18,
  },

  categoryActive: {
    backgroundColor: colors.primary,
  },

  categoryIconWrapper: {
    width: 55,
    height: 55,
    borderRadius: 30,
    backgroundColor: '#F2F2F2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },

  categoryIconActive: {
    backgroundColor: 'rgba(255,255,255,0.25)',
  },

  categoryLabel: {
    fontSize: 12,
    textAlign: 'center',
    color: colors.text,
    fontWeight: '600',
  },

  categoryLabelActive: {
    color: '#FFFFFF',
  },

  // ==========================
  // SECTION HEADER
  // ==========================

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 25,
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },

  seeAll: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '600',
  },

  // ==========================
  // ACTIVE FILTER
  // ==========================

  activeFilter: {
    marginHorizontal: 20,
    marginBottom: 10,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    backgroundColor: '#F1F1F1',
  },

  activeFilterText: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '600',
  },

  // ==========================
  // EMPTY STATE
  // ==========================

  emptyContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },

  emptyText: {
    fontSize: 16,
    color: '#777777',
  },

  // ==========================
  // PRODUCT GRID
  // ==========================

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
});
