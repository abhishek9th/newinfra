import { motion, type Variants } from 'framer-motion';
import type { ImgHTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib/utils';

export const LUXURY_IMAGE_REVEAL_DURATION = 1.35;

export const luxuryImageRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 1.15,
    filter: 'blur(10px)',
  },
  visible: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: LUXURY_IMAGE_REVEAL_DURATION,
      ease: 'easeOut',
    },
  },
};

export const luxuryImageRevealViewport = { once: true, amount: 0.2 } as const;

interface LuxuryImageRevealProps {
  children: ReactNode;
  className?: string;
  triggerOnMount?: boolean;
}

export function LuxuryImageReveal({
  children,
  className,
  triggerOnMount = false,
}: LuxuryImageRevealProps) {
  return (
    <motion.div
      className={cn('transform-gpu will-change-[transform,opacity,filter]', className)}
      variants={luxuryImageRevealVariants}
      initial="hidden"
      {...(triggerOnMount
        ? { animate: 'visible' as const }
        : { whileInView: 'visible' as const, viewport: luxuryImageRevealViewport })}
    >
      {children}
    </motion.div>
  );
}

interface LuxuryImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  wrapperClassName?: string;
  triggerOnMount?: boolean;
}

export function LuxuryImage({
  className,
  wrapperClassName,
  triggerOnMount,
  ...props
}: LuxuryImageProps) {
  return (
    <LuxuryImageReveal className={wrapperClassName} triggerOnMount={triggerOnMount}>
      <img className={className} {...props} />
    </LuxuryImageReveal>
  );
}
