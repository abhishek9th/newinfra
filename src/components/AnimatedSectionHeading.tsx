import { motion } from 'framer-motion';
import { LUXURY_EASE, LUXURY_VIEWPORT } from '../lib/motion';
import { cn } from '../lib/utils';

export const HEADING_REVEAL_TRANSITION = {
  duration: 1,
  ease: 'easeOut' as const,
};

export const HEADING_DIVIDER_WIDTH = 100;

export const HEADING_UNDERLINE_TRANSITION = {
  duration: 1,
  ease: 'easeOut' as const,
  delay: HEADING_REVEAL_TRANSITION.duration,
};

const headingViewport = LUXURY_VIEWPORT;

interface AnimatedSectionHeadingProps {
  title: string;
  className?: string;
}

export function AnimatedSectionHeading({ title, className }: AnimatedSectionHeadingProps) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 40, letterSpacing: '8px' }}
      whileInView={{ opacity: 1, y: 0, letterSpacing: 'normal' }}
      viewport={headingViewport}
      transition={HEADING_REVEAL_TRANSITION}
      className={cn(
        'font-display text-3xl font-semibold leading-[1.15] text-balance text-ivory sm:text-4xl md:text-5xl',
        className,
      )}
    >
      {title}
    </motion.h2>
  );
}

interface AnimatedSectionUnderlineProps {
  className?: string;
  align?: 'left' | 'center';
}

export function AnimatedSectionLabel({ children, className }: { children: string; className?: string }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={headingViewport}
      transition={{ duration: 0.7, ease: LUXURY_EASE }}
      className={cn(
        'font-body mb-5 text-[11px] font-medium uppercase tracking-[0.25em] text-gold',
        className,
      )}
    >
      {children}
    </motion.p>
  );
}

export function AnimatedSectionDescription({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={headingViewport}
      transition={{ duration: 0.85, delay: 0.35, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.p>
  );
}

export function AnimatedSectionUnderline({
  className,
  align = 'center',
}: AnimatedSectionUnderlineProps) {
  return (
    <motion.div
      initial={{ width: 0 }}
      whileInView={{ width: HEADING_DIVIDER_WIDTH }}
      viewport={headingViewport}
      transition={HEADING_UNDERLINE_TRANSITION}
      className={cn(
        'mt-8 h-px bg-[#C8A45D]',
        align === 'center' && 'mx-auto',
        className,
      )}
    />
  );
}
