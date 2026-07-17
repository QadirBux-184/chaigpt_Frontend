import { useState } from 'react';
import { motion } from 'framer-motion';
import { MdAccessTime, MdAdd } from 'react-icons/md';
import Card from './Card';
import StarRating from '../common/StarRating';
import Button from './Button';
import Modal from './Modal';
import { formatCurrency, classNames } from '../../utils/helpers';
import { useCart } from '../../context/CartContext';

const spicyColors = {
  none: '',
  mild: 'text-green-500',
  medium: 'text-amber-500',
  hot: 'text-red-500',
};

export default function MenuCard({ item }) {
  const { addToCart } = useCart();
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [size, setSize] = useState(item.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [selectedCustomizations, setSelectedCustomizations] = useState([]);
  const [instructions, setInstructions] = useState('');
  const [justAdded, setJustAdded] = useState(false);

  const toggleCustomization = (c) => {
    setSelectedCustomizations((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]
    );
  };

  const confirmAdd = () => {
    addToCart(item, size, quantity, selectedCustomizations, instructions);
    setCustomizeOpen(false);
    setJustAdded(true);
    setQuantity(1);
    setSelectedCustomizations([]);
    setInstructions('');
    setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <>
      <Card className="flex flex-col h-full">
        <div className="relative h-48 overflow-hidden group">
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {item.isPopular && (
            <span className="absolute top-3 left-3 bg-warm-gradient dark:bg-vibrant-gradient text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
              Popular
            </span>
          )}
          <span
            className={classNames(
              'absolute top-3 right-3 text-xs font-bold px-3 py-1 rounded-full shadow-md',
              item.isAvailable ? 'bg-green-500 text-white' : 'bg-gray-400 text-white'
            )}
          >
            {item.isAvailable ? 'Available' : 'Sold Out'}
          </span>
        </div>

        <div className="p-4 flex flex-col flex-1">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-heading font-bold text-cafe-secondary dark:text-white leading-tight">{item.name}</h3>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-3">{item.description}</p>

          <div className="flex items-center justify-between mb-3">
            <StarRating rating={item.rating} reviews={item.reviews} />
            <span className={classNames('flex items-center gap-1 text-xs font-medium', spicyColors[item.spicyLevel])}>
              {item.spicyLevel !== 'none' && '🌶️'} {item.spicyLevel !== 'none' && item.spicyLevel}
            </span>
          </div>

          <div className="flex items-center gap-1 text-xs text-gray-400 mb-4">
            <MdAccessTime /> {item.preparationTime} min
          </div>

          <div className="mt-auto flex items-center justify-between">
            <span className="font-bold text-cafe-primary dark:text-dark-primary">
              {formatCurrency(Math.min(...Object.values(item.prices)))}
              {item.sizes.length > 1 && <span className="text-xs text-gray-400 font-normal"> +</span>}
            </span>
            <Button
              size="sm"
              icon={MdAdd}
              disabled={!item.isAvailable}
              onClick={() => setCustomizeOpen(true)}
            >
              {justAdded ? 'Added!' : 'Add'}
            </Button>
          </div>
        </div>
      </Card>

      <Modal isOpen={customizeOpen} onClose={() => setCustomizeOpen(false)} title={item.name}>
        <div className="space-y-5">
          <div>
            <p className="font-medium text-sm mb-2 text-cafe-secondary dark:text-white">Choose Size</p>
            <div className="flex flex-wrap gap-2">
              {item.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={classNames(
                    'px-4 py-2 rounded-lg border text-sm font-medium capitalize transition-colors',
                    size === s
                      ? 'bg-cafe-primary dark:bg-dark-primary text-white border-transparent'
                      : 'border-black/10 dark:border-white/20 text-cafe-secondary dark:text-white hover:border-cafe-primary dark:hover:border-dark-primary'
                  )}
                >
                  {s} &middot; {formatCurrency(item.prices[s])}
                </button>
              ))}
            </div>
          </div>

          {item.customizations?.length > 0 && (
            <div>
              <p className="font-medium text-sm mb-2 text-cafe-secondary dark:text-white">Customizations</p>
              <div className="flex flex-wrap gap-2">
                {item.customizations.map((c) => (
                  <button
                    key={c}
                    onClick={() => toggleCustomization(c)}
                    className={classNames(
                      'px-3 py-1.5 rounded-full border text-xs font-medium transition-colors',
                      selectedCustomizations.includes(c)
                        ? 'bg-cafe-accent dark:bg-white/20 border-cafe-primary dark:border-dark-primary text-cafe-secondary dark:text-white'
                        : 'border-black/10 dark:border-white/20 text-gray-500 dark:text-gray-400'
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <p className="font-medium text-sm mb-2 text-cafe-secondary dark:text-white">Special Instructions</p>
            <textarea
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              rows={2}
              placeholder="e.g. Less oil please"
              className="w-full px-4 py-2.5 rounded-lg border border-black/10 dark:border-white/20 bg-transparent focus:border-cafe-primary dark:focus:border-dark-primary outline-none text-sm text-cafe-secondary dark:text-white"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 bg-cafe-accent/50 dark:bg-white/10 rounded-lg px-3 py-2">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="font-bold text-lg w-6">-</button>
              <span className="font-medium w-4 text-center">{quantity}</span>
              <button onClick={() => setQuantity((q) => q + 1)} className="font-bold text-lg w-6">+</button>
            </div>
            <Button onClick={confirmAdd}>
              Add &middot; {formatCurrency(item.prices[size] * quantity)}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
