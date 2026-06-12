import { motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import {
  GOLD_SWEEP_GRADIENT,
  sectionRevealContentVariants,
  sectionRevealSweepVariants,
} from '../lib/luxuryMotion';
import { cn } from '../lib/utils';

export { SECTION_REVEAL_DURATION } from '../lib/luxuryMotion';

const sectionViewport = { once: true, amount: 0.12 } as const;

const sectionContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0,
      delayChildren: 0,
    },
  },
};

const sectionRevealReducedVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: 'easeOut' },
  },
};

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
}

export default function SectionReveal({ children, className }: SectionRevealProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={sectionViewport}
        variants={sectionRevealReducedVariants}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={cn('relative overflow-hidden', className)}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      variants={sectionContainerVariants}
    >
      <motion.div
        variants={sectionRevealContentVariants}
        className="relative z-0 transform-gpu will-change-[transform,opacity,filter,clip-path]"
      >
        {children}
      </motion.div>

      <motion.div
        variants={sectionRevealSweepVariants}
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[36%] will-change-transform"
        aria-hidden="true"
      >
        <div
          className="section-gold-sweep h-full w-full"
          style={{ background: GOLD_SWEEP_GRADIENT }}
        />
        <div
          className="absolute inset-y-0 right-0 w-px"
          style={{
            background:
              'linear-gradient(180deg, transparent, rgba(230, 200, 120, 0.16), transparent)',
            boxShadow: '0 0 12px rgba(212, 175, 55, 0.1)',
          }}
        />
      </motion.div>
    </motion.div>
  );
}
