import { motion, type Variants } from 'framer-motion';
import { forwardRef, type ElementType, type ReactNode } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import {
  STAGGER_CARD_DELAY,
  STAGGER_CARD_DURATION,
  staggerCardContainerVariants,
  staggerCardItemVariants,
} from '../lib/luxuryMotion';
import { luxuryCardHover, luxuryCardHoverReduced } from '../lib/luxuryCardMotion';
import { cn } from '../lib/utils';

export { STAGGER_CARD_DELAY, STAGGER_CARD_DURATION };

export const staggerCardViewport = { once: true, amount: 0.12 } as const;

export const staggerCardItemReducedVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: 'easeOut' },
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
        className={cn('stagger-card-grid', className)}
        style={{ perspective: 1400 }}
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
  const reducedMotion = useReducedMotion();
  const Component = motion[as] as ElementType;

  return (
    <Component
      variants={reducedMotion ? staggerCardItemReducedVariants : staggerCardItemVariants}
      whileHover={reducedMotion ? luxuryCardHoverReduced : luxuryCardHover}
      className={cn('luxury-card luxury-card--motion luxury-card-base premium-card group', className)}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="luxury-card__content flex h-full w-full min-h-0 flex-1 flex-col">
        {children}
      </div>
    </Component>
  );
}
