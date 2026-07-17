import { AnimatePresence, motion } from 'framer-motion';
import { MdClose } from 'react-icons/md';
import { useLocation, useNavigate } from 'react-router-dom';
import { NAV_LINKS } from '../../data/constants';

export default function MobileMenu({ isOpen, onClose }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleClick = (link) => {
    if (link.hash) {
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => document.querySelector(link.hash)?.scrollIntoView({ behavior: 'smooth' }), 150);
      } else {
        document.querySelector(link.hash)?.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(link.to);
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] bg-cafe-bg dark:bg-dark-bg flex flex-col"
        >
          <div className="flex justify-end p-5">
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10"
            >
              <MdClose size={28} className="text-cafe-secondary dark:text-white" />
            </button>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center gap-8">
            {NAV_LINKS.map((link, idx) => (
              <motion.button
                key={link.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.07 }}
                onClick={() => handleClick(link)}
                className="font-heading text-3xl font-bold text-cafe-secondary dark:text-white hover:text-cafe-primary dark:hover:text-dark-primary transition-colors"
              >
                {link.label}
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
