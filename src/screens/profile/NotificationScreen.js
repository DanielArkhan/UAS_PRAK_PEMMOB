import React from 'react';

import { View, Text, StyleSheet, ScrollView } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import colors from '../../styles/colors';

const NOTIFICATIONS = [
  {
    id: 1,
    icon: 'bag-check-outline',
    title: 'Pesanan Berhasil',
    message: 'Pesanan Wireless Headphone kamu sudah berhasil diproses.',
    time: '10 menit lalu',
    isNew: true,
  },
  {
    id: 2,
    icon: 'pricetag-outline',
    title: 'Promo Spesial',
    message: 'Dapatkan diskon hingga 50% untuk produk pilihan.',
    time: '2 jam lalu',
    isNew: true,
  },
  {
    id: 3,
    icon: 'car-outline',
    title: 'Pesanan Dikirim',
    message: 'Pesanan kamu sedang dalam perjalanan.',
    time: 'Kemarin',
    isNew: false,
  },
  {
    id: 4,
    icon: 'person-outline',
    title: 'Update Akun',
    message: 'Informasi akun berhasil diperbarui.',
    time: '3 hari lalu',
    isNew: false,
  },
];

export default function NotificationScreen() {
  return (
    <View style={styles.screen}>
      {/* HEADER */}

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifikasi</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 30,
        }}
      >
        {NOTIFICATIONS.map((item) => (
          <View key={item.id} style={styles.notificationCard}>
            <View style={styles.row}>
              <View style={styles.iconWrapper}>
                <Ionicons name={item.icon} size={22} color={colors.primary} />
              </View>

              <View style={styles.content}>
                <View style={styles.titleRow}>
                  <Text style={styles.title}>{item.title}</Text>

                  {item.isNew && (
                    <View style={styles.newBadge}>
                      <Text style={styles.newText}>Baru</Text>
                    </View>
                  )}
                </View>

                <Text style={styles.message}>{item.message}</Text>

                <Text style={styles.time}>{item.time}</Text>
              </View>
            </View>
          </View>
        ))}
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

  notificationCard: {
    marginHorizontal: 20,

    marginTop: 15,

    backgroundColor: colors.cardBg,

    borderRadius: 16,

    padding: 16,
  },

  row: {
    flexDirection: 'row',

    alignItems: 'flex-start',
  },

  iconWrapper: {
    width: 45,

    height: 45,

    borderRadius: 22,

    backgroundColor: '#FFF1E6',

    justifyContent: 'center',

    alignItems: 'center',
  },

  content: {
    flex: 1,

    marginLeft: 12,
  },

  titleRow: {
    flexDirection: 'row',

    alignItems: 'center',
  },

  title: {
    fontSize: 15,

    fontWeight: '700',

    color: colors.black,
  },

  newBadge: {
    marginLeft: 10,

    backgroundColor: colors.primary,

    paddingHorizontal: 8,

    paddingVertical: 3,

    borderRadius: 10,
  },

  newText: {
    fontSize: 10,

    color: '#fff',

    fontWeight: '700',
  },

  message: {
    fontSize: 13,

    color: colors.gray,

    marginTop: 6,

    lineHeight: 18,
  },

  time: {
    fontSize: 12,

    color: colors.gray,

    marginTop: 8,
  },
});
