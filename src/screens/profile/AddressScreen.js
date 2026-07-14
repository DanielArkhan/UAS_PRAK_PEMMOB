import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import colors from '../../styles/colors';

const ADDRESSES = [
  {
    id: 1,
    title: 'Rumah',
    name: 'Pengguna',
    phone: '081234567890',
    address: 'Jl. Contoh No. 123, Kota Padang, Sumatera Barat',
    isDefault: true,
  },
  {
    id: 2,
    title: 'Kantor',
    name: 'Pengguna',
    phone: '081234567890',
    address: 'Jl. Kampus No. 45, Kota Padang, Sumatera Barat',
    isDefault: false,
  },
];

export default function AddressScreen() {
  return (
    <View style={styles.screen}>
      {/* HEADER */}

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Alamat Pengiriman</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 30,
        }}
      >
        {ADDRESSES.map((item) => (
          <View key={item.id} style={styles.addressCard}>
            <View style={styles.cardHeader}>
              <View style={styles.iconWrapper}>
                <Ionicons
                  name="location-outline"
                  size={22}
                  color={colors.primary}
                />
              </View>

              <View style={styles.titleWrapper}>
                <Text style={styles.addressTitle}>{item.title}</Text>

                {item.isDefault && (
                  <View style={styles.defaultBadge}>
                    <Text style={styles.defaultText}>Utama</Text>
                  </View>
                )}
              </View>
            </View>

            <View style={styles.divider} />

            <Text style={styles.name}>{item.name}</Text>

            <Text style={styles.phone}>{item.phone}</Text>

            <Text style={styles.address}>{item.address}</Text>
          </View>
        ))}

        {/* ADD ADDRESS BUTTON */}

        <TouchableOpacity style={styles.addButton}>
          <Ionicons name="add-circle-outline" size={22} color="#fff" />

          <Text style={styles.addButtonText}>Tambah Alamat</Text>
        </TouchableOpacity>
      </ScrollView>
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

    paddingBottom: 12,
  },

  headerTitle: {
    fontSize: 18,

    fontWeight: '700',

    color: colors.black,

    textAlign: 'center',
  },

  addressCard: {
    marginHorizontal: 20,

    marginTop: 15,

    backgroundColor: colors.cardBg,

    borderRadius: 16,

    padding: 16,
  },

  cardHeader: {
    flexDirection: 'row',

    alignItems: 'center',
  },

  iconWrapper: {
    width: 45,

    height: 45,

    borderRadius: 22,

    backgroundColor: '#FFF1E6',

    justifyContent: 'center',

    alignItems: 'center',
  },

  titleWrapper: {
    flexDirection: 'row',

    alignItems: 'center',

    marginLeft: 12,
  },

  addressTitle: {
    fontSize: 16,

    fontWeight: '700',

    color: colors.black,
  },

  defaultBadge: {
    marginLeft: 10,

    backgroundColor: colors.primary,

    paddingHorizontal: 10,

    paddingVertical: 4,

    borderRadius: 12,
  },

  defaultText: {
    color: '#fff',

    fontSize: 11,

    fontWeight: '700',
  },

  divider: {
    height: 1,

    backgroundColor: colors.border,

    marginVertical: 15,
  },

  name: {
    fontSize: 14,

    fontWeight: '700',

    color: colors.black,

    marginBottom: 5,
  },

  phone: {
    fontSize: 13,

    color: colors.gray,

    marginBottom: 8,
  },

  address: {
    fontSize: 13,

    color: colors.black,

    lineHeight: 20,
  },

  addButton: {
    marginHorizontal: 20,

    marginTop: 25,

    height: 50,

    borderRadius: 26,

    backgroundColor: colors.primary,

    flexDirection: 'row',

    justifyContent: 'center',

    alignItems: 'center',
  },

  addButtonText: {
    color: '#fff',

    fontSize: 14,

    fontWeight: '700',

    marginLeft: 8,
  },
});
