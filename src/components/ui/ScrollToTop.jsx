import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MdKeyboardArrowUp } from 'react-icons/md';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          whileHover={{ scale: 1.1 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-warm-gradient dark:bg-vibrant-gradient text-white shadow-xl flex items-center justify-center"
        >
          <MdKeyboardArrowUp size={26} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
