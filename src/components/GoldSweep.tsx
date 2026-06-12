import { motion } from 'framer-motion';
import { goldSweepVariants, GOLD_SWEEP_GRADIENT } from '../lib/luxuryMotion';
import { cn } from '../lib/utils';

interface GoldSweepProps {
  className?: string;
  delay?: number;
  widthClass?: string;
}

/** Single-pass cinematic gold light — Rolex / Aman style */
export default function GoldSweep({
  className,
  delay = 0,
  widthClass = 'w-[34%]',
}: GoldSweepProps) {
  return (
    <motion.div
      className={cn(
        'pointer-events-none absolute inset-y-0 left-0 z-[6] will-change-transform',
        widthClass,
        className,
      )}
      initial="hidden"
      animate="visible"
      variants={goldSweepVariants}
      transition={{ delay }}
      aria-hidden="true"
    >
      <div
        className="section-gold-sweep h-full w-full"
        style={{ background: GOLD_SWEEP_GRADIENT }}
      />
      <div
        className="absolute inset-y-0 right-0 w-px"
        style={{
          background: 'linear-gradient(180deg, transparent, rgba(230, 200, 120, 0.14), transparent)',
          boxShadow: '0 0 12px rgba(212, 175, 55, 0.1)',
        }}
      />
    </motion.div>
  );
}
