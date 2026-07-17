import { motion } from 'framer-motion';
import { MdLightMode, MdDarkMode } from 'react-icons/md';
import { useTheme } from '../../context/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      className="relative w-16 h-8 rounded-full flex items-center px-1 bg-cafe-accent dark:bg-white/10 border border-cafe-primary/30 dark:border-dark-primary/40 transition-colors duration-300"
    >
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="w-6 h-6 rounded-full bg-warm-gradient dark:bg-vibrant-gradient flex items-center justify-center text-white shadow-md"
        style={{ marginLeft: isDark ? '2rem' : '0' }}
      >
        {isDark ? <MdDarkMode size={14} /> : <MdLightMode size={14} />}
      </motion.div>
    </button>
  );
}
