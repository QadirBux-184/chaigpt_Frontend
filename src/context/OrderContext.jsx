import { createContext, useContext, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateOrderId, generateReservationId, orderStatusFlow } from '../utils/helpers';

const OrderContext = createContext(null);

export function OrderProvider({ children }) {
  const [orders, setOrders] = useLocalStorage('chaigpt_orders', []);
  const [reservations, setReservations] = useLocalStorage('chaigpt_reservations', []);

  const placeOrder = useCallback((items, total, customer) => {
    const newOrder = {
      id: generateOrderId(),
      items,
      total,
      status: 'placed',
      tableNumber: Math.floor(Math.random() * 20) + 1,
      guestCount: customer.guests || 1,
      customerName: customer.name,
      phone: customer.phone,
      createdAt: new Date().toISOString(),
      notes: customer.notes || '',
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  }, [setOrders]);

  const advanceOrderStatus = useCallback((orderId) => {
    setOrders((prev) => prev.map((o) => {
      if (o.id !== orderId) return o;
      const idx = orderStatusFlow.indexOf(o.status);
      const next = orderStatusFlow[Math.min(idx + 1, orderStatusFlow.length - 1)];
      return { ...o, status: next };
    }));
  }, [setOrders]);

  const setOrderStatus = useCallback((orderId, status) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
  }, [setOrders]);

  const cancelOrder = useCallback((orderId) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: 'cancelled' } : o)));
  }, [setOrders]);

  const addReservation = useCallback((form) => {
    const newReservation = {
      id: generateReservationId(),
      ...form,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };
    setReservations((prev) => [newReservation, ...prev]);
    return newReservation;
  }, [setReservations]);

  const checkAvailability = useCallback((date, time) => {
    const sameSlot = reservations.filter((r) => r.date === date && r.time === time && r.status !== 'cancelled');
    // Mock rule: allow up to 5 reservations per slot
    return sameSlot.length < 5;
  }, [reservations]);

  const value = {
    orders,
    reservations,
    placeOrder,
    advanceOrderStatus,
    setOrderStatus,
    cancelOrder,
    addReservation,
    checkAvailability,
  };

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrders() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error('useOrders must be used within OrderProvider');
  return ctx;
}
