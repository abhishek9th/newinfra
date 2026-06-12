import { CHAPTER_DIVIDER_DELAY, LUXURY_MOTION_DURATION, chapterDividerTransition } from './luxuryMotion';
import { LUXURY_EASE } from './motion';

export const SECTION_HEADING_DIVIDER_DELAY = CHAPTER_DIVIDER_DELAY;

export const SECTION_HEADING_DIVIDER_CLASS =
  'section-heading-divider h-[2px] w-20 shrink-0 sm:w-[100px] lg:w-[120px]';

export const SECTION_HEADING_DIVIDER_REVEAL = {
  duration: LUXURY_MOTION_DURATION.divider,
  ease: LUXURY_EASE,
  delay: CHAPTER_DIVIDER_DELAY,
} as const;

export { chapterDividerTransition };
