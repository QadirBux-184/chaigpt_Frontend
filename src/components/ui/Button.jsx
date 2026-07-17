import { motion } from 'framer-motion';
import { classNames } from '../../utils/helpers';

const variants = {
  primary: 'bg-warm-gradient dark:bg-vibrant-gradient text-white shadow-lg hover:shadow-2xl',
  outline: 'border-2 border-cafe-primary dark:border-dark-primary text-cafe-primary dark:text-dark-primary hover:bg-cafe-primary/10 dark:hover:bg-dark-primary/10',
  ghost: 'text-cafe-secondary dark:text-white hover:bg-cafe-accent/50 dark:hover:bg-white/10',
  danger: 'bg-red-500 text-white hover:bg-red-600',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  icon: Icon,
  ...rest
}) {
  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classNames(
        'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-300 min-h-[44px]',
        variants[variant],
        sizes[size],
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
      {...rest}
    >
      {Icon && <Icon className="text-lg" />}
      {children}
    </motion.button>
  );
}
