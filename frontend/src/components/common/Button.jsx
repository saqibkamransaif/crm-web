import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const variants = {
  primary:
    'bg-accent-500 hover:bg-accent-600 text-white shadow-lg hover:shadow-accent-500/25',
  secondary: 'bg-brand-600 hover:bg-brand-700 text-white',
  ghost:
    'border border-surface-600 hover:border-brand-500 text-gray-300 hover:text-white',
  outline:
    'border border-accent-500 text-accent-500 hover:bg-accent-500 hover:text-white',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
  xl: 'px-10 py-5 text-xl',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  to,
  onClick,
  children,
  className = '',
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-surface-900 cursor-pointer';
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  const motionProps = {
    whileHover: { scale: 1.04, y: -1 },
    whileTap: { scale: 0.97 },
    transition: { type: 'spring', stiffness: 400, damping: 17 },
  };

  if (to) {
    return (
      <motion.div {...motionProps}>
        <Link to={to} className={classes}>
          {children}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.div {...motionProps}>
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      </motion.div>
    );
  }

  return (
    <motion.button onClick={onClick} className={classes} {...motionProps}>
      {children}
    </motion.button>
  );
}
