import { motion, type Transition, type Variants } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { CHAPTER_VIEWPORT } from '../lib/luxuryMotion';
import {
  SECTION_HEADING_DIVIDER_CLASS,
  SECTION_HEADING_DIVIDER_REVEAL,
  chapterDividerTransition,
} from '../lib/sectionDivider';
import { SECTION_TITLE_TO_UNDERLINE } from '../lib/sectionSpacing';
import { cn } from '../lib/utils';

const passThroughVariants: Variants = {
  hidden: {},
  visible: {},
};

const dividerRevealVariants: Variants = {
  hidden: {
    scaleX: 0,
    opacity: 0.4,
  },
  visible: {
    scaleX: 1,
    opacity: 1,
  },
};

const dividerReducedVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.35, ease: 'easeOut' },
  },
};

interface SectionHeadingDividerProps {
  className?: string;
  align?: 'left' | 'center';
  animateWithParent?: boolean;
  delay?: number;
  revealTransition?: Transition;
}

export default function SectionHeadingDivider({
  className,
  align = 'center',
  animateWithParent = false,
  delay = 0,
  revealTransition = chapterDividerTransition,
}: SectionHeadingDividerProps) {
  const reducedMotion = useReducedMotion();

  const baseTransition = revealTransition ?? SECTION_HEADING_DIVIDER_REVEAL;
  const resolvedDelay =
    (typeof baseTransition === 'object' && 'delay' in baseTransition
      ? (baseTransition.delay as number) ?? 0
      : 0) + delay;

  const variants: Variants = reducedMotion
    ? dividerReducedVariants
    : {
        hidden: dividerRevealVariants.hidden,
        visible: {
          ...dividerRevealVariants.visible,
          transition: {
            ...baseTransition,
            delay: resolvedDelay,
          },
        },
      };

  const divider = (
    <motion.div
      variants={variants}
      className={cn(
        SECTION_HEADING_DIVIDER_CLASS,
        'chapter-divider',
        align === 'center' ? 'origin-center' : 'origin-left',
        className,
      )}
      aria-hidden="true"
    />
  );

  const wrapperClass = cn(SECTION_TITLE_TO_UNDERLINE, align === 'center' && 'mx-auto');

  if (animateWithParent) {
    return (
      <motion.div variants={passThroughVariants} className={wrapperClass}>
        {divider}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={CHAPTER_VIEWPORT}
      className={wrapperClass}
    >
      {divider}
    </motion.div>
  );
}
