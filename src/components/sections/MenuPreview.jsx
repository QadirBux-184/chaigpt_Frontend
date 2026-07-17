import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from '../common/AnimatedSection';
import MenuCard from '../ui/MenuCard';
import Button from '../ui/Button';
import { menuItems, categories } from '../../data/menuData';
import { classNames } from '../../utils/helpers';

export default function MenuPreview() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    const list = activeCategory === 'All' ? menuItems : menuItems.filter((m) => m.category === activeCategory);
    return showAll ? list : list.slice(0, 8);
  }, [activeCategory, showAll]);

  const countFor = (cat) => (cat === 'All' ? menuItems.length : menuItems.filter((m) => m.category === cat).length);

  return (
    <section id="menu" className="py-20 bg-cafe-bg dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12">
          <p className="font-accent text-2xl text-cafe-primary dark:text-dark-primary mb-1">Our Menu</p>
          <h2 className="fluid-h2 font-heading font-extrabold text-cafe-secondary dark:text-white">Chats Taste Better With Food</h2>
        </AnimatedSection>

        <AnimatedSection className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10" delay={0.1}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setShowAll(false); }}
              className={classNames(
                'px-4 py-2 rounded-full text-sm font-medium border transition-all duration-300 min-h-[40px]',
                activeCategory === cat
                  ? 'bg-warm-gradient dark:bg-vibrant-gradient text-white border-transparent shadow-md'
                  : 'border-black/10 dark:border-white/20 text-cafe-secondary dark:text-white hover:border-cafe-primary dark:hover:border-dark-primary'
              )}
            >
              {cat} <span className="opacity-60">({countFor(cat)})</span>
            </button>
          ))}
        </AnimatedSection>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <MenuCard item={item} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {!showAll && (activeCategory === 'All' ? menuItems.length : menuItems.filter((m) => m.category === activeCategory).length) > 8 && (
          <div className="text-center mt-10">
            <Button variant="outline" onClick={() => setShowAll(true)}>View Full Menu</Button>
          </div>
        )}
      </div>
    </section>
  );
}
