import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ProfileScreen from '../screens/profile/ProfileScreen';
import OrderHistoryScreen from '../screens/profile/OrderHistoryScreen';
import AddressScreen from '../screens/profile/AddressScreen';
import PaymentScreen from '../screens/profile/PaymentScreen';
import NotificationScreen from '../screens/profile/NotificationScreen';
import HelpScreen from '../screens/profile/HelpScreen';

const Stack = createNativeStackNavigator();

export default function ProfileStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ProfileScreen"
        component={ProfileScreen}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="OrderHistory"
        component={OrderHistoryScreen}
        options={{
          title: 'Riwayat Pesanan',
        }}
      />

      <Stack.Screen
        name="Address"
        component={AddressScreen}
        options={{
          title: 'Alamat Pengiriman',
        }}
      />

      <Stack.Screen
        name="Payment"
        component={PaymentScreen}
        options={{
          title: 'Metode Pembayaran',
        }}
      />

      <Stack.Screen
        name="Notification"
        component={NotificationScreen}
        options={{
          title: 'Notifikasi',
        }}
      />

      <Stack.Screen
        name="Help"
        component={HelpScreen}
        options={{
          title: 'Bantuan',
        }}
      />
    </Stack.Navigator>
  );
}
