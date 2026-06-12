import { motion, type Variants } from 'framer-motion';
import type { ElementType, ReactNode } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { LUXURY_EASE, LUXURY_VIEWPORT } from '../lib/motion';
import { cn } from '../lib/utils';

export const MASK_REVEAL_DURATION = 1.05;

const maskRevealVariants: Variants = {
  hidden: {
    y: '115%',
    opacity: 0,
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: MASK_REVEAL_DURATION,
      ease: LUXURY_EASE,
    },
  },
};

const maskRevealReducedVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

const maskPassThroughVariants: Variants = {
  hidden: {},
  visible: {},
};

interface MaskRevealHeadingProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  id?: string;
  delay?: number;
  /** When true, animation is driven by parent stagger (no whileInView) */
  animateWithParent?: boolean;
}

export default function MaskRevealHeading({
  children,
  className,
  containerClassName,
  as: Tag = 'h2',
  id,
  delay = 0,
  animateWithParent = false,
}: MaskRevealHeadingProps) {
  const reducedMotion = useReducedMotion();
  const Component = motion[Tag] as ElementType;

  const textVariants: Variants = reducedMotion
    ? maskRevealReducedVariants
    : {
        hidden: maskRevealVariants.hidden,
        visible: {
          y: 0,
          opacity: 1,
          transition: {
            duration: MASK_REVEAL_DURATION,
            ease: LUXURY_EASE,
            delay,
          },
        },
      };

  if (animateWithParent) {
    return (
      <motion.div
        className={cn('overflow-hidden', containerClassName)}
        variants={maskPassThroughVariants}
      >
        <Component id={id} variants={textVariants} className={cn('block will-change-transform', className)}>
          {children}
        </Component>
      </motion.div>
    );
  }

  return (
    <div className={cn('overflow-hidden', containerClassName)}>
      <Component
        initial="hidden"
        whileInView="visible"
        viewport={LUXURY_VIEWPORT}
        variants={textVariants}
        id={id}
        className={cn('block will-change-transform', className)}
      >
        {children}
      </Component>
    </div>
  );
}
