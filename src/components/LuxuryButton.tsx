import { motion } from 'framer-motion';
import { useState, type ReactNode } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { LUXURY_EASE } from '../lib/motion';
import { cn } from '../lib/utils';

const CTA_HOVER_DURATION = 0.75;

const ctaTransition = {
  duration: CTA_HOVER_DURATION,
  ease: LUXURY_EASE,
};

const primaryRest = {
  y: 0,
  boxShadow: '0 4px 20px rgba(212, 175, 55, 0.14), 0 1px 4px rgba(0, 0, 0, 0.2)',
};

const primaryHover = {
  y: -2,
  boxShadow:
    '0 12px 36px rgba(212, 175, 55, 0.28), 0 0 28px rgba(230, 200, 120, 0.14), 0 4px 12px rgba(0, 0, 0, 0.26)',
};

const outlineRest = {
  y: 0,
  boxShadow: '0 2px 12px rgba(0, 0, 0, 0.15)',
};

const outlineHover = {
  y: -2,
  boxShadow:
    '0 10px 28px rgba(212, 175, 55, 0.12), 0 0 20px rgba(212, 175, 55, 0.08), 0 4px 10px rgba(0, 0, 0, 0.2)',
};

interface LuxuryButtonProps {
  href: string;
  variant?: 'primary' | 'outline';
  glow?: boolean;
  shimmer?: boolean;
  className?: string;
  children: ReactNode;
}

export default function LuxuryButton({
  href,
  variant = 'primary',
  glow = false,
  shimmer = true,
  className,
  children,
}: LuxuryButtonProps) {
  const reducedMotion = useReducedMotion();
  const isPrimary = variant === 'primary';
  const [shimmerKey, setShimmerKey] = useState(0);

  const rest = isPrimary ? primaryRest : outlineRest;
  const hover = isPrimary ? primaryHover : outlineHover;

  const handleHoverStart = () => {
    if (shimmer && !reducedMotion) {
      setShimmerKey((key) => key + 1);
    }
  };

  return (
    <motion.a
      href={href}
      className={cn(
        isPrimary ? 'btn-hero-primary btn-luxury-cta' : 'btn-hero-outline btn-luxury-cta',
        glow && isPrimary && 'btn-cta-glow',
        className,
      )}
      initial={rest}
      animate={rest}
      whileHover={reducedMotion ? undefined : hover}
      whileTap={reducedMotion ? undefined : { y: 0, transition: { duration: 0.15 } }}
      transition={ctaTransition}
      onHoverStart={handleHoverStart}
    >
      {shimmer && !reducedMotion && (
        <motion.span
          key={shimmerKey}
          aria-hidden
          className={cn(
            'pointer-events-none absolute inset-y-0 z-[1] w-[42%] skew-x-[-18deg]',
            isPrimary
              ? 'bg-gradient-to-r from-transparent via-white/35 to-transparent'
              : 'bg-gradient-to-r from-transparent via-champagne/25 to-transparent',
          )}
          initial={{ x: '-140%' }}
          animate={{ x: '240%' }}
          transition={ctaTransition}
        />
      )}
      <span className="relative z-10">{children}</span>
    </motion.a>
  );
}
