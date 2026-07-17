import { createContext, useContext, useMemo, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const CartContext = createContext(null);

function buildLineId(item) {
  return `${item.id}-${item.size}-${JSON.stringify(item.customizations || {})}`;
}

export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage('chaigpt_cart', []);
  const [isDrawerOpen, setDrawerOpen] = useLocalStorage('chaigpt_cart_drawer', false);

  const addToCart = useCallback((product, size, quantity, customizations = [], specialInstructions = '') => {
    const price = product.prices[size];
    const lineId = buildLineId({ id: product.id, size, customizations });
    setItems((prev) => {
      const existingIndex = prev.findIndex((i) => i.lineId === lineId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
          subtotal: (updated[existingIndex].quantity + quantity) * price,
        };
        return updated;
      }
      return [
        ...prev,
        {
          lineId,
          id: product.id,
          name: product.name,
          image: product.image,
          size,
          quantity,
          price,
          subtotal: price * quantity,
          customizations,
          specialInstructions,
        },
      ];
    });
    setDrawerOpen(true);
  }, [setItems, setDrawerOpen]);

  const updateQuantity = useCallback((lineId, quantity) => {
    setItems((prev) => {
      if (quantity <= 0) return prev.filter((i) => i.lineId !== lineId);
      return prev.map((i) => (i.lineId === lineId ? { ...i, quantity, subtotal: i.price * quantity } : i));
    });
  }, [setItems]);

  const removeFromCart = useCallback((lineId) => {
    setItems((prev) => prev.filter((i) => i.lineId !== lineId));
  }, [setItems]);

  const clearCart = useCallback(() => setItems([]), [setItems]);

  const total = useMemo(() => items.reduce((sum, i) => sum + i.subtotal, 0), [items]);
  const itemCount = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);

  const value = {
    items,
    total,
    itemCount,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    isDrawerOpen,
    setDrawerOpen,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
