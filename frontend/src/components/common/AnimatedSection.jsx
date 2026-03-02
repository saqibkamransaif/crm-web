import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const animations = {
  fadeUp: {
    initial: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0 },
  },
  fadeIn: {
    initial: { opacity: 0 },
    visible: { opacity: 1 },
  },
  slideLeft: {
    initial: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0 },
  },
  slideRight: {
    initial: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0 },
  },
  scaleUp: {
    initial: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 },
  },
  blur: {
    initial: { opacity: 0, filter: 'blur(8px)' },
    visible: { opacity: 1, filter: 'blur(0px)' },
  },
};

export default function AnimatedSection({
  children,
  className = '',
  delay = 0,
  animation = 'fadeUp',
  duration = 0.6,
}) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const variant = animations[animation] || animations.fadeUp;

  return (
    <motion.div
      ref={ref}
      initial={variant.initial}
      animate={inView ? variant.visible : variant.initial}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
