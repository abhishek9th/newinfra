import { motion } from 'framer-motion';
import { MASK_REVEAL_DURATION } from './MaskRevealHeading';
import SectionHeadingDivider from './SectionHeadingDivider';
import {
  CHAPTER_VIEWPORT,
  chapterDescriptionTransition,
  chapterDividerTransition,
  chapterHeadingVariants,
} from '../lib/luxuryMotion';
import { LUXURY_EASE } from '../lib/motion';
import { SECTION_HEADING_DIVIDER_REVEAL } from '../lib/sectionDivider';
import { SECTION_HEADING_CLASS } from '../lib/sectionHeading';
import { SECTION_LABEL_TO_TITLE } from '../lib/sectionSpacing';
import { SECTION_EYEBROW_CLASS, SECTION_LEAD_CLASS } from '../lib/sectionTypography';
import { cn } from '../lib/utils';

export const HEADING_REVEAL_TRANSITION = {
  duration: MASK_REVEAL_DURATION,
  ease: LUXURY_EASE,
};

export const HEADING_DIVIDER_WIDTH = 120;

export const HEADING_UNDERLINE_TRANSITION = SECTION_HEADING_DIVIDER_REVEAL;

interface AnimatedSectionHeadingProps {
  title: string;
  id?: string;
  className?: string;
}

/** Chapter title — smooth, commanding, editorial pause */
export function AnimatedSectionHeading({ title, id, className }: AnimatedSectionHeadingProps) {
  return (
    <motion.h2
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={CHAPTER_VIEWPORT}
      variants={chapterHeadingVariants}
      className={cn(SECTION_HEADING_CLASS, 'chapter-heading', className)}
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
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={CHAPTER_VIEWPORT}
      transition={{ duration: 0.95, ease: LUXURY_EASE }}
      className={cn(SECTION_EYEBROW_CLASS, SECTION_LABEL_TO_TITLE, className)}
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-metallic" aria-hidden="true" />
      <span>{children}</span>
    </motion.p>
  );
}

/** Description emerges after ceremonial divider */
export function AnimatedSectionDescription({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 20, scale: 0.99 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={CHAPTER_VIEWPORT}
      transition={chapterDescriptionTransition}
      className={cn(SECTION_LEAD_CLASS, 'chapter-description', className)}
    >
      {children}
    </motion.p>
  );
}

/** Gold divider — intentional, ceremonial, after the heading */
export function AnimatedSectionUnderline({
  className,
  align = 'center',
}: AnimatedSectionUnderlineProps) {
  return (
    <SectionHeadingDivider
      align={align}
      className={className}
      revealTransition={chapterDividerTransition}
    />
  );
}
