import React from 'react';

import { StatusBar } from 'expo-status-bar';

import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AuthProvider } from './src/context/AuthContext';

import { WishlistProvider } from './src/context/WishlistContext';

import { CartProvider } from './src/context/CartContext';

import { OrderProvider } from './src/context/OrderContext';

import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <WishlistProvider>
          <CartProvider>
            <OrderProvider>
              <StatusBar style="dark" />

              <AppNavigator />
            </OrderProvider>
          </CartProvider>
        </WishlistProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
