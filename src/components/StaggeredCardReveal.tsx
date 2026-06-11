import { motion, type Variants } from 'framer-motion';
import { forwardRef, type ElementType, type ReactNode } from 'react';
import { luxuryCardHover } from '../lib/luxuryCardMotion';
import { cn } from '../lib/utils';

export const STAGGER_CARD_DELAY = 0.12;
export const STAGGER_CARD_DURATION = 0.8;

export const staggerCardViewport = { once: true, amount: 0.2 } as const;

export const staggerCardContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: STAGGER_CARD_DELAY,
    },
  },
};

export const staggerCardItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: STAGGER_CARD_DURATION,
      ease: 'easeOut',
    },
  },
};

interface StaggeredCardGridProps {
  children: ReactNode;
  className?: string;
}

export const StaggeredCardGrid = forwardRef<HTMLDivElement, StaggeredCardGridProps>(
  function StaggeredCardGrid({ children, className }, ref) {
    return (
      <motion.div
        ref={ref}
        initial="hidden"
        whileInView="visible"
        viewport={staggerCardViewport}
        variants={staggerCardContainerVariants}
        className={cn(className)}
      >
        {children}
      </motion.div>
    );
  },
);

interface StaggeredCardProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'article';
}

export function StaggeredCard({ children, className, as = 'div' }: StaggeredCardProps) {
  const Component = motion[as] as ElementType;

  return (
    <Component
      variants={staggerCardItemVariants}
      whileHover={luxuryCardHover}
      className={cn('luxury-card luxury-card--motion', className)}
    >
      {children}
    </Component>
  );
}
