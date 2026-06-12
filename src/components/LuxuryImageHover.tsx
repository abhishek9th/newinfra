import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { LUXURY_EASE, luxuryImageHoverVariants, luxuryOverlayVariants } from '../lib/motion';
import { cn } from '../lib/utils';

interface LuxuryImageHoverProps {
  children: ReactNode;
  className?: string;
  imageClassName?: string;
  overlayClassName?: string;
}

export default function LuxuryImageHover({
  children,
  className,
  overlayClassName,
}: LuxuryImageHoverProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={cn('relative overflow-hidden', className)}>{children}</div>;
  }

  return (
    <motion.div
      className={cn('group/image relative overflow-hidden', className)}
      initial="rest"
      whileHover="hover"
      animate="rest"
    >
      <motion.div
        className="h-full w-full will-change-transform"
        variants={luxuryImageHoverVariants}
      >
        {children}
      </motion.div>
      {overlayClassName && (
        <motion.div
          aria-hidden
          className={cn('pointer-events-none absolute inset-0', overlayClassName)}
          variants={luxuryOverlayVariants}
          transition={{ duration: 0.9, ease: LUXURY_EASE }}
        />
      )}
    </motion.div>
  );
}
