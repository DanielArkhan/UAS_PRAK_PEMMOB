import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import colors from '../../styles/colors';

import EmptyState from '../../components/EmptyState';

import { useOrder } from '../../context/OrderContext';

export default function OrderHistoryScreen() {
  const { orders, updateOrderStatus } = useOrder();

  const getStatusStyle = (status) => {
    if (status === 'Paid') {
      return {
        backgroundColor: '#E3F2FD',
        color: '#1976D2',
      };
    }

    if (status === 'Delivered') {
      return {
        backgroundColor: '#E8F5E9',
        color: '#2E7D32',
      };
    }

    return {
      backgroundColor: '#FFF3E0',
      color: '#EF6C00',
    };
  };

  if (orders.length === 0) {
    return (
      <View style={styles.screen}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Riwayat Pesanan</Text>
        </View>

        <EmptyState
          icon="receipt-outline"
          title="Belum ada pesanan"
          subtitle="Pesanan kamu akan muncul setelah checkout"
        />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Riwayat Pesanan</Text>
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingBottom: 30,
        }}
      >
        {orders.map((order) => (
          <View key={order.id} style={styles.orderCard}>
            <View style={styles.topRow}>
              <View>
                <Text style={styles.orderId}>Order #{order.id}</Text>

                <Text style={styles.date}>{order.date}</Text>
              </View>

              <View
                style={[
                  styles.statusBadge,

                  {
                    backgroundColor: getStatusStyle(order.status)
                      .backgroundColor,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.statusText,

                    {
                      color: getStatusStyle(order.status).color,
                    },
                  ]}
                >
                  {order.status}
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <Text style={styles.productTitle}>Produk:</Text>

            {order.items.map((item) => (
              <View key={item.id} style={styles.productRow}>
                <Text style={styles.productName}>{item.name}</Text>

                <Text style={styles.quantity}>x{item.quantity}</Text>
              </View>
            ))}

            <View style={styles.divider} />

            <View style={styles.bottomRow}>
              <Text style={styles.totalLabel}>Total</Text>

              <Text style={styles.totalValue}>${order.total.toFixed(2)}</Text>
            </View>

            {order.status === 'Pending' && (
              <TouchableOpacity
                style={styles.payButton}
                onPress={() => updateOrderStatus(order.id, 'Paid')}
              >
                <Ionicons name="card-outline" size={18} color="#fff" />

                <Text style={styles.payText}>Bayar Sekarang</Text>
              </TouchableOpacity>
            )}

            {order.status === 'Paid' && (
              <TouchableOpacity
                style={styles.deliverButton}
                onPress={() => updateOrderStatus(order.id, 'Delivered')}
              >
                <Ionicons
                  name="checkmark-circle-outline"
                  size={18}
                  color={colors.primary}
                />

                <Text style={styles.deliverText}>Tandai Diterima</Text>
              </TouchableOpacity>
            )}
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
    paddingBottom: 10,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.black,
    textAlign: 'center',
  },

  orderCard: {
    marginHorizontal: 20,
    marginTop: 15,
    backgroundColor: colors.cardBg,
    borderRadius: 16,
    padding: 16,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  orderId: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.black,
  },

  date: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 4,
  },

  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },

  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 14,
  },

  productTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.black,
    marginBottom: 8,
  },

  productRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },

  productName: {
    fontSize: 13,
    color: colors.black,
    flex: 1,
  },

  quantity: {
    fontSize: 13,
    color: colors.gray,
  },

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  totalLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.black,
  },

  totalValue: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.primary,
  },

  payButton: {
    marginTop: 15,
    height: 45,
    borderRadius: 25,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  payText: {
    color: '#fff',
    fontWeight: '700',
    marginLeft: 8,
  },

  deliverButton: {
    marginTop: 15,
    height: 45,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: colors.primary,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  deliverText: {
    color: colors.primary,
    fontWeight: '700',
    marginLeft: 8,
  },
});
