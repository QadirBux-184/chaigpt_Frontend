import { motion } from 'framer-motion';
import { classNames } from '../../utils/helpers';

export default function Card({ children, className = '', hover = true, ...rest }) {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.03, boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' } : undefined}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className={classNames(
        'rounded-2xl bg-white dark:bg-dark-secondary/60 shadow-lg border border-black/5 dark:border-white/10 overflow-hidden',
        className
      )}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
