import { motion } from 'framer-motion';
import { MdCheckCircle } from 'react-icons/md';
import { formatCurrency, formatDateTime } from '../../utils/helpers';

export default function OrderSummary({ order }) {
  if (!order) return null;
  return (
    <div className="text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.1 }}
        className="flex justify-center mb-4"
      >
        <MdCheckCircle className="text-green-500" size={64} />
      </motion.div>
      <h3 className="font-heading text-2xl font-bold text-cafe-secondary dark:text-white mb-1">Order Confirmed!</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Order #{order.id}</p>

      <div className="text-left bg-cafe-accent/40 dark:bg-white/5 rounded-xl p-4 space-y-2 mb-4">
        {order.items.map((item) => (
          <div key={item.lineId} className="flex justify-between text-sm">
            <span className="text-gray-700 dark:text-gray-200">{item.quantity}x {item.name} ({item.size})</span>
            <span className="font-medium text-cafe-secondary dark:text-white">{formatCurrency(item.subtotal)}</span>
          </div>
        ))}
        <div className="border-t border-black/10 dark:border-white/10 pt-2 flex justify-between font-bold">
          <span>Total</span>
          <span className="text-cafe-primary dark:text-dark-primary">{formatCurrency(order.total)}</span>
        </div>
      </div>

      <div className="text-sm text-gray-500 dark:text-gray-400 space-y-1">
        <p>Table #{order.tableNumber} &middot; {order.guestCount} guest(s)</p>
        <p>{formatDateTime(order.createdAt)}</p>
      </div>
    </div>
  );
}
