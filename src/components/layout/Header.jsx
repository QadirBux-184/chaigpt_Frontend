import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GiCoffeeCup } from 'react-icons/gi';
import { MdMenu, MdShoppingBag } from 'react-icons/md';
import Navigation from './Navigation';
import MobileMenu from './MobileMenu';
import ThemeToggle from '../ui/ThemeToggle';
import { useCart } from '../../context/CartContext';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount, setDrawerOpen } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-[80] transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 dark:bg-dark-secondary/90 backdrop-blur-md shadow-md py-2'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <GiCoffeeCup className="text-3xl text-cafe-primary dark:text-dark-primary group-hover:rotate-12 transition-transform" />
            <span className="font-heading text-xl sm:text-2xl font-bold text-cafe-secondary dark:text-white">
              ChaiGPT <span className="font-accent text-cafe-primary dark:text-dark-primary text-2xl sm:text-3xl">Café</span>
            </span>
          </Link>

          <Navigation className="hidden lg:flex items-center gap-8" />

          <div className="flex items-center gap-3 sm:gap-4">
            <ThemeToggle />
            <button
              onClick={() => setDrawerOpen(true)}
              aria-label={`Open cart, ${itemCount} items`}
              className="relative p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              <MdShoppingBag size={24} className="text-cafe-secondary dark:text-white" />
              {itemCount > 0 && (
                <span className="badge-pulse absolute -top-1 -right-1 bg-cafe-primary dark:bg-dark-accent text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10"
            >
              <MdMenu size={26} className="text-cafe-secondary dark:text-white" />
            </button>
          </div>
        </div>
      </motion.header>
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
