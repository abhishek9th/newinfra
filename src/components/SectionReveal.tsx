import { motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { cn } from '../lib/utils';

export const SECTION_REVEAL_DURATION = 1.1;

export const sectionRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 80,
    filter: 'blur(12px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: SECTION_REVEAL_DURATION,
      ease: 'easeOut',
    },
  },
};

export const sectionRevealReducedVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
}

export default function SectionReveal({ children, className }: SectionRevealProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={reducedMotion ? sectionRevealReducedVariants : sectionRevealVariants}
      className={cn('transform-gpu will-change-[transform,opacity,filter]', className)}
    >
      {children}
    </motion.div>
  );
}
