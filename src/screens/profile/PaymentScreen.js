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

const PAYMENT_METHODS = [
  {
    id: 1,
    type: 'E-Wallet',
    name: 'DANA',
    number: '0812****7890',
    icon: 'wallet-outline',
    isDefault: true,
  },
  {
    id: 2,
    type: 'Bank Transfer',
    name: 'Bank BCA',
    number: '**** **** 1234',
    icon: 'card-outline',
    isDefault: false,
  },
  {
    id: 3,
    type: 'Cash On Delivery',
    name: 'Bayar di Tempat',
    number: 'COD',
    icon: 'cash-outline',
    isDefault: false,
  },
];

export default function PaymentScreen() {
  return (
    <View style={styles.screen}>
      {/* HEADER */}

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Metode Pembayaran</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 30,
        }}
      >
        {PAYMENT_METHODS.map((item) => (
          <View key={item.id} style={styles.paymentCard}>
            <View style={styles.cardHeader}>
              <View style={styles.iconWrapper}>
                <Ionicons name={item.icon} size={23} color={colors.primary} />
              </View>

              <View style={styles.paymentInfo}>
                <View style={styles.titleRow}>
                  <Text style={styles.paymentName}>{item.name}</Text>

                  {item.isDefault && (
                    <View style={styles.defaultBadge}>
                      <Text style={styles.defaultText}>Utama</Text>
                    </View>
                  )}
                </View>

                <Text style={styles.paymentType}>{item.type}</Text>

                <Text style={styles.paymentNumber}>{item.number}</Text>
              </View>
            </View>
          </View>
        ))}

        {/* ADD PAYMENT */}

        <TouchableOpacity style={styles.addButton}>
          <Ionicons name="add-circle-outline" size={22} color="#fff" />

          <Text style={styles.addButtonText}>Tambah Metode Pembayaran</Text>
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

  paymentCard: {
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
    width: 48,

    height: 48,

    borderRadius: 24,

    backgroundColor: '#FFF1E6',

    justifyContent: 'center',

    alignItems: 'center',
  },

  paymentInfo: {
    marginLeft: 14,

    flex: 1,
  },

  titleRow: {
    flexDirection: 'row',

    alignItems: 'center',
  },

  paymentName: {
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
    fontSize: 11,

    fontWeight: '700',

    color: '#fff',
  },

  paymentType: {
    fontSize: 13,

    color: colors.gray,

    marginTop: 5,
  },

  paymentNumber: {
    fontSize: 13,

    color: colors.black,

    marginTop: 4,

    fontWeight: '600',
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
