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

const HELP_ITEMS = [
  {
    id: 1,
    icon: 'help-circle-outline',
    title: 'Pertanyaan Umum (FAQ)',
    description: 'Temukan jawaban dari pertanyaan yang sering ditanyakan.',
  },
  {
    id: 2,
    icon: 'chatbubble-outline',
    title: 'Customer Service',
    description: 'Hubungi tim bantuan untuk menyelesaikan masalah.',
  },
  {
    id: 3,
    icon: 'mail-outline',
    title: 'Email Bantuan',
    description: 'Kirim pertanyaan melalui email support.',
  },
];

export default function HelpScreen() {
  return (
    <View style={styles.screen}>
      {/* HEADER */}

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Bantuan</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 30,
        }}
      >
        {HELP_ITEMS.map((item) => (
          <TouchableOpacity key={item.id} style={styles.helpCard}>
            <View style={styles.row}>
              <View style={styles.iconWrapper}>
                <Ionicons name={item.icon} size={22} color={colors.primary} />
              </View>

              <View style={styles.content}>
                <Text style={styles.title}>{item.title}</Text>

                <Text style={styles.description}>{item.description}</Text>
              </View>

              <Ionicons name="chevron-forward" size={18} color={colors.gray} />
            </View>
          </TouchableOpacity>
        ))}

        {/* LIVE CHAT */}

        <TouchableOpacity style={styles.chatButton}>
          <Ionicons name="chatbubbles-outline" size={22} color="#fff" />

          <Text style={styles.chatText}>Chat Dengan Customer Service</Text>
        </TouchableOpacity>

        {/* APP INFO */}

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>KampusMarket</Text>

          <Text style={styles.infoText}>Versi aplikasi 1.0.0</Text>

          <Text style={styles.infoText}>© 2026 KampusMarket</Text>
        </View>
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

  helpCard: {
    marginHorizontal: 20,

    marginTop: 15,

    backgroundColor: colors.cardBg,

    borderRadius: 16,

    padding: 16,
  },

  row: {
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

  content: {
    flex: 1,

    marginLeft: 12,

    marginRight: 10,
  },

  title: {
    fontSize: 15,

    fontWeight: '700',

    color: colors.black,
  },

  description: {
    fontSize: 13,

    color: colors.gray,

    marginTop: 5,

    lineHeight: 18,
  },

  chatButton: {
    marginHorizontal: 20,

    marginTop: 25,

    height: 50,

    borderRadius: 26,

    backgroundColor: colors.primary,

    flexDirection: 'row',

    justifyContent: 'center',

    alignItems: 'center',
  },

  chatText: {
    color: '#fff',

    fontSize: 14,

    fontWeight: '700',

    marginLeft: 8,
  },

  infoCard: {
    marginHorizontal: 20,

    marginTop: 25,

    backgroundColor: colors.cardBg,

    borderRadius: 16,

    padding: 16,

    alignItems: 'center',
  },

  infoTitle: {
    fontSize: 16,

    fontWeight: '700',

    color: colors.black,
  },

  infoText: {
    fontSize: 13,

    color: colors.gray,

    marginTop: 5,
  },
});
