import { motion } from 'framer-motion';
import { MdAdd, MdRemove, MdDeleteOutline } from 'react-icons/md';
import { formatCurrency } from '../../utils/helpers';
import { useCart } from '../../context/CartContext';

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex gap-3 py-4 border-b border-black/5 dark:border-white/10"
    >
      <img
        src={item.image}
        alt={item.name}
        loading="lazy"
        className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className="font-semibold text-sm text-cafe-secondary dark:text-white truncate">{item.name}</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{item.size} size</p>
            {item.specialInstructions && (
              <p className="text-xs italic text-gray-400 mt-1">"{item.specialInstructions}"</p>
            )}
          </div>
          <button
            onClick={() => removeFromCart(item.lineId)}
            aria-label={`Remove ${item.name} from cart`}
            className="text-gray-400 hover:text-red-500 transition-colors"
          >
            <MdDeleteOutline size={18} />
          </button>
        </div>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2 bg-cafe-accent/50 dark:bg-white/10 rounded-lg px-2 py-1">
            <button
              onClick={() => updateQuantity(item.lineId, item.quantity - 1)}
              aria-label="Decrease quantity"
              className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-white dark:hover:bg-white/20"
            >
              <MdRemove size={14} />
            </button>
            <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.lineId, item.quantity + 1)}
              aria-label="Increase quantity"
              className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-white dark:hover:bg-white/20"
            >
              <MdAdd size={14} />
            </button>
          </div>
          <span className="font-bold text-sm text-cafe-primary dark:text-dark-primary">
            {formatCurrency(item.subtotal)}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
