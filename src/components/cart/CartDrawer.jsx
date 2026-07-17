import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MdClose, MdShoppingBag } from 'react-icons/md';
import { useCart } from '../../context/CartContext';
import { useOrders } from '../../context/OrderContext';
import CartItem from './CartItem';
import OrderSummary from './OrderSummary';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import { formatCurrency } from '../../utils/helpers';

export default function CartDrawer() {
  const { items, total, isDrawerOpen, setDrawerOpen, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '', guests: 1, notes: '' });
  const [errors, setErrors] = useState({});

  const handleCheckout = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.phone.trim()) newErrors.phone = 'Phone number is required';
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }
    const order = placeOrder(items, total, form);
    setConfirmedOrder(order);
    clearCart();
    setCheckoutOpen(false);
    setTimeout(() => {
      setConfirmedOrder(null);
      setDrawerOpen(false);
      setForm({ name: '', phone: '', guests: 1, notes: '' });
    }, 4000);
  };

  return (
    <>
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-black/60 z-[90]"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 32 }}
              className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white dark:bg-dark-secondary z-[95] shadow-2xl flex flex-col"
              role="dialog"
              aria-label="Shopping cart"
            >
              <div className="flex items-center justify-between p-5 border-b border-black/5 dark:border-white/10">
                <h3 className="font-heading text-xl font-bold flex items-center gap-2 text-cafe-secondary dark:text-white">
                  <MdShoppingBag className="text-cafe-primary dark:text-dark-primary" /> Your Cart
                </h3>
                <button
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close cart"
                  className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10"
                >
                  <MdClose className="text-xl text-cafe-secondary dark:text-white" />
                </button>
              </div>

              {confirmedOrder ? (
                <div className="flex-1 flex items-center justify-center p-6 overflow-y-auto">
                  <OrderSummary order={confirmedOrder} />
                </div>
              ) : (
                <>
                  <div className="flex-1 overflow-y-auto px-5">
                    {items.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-center py-16">
                        <MdShoppingBag size={56} className="text-gray-300 dark:text-gray-600 mb-3" />
                        <p className="text-gray-500 dark:text-gray-400">Your cart is empty</p>
                        <p className="text-sm text-gray-400 dark:text-gray-500">Add some delicious items from our menu!</p>
                      </div>
                    ) : (
                      <AnimatePresence>
                        {items.map((item) => <CartItem key={item.lineId} item={item} />)}
                      </AnimatePresence>
                    )}
                  </div>

                  {items.length > 0 && (
                    <div className="p-5 border-t border-black/5 dark:border-white/10 space-y-3">
                      <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
                        <span>Subtotal</span>
                        <span>{formatCurrency(total)}</span>
                      </div>
                      <div className="flex justify-between font-bold text-lg text-cafe-secondary dark:text-white">
                        <span>Total</span>
                        <span className="text-cafe-primary dark:text-dark-primary">{formatCurrency(total)}</span>
                      </div>
                      <Button className="w-full" onClick={() => setCheckoutOpen(true)}>
                        Proceed to Checkout
                      </Button>
                    </div>
                  )}
                </>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <Modal isOpen={checkoutOpen} onClose={() => setCheckoutOpen(false)} title="Complete Your Order">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-cafe-secondary dark:text-white">Name *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-lg border border-black/10 dark:border-white/20 bg-transparent focus:border-cafe-primary dark:focus:border-dark-primary outline-none text-cafe-secondary dark:text-white"
              placeholder="Your full name"
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-cafe-secondary dark:text-white">Phone *</label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-4 py-2.5 rounded-lg border border-black/10 dark:border-white/20 bg-transparent focus:border-cafe-primary dark:focus:border-dark-primary outline-none text-cafe-secondary dark:text-white"
              placeholder="0314-0339545"
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-cafe-secondary dark:text-white">Guests</label>
            <input
              type="number"
              min={1}
              value={form.guests}
              onChange={(e) => setForm({ ...form, guests: Number(e.target.value) })}
              className="w-full px-4 py-2.5 rounded-lg border border-black/10 dark:border-white/20 bg-transparent focus:border-cafe-primary dark:focus:border-dark-primary outline-none text-cafe-secondary dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-cafe-secondary dark:text-white">Notes</label>
            <textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              rows={2}
              className="w-full px-4 py-2.5 rounded-lg border border-black/10 dark:border-white/20 bg-transparent focus:border-cafe-primary dark:focus:border-dark-primary outline-none text-cafe-secondary dark:text-white"
              placeholder="Any special requests?"
            />
          </div>
          <div className="flex justify-between items-center pt-2">
            <span className="font-bold text-lg text-cafe-secondary dark:text-white">{formatCurrency(total)}</span>
            <Button onClick={handleCheckout}>Confirm Order</Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
