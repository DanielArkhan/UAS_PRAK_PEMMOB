import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/home/HomeScreen';
import ProductDetailScreen from '../screens/home/ProductDetailScreen';
import CartScreen from '../screens/cart/CartScreen';
import OrderHistoryScreen from '../screens/profile/OrderHistoryScreen';

const Stack = createNativeStackNavigator();

export default function HomeStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
      }}
    >
      <Stack.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={{
          title: 'KampusMarket',
        }}
      />

      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{
          title: 'Detail Produk',
        }}
      />

      <Stack.Screen
        name="Cart"
        component={CartScreen}
        options={{
          title: 'My Cart',
        }}
      />

      <Stack.Screen
        name="OrderHistory"
        component={OrderHistoryScreen}
        options={{
          title: 'Order History',
        }}
      />
    </Stack.Navigator>
  );
}
