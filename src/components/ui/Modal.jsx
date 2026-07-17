import { AnimatePresence, motion } from 'framer-motion';
import { MdClose } from 'react-icons/md';

export default function Modal({ isOpen, onClose, title, children, maxWidth = 'max-w-lg' }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-[100]"
            onClick={onClose}
          />
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              role="dialog"
              aria-modal="true"
              aria-label={title}
              className={`pointer-events-auto w-full ${maxWidth} bg-white dark:bg-dark-secondary rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto`}
            >
              <div className="flex items-center justify-between p-5 border-b border-black/5 dark:border-white/10 sticky top-0 bg-white dark:bg-dark-secondary z-10">
                <h3 className="font-heading text-xl font-bold text-cafe-secondary dark:text-white">{title}</h3>
                <button
                  onClick={onClose}
                  aria-label="Close modal"
                  className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                  <MdClose className="text-xl text-cafe-secondary dark:text-white" />
                </button>
              </div>
              <div className="p-5">{children}</div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
