import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { BRAND } from '../../utils/constants';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  enter: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};

export default function PageWrapper({ title, description, children }) {
  useEffect(() => {
    document.title = title ? `${title} | ${BRAND.name}` : BRAND.name;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && description) {
      metaDesc.setAttribute('content', description);
    }
  }, [title, description]);

  return (
    <motion.main
      className="min-h-screen"
      initial="initial"
      animate="enter"
      exit="exit"
      variants={pageVariants}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.main>
  );
}
