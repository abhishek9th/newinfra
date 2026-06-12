import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

const GOLD_GRADIENT =
  'linear-gradient(180deg, #B8860B 0%, #D4AF37 38%, #E6C878 62%, #D4AF37 88%, #B8860B 100%)';

export default function ScrollProgressLine() {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    mass: 0.4,
    restDelta: 0.001,
  });

  const progress = reducedMotion ? scrollYProgress : smoothProgress;
  const glowOpacity = useTransform(progress, [0, 0.15, 1], [0.35, 0.55, 0.7]);

  return (
    <div
      className="pointer-events-none fixed left-0 top-0 z-[60] h-[100svh] w-[2px]"
      aria-hidden="true"
    >
      {/* Subtle track */}
      <div className="absolute inset-0 bg-white/[0.04]" />

      {/* Gold progress fill */}
      <motion.div
        className="scroll-progress-line absolute left-0 top-0 h-full w-full origin-top"
        style={{
          scaleY: progress,
          background: GOLD_GRADIENT,
          opacity: glowOpacity,
        }}
      />

      {/* Soft outer glow */}
      <motion.div
        className="absolute left-0 top-0 h-full w-[2px] origin-top"
        style={{
          scaleY: progress,
          background: GOLD_GRADIENT,
          filter: 'blur(6px)',
          opacity: useTransform(progress, [0, 1], [0.15, 0.35]),
        }}
      />
    </div>
  );
}
