import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
} from 'react';

const OrderContext = createContext(null);

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState([]);

  const createOrder = useCallback(({ items, subtotal, discount, total }) => {
    const newOrder = {
      id: Date.now().toString(),

      items,

      subtotal,

      discount,

      total,

      status: 'Pending',

      date: new Date().toLocaleDateString(),
    };

    setOrders((prev) => [newOrder, ...prev]);

    return newOrder;
  }, []);

  const updateOrderStatus = useCallback((orderId, status) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? {
              ...order,
              status,
            }
          : order
      )
    );
  }, []);

  const value = useMemo(
    () => ({
      orders,
      createOrder,
      updateOrderStatus,
    }),
    [orders, createOrder, updateOrderStatus]
  );

  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  );
}

export function useOrder() {
  const ctx = useContext(OrderContext);

  if (!ctx) {
    throw new Error('useOrder harus digunakan di dalam OrderProvider');
  }

  return ctx;
}
