import React from 'react';

import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import colors from '../../styles/colors';

import { useAuth } from '../../context/AuthContext';

const MENU_ITEMS = [
  {
    icon: 'receipt-outline',
    label: 'Riwayat Pesanan',
    route: 'OrderHistory',
  },
  {
    icon: 'location-outline',
    label: 'Alamat Pengiriman',
    route: 'Address',
  },
  {
    icon: 'card-outline',
    label: 'Metode Pembayaran',
    route: 'Payment',
  },
  {
    icon: 'notifications-outline',
    label: 'Notifikasi',
    route: 'Notification',
  },
  {
    icon: 'help-circle-outline',
    label: 'Bantuan',
    route: 'Help',
  },
];

export default function ProfileScreen({ navigation }) {
  const { user, logout } = useAuth();

  return (
    <View style={styles.screen}>
      {/* HEADER */}

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      {/* PROFILE CARD */}

      <View style={styles.profileCard}>
        <Image
          source={{
            uri: `https://ui-avatars.com/api/?name=${encodeURIComponent(
              user?.name || 'User'
            )}&background=FF7A00&color=fff`,
          }}
          style={styles.avatar}
        />

        <View style={{ marginLeft: 14 }}>
          <Text style={styles.name}>{user?.name || 'Pengguna'}</Text>

          <Text style={styles.email}>{user?.email || '-'}</Text>
        </View>
      </View>

      {/* MENU */}

      <View style={styles.menu}>
        {MENU_ITEMS.map((item) => (
          <TouchableOpacity
            key={item.label}
            style={styles.menuItem}
            onPress={() => navigation.navigate(item.route)}
          >
            <View style={styles.menuLeft}>
              <Ionicons name={item.icon} size={20} color={colors.primary} />

              <Text style={styles.menuLabel}>{item.label}</Text>
            </View>

            <Ionicons name="chevron-forward" size={18} color={colors.gray} />
          </TouchableOpacity>
        ))}
      </View>

      {/* LOGOUT */}

      <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
        <Ionicons name="log-out-outline" size={18} color={colors.danger} />

        <Text style={styles.logoutText}>Keluar</Text>
      </TouchableOpacity>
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

  profileCard: {
    flexDirection: 'row',

    alignItems: 'center',

    marginHorizontal: 20,

    marginTop: 10,

    backgroundColor: colors.cardBg,

    borderRadius: 16,

    padding: 16,
  },

  avatar: {
    width: 56,

    height: 56,

    borderRadius: 28,
  },

  name: {
    fontSize: 16,

    fontWeight: '700',

    color: colors.black,
  },

  email: {
    fontSize: 13,

    color: colors.gray,

    marginTop: 2,
  },

  menu: {
    marginTop: 24,

    paddingHorizontal: 20,
  },

  menuItem: {
    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'space-between',

    paddingVertical: 14,

    borderBottomWidth: 1,

    borderBottomColor: colors.border,
  },

  menuLeft: {
    flexDirection: 'row',

    alignItems: 'center',
  },

  menuLabel: {
    fontSize: 14,

    color: colors.black,

    marginLeft: 12,
  },

  logoutBtn: {
    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'center',

    marginHorizontal: 20,

    marginTop: 30,

    borderWidth: 1.5,

    borderColor: colors.danger,

    borderRadius: 26,

    height: 50,
  },

  logoutText: {
    color: colors.danger,

    fontWeight: '700',

    marginLeft: 8,

    fontSize: 14,
  },
});
