import { motion } from 'framer-motion';
import { HERO_LINE_REVEAL_DURATION, HERO_REVEAL } from '../lib/luxuryMotion';
import { LUXURY_EASE } from '../lib/motion';
import { cn } from '../lib/utils';

interface HeroHeadlineRevealProps {
  lines: string[];
  introComplete: boolean;
  className?: string;
}

/** Cinematic line-by-line emergence — deliberate, commanding */
export default function HeroHeadlineReveal({
  lines,
  introComplete,
  className,
}: HeroHeadlineRevealProps) {
  return (
    <h1
      className={cn(
        'font-display mb-6 text-[2rem] font-semibold leading-[1.12] tracking-tight text-ivory sm:mb-8 sm:text-5xl md:text-6xl md:leading-[1.08] lg:text-7xl xl:text-[5.25rem]',
        className,
      )}
    >
      {lines.map((line, index) => (
        <span key={line} className={cn('block overflow-hidden', index > 0 && 'mt-1 sm:mt-0')}>
          <motion.span
            className="block will-change-transform"
            initial={{ y: '108%', opacity: 0 }}
            animate={
              introComplete ? { y: 0, opacity: 1 } : { y: '108%', opacity: 0 }
            }
            transition={{
              duration: HERO_LINE_REVEAL_DURATION,
              delay: introComplete
                ? index === 0
                  ? HERO_REVEAL.line1
                  : HERO_REVEAL.line2
                : 0,
              ease: LUXURY_EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
