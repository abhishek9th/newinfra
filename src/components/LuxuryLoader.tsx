import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { LUXURY_EASE } from '../lib/motion';

interface LuxuryLoaderProps {
  onComplete: () => void;
}

export default function LuxuryLoader({ onComplete }: LuxuryLoaderProps) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(onComplete, prefersReduced ? 0 : 1400);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-navy"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.85, ease: LUXURY_EASE }}
    >
      <div className="text-center">
        <motion.img
          src="/images/logo.png"
          alt=""
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: LUXURY_EASE }}
          className="mx-auto h-14 w-auto"
        />
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 80, opacity: 1 }}
          transition={{ duration: 1, delay: 0.35, ease: LUXURY_EASE }}
          className="mx-auto mt-10 h-px bg-[#C8A45D]"
        />
      </div>
    </motion.div>
  );
}
