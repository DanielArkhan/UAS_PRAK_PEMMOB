import React from 'react';

import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

import colors from '../styles/colors';

const CATEGORIES = ['All', 'Electronics', "Women's Fashion", 'Shoes'];

const SORTS = [
  {
    id: 'none',
    label: 'Default',
  },
  {
    id: 'price_low',
    label: 'Harga Termurah',
  },
  {
    id: 'price_high',
    label: 'Harga Termahal',
  },
  {
    id: 'rating',
    label: 'Rating Tertinggi',
  },
];

export default function FilterModal({
  visible,

  onClose,

  selectedCategory,

  onSelectCategory,

  sortBy,

  onSelectSort,
}) {
  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Filter Produk</Text>

          {/* CATEGORY */}

          <Text style={styles.subtitle}>Kategori</Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{
              marginBottom: 25,
            }}
          >
            {CATEGORIES.map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.chip,

                  selectedCategory === item && styles.chipSelected,
                ]}
                onPress={() => onSelectCategory(item)}
              >
                <Text
                  style={[
                    styles.chipText,

                    selectedCategory === item && styles.chipTextSelected,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* SORT */}

          <Text style={styles.subtitle}>Urutkan</Text>

          {SORTS.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.sortItem,

                sortBy === item.id && styles.sortItemSelected,
              ]}
              onPress={() => onSelectSort(item.id)}
            >
              <Text
                style={[
                  styles.sortText,

                  sortBy === item.id && styles.sortTextSelected,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}

          {/* BUTTON */}

          <TouchableOpacity style={styles.button} onPress={onClose}>
            <Text style={styles.buttonText}>Terapkan</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,

    backgroundColor: 'rgba(0,0,0,0.35)',

    justifyContent: 'flex-end',
  },

  container: {
    backgroundColor: '#fff',

    borderTopLeftRadius: 25,

    borderTopRightRadius: 25,

    padding: 22,

    minHeight: 430,
  },

  title: {
    fontSize: 22,

    fontWeight: '700',

    marginBottom: 25,

    color: colors.black,
  },

  subtitle: {
    fontWeight: '700',

    marginBottom: 10,

    color: colors.black,

    fontSize: 16,
  },

  chip: {
    paddingHorizontal: 18,

    paddingVertical: 10,

    borderRadius: 25,

    backgroundColor: '#F1F1F1',

    marginRight: 10,
  },

  chipSelected: {
    backgroundColor: colors.primary,
  },

  chipText: {
    color: '#666',

    fontWeight: '600',
  },

  chipTextSelected: {
    color: '#fff',
  },

  sortItem: {
    padding: 15,

    borderRadius: 12,

    backgroundColor: '#F7F7F7',

    marginBottom: 10,
  },

  sortItemSelected: {
    backgroundColor: '#FFE8CC',

    borderWidth: 1,

    borderColor: colors.primary,
  },

  sortText: {
    color: '#555',

    fontSize: 15,
  },

  sortTextSelected: {
    color: colors.primary,

    fontWeight: '700',
  },

  button: {
    marginTop: 25,

    backgroundColor: colors.primary,

    borderRadius: 14,

    alignItems: 'center',

    paddingVertical: 14,
  },

  buttonText: {
    color: '#fff',

    fontWeight: '700',

    fontSize: 16,
  },
});
