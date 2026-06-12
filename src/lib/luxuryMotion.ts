import type { Transition, Variants } from 'framer-motion';
import { LUXURY_EASE, LUXURY_VIEWPORT } from './motion';

/** ── Global luxury timing — slow, deliberate, never snappy ── */
export const LUXURY_MOTION_DURATION = {
  cinematic: 1.45,
  chapter: 1.28,
  content: 1.35,
  card: 1.38,
  divider: 1.05,
  description: 1.15,
  hover: 0.72,
  entrance: 1.35,
} as const;

export const CHAPTER_VIEWPORT = { once: true, amount: 0.28 } as const;

/** Pause after chapter title before divider ceremony */
export const CHAPTER_DIVIDER_DELAY = 0.58;

/** Description follows divider — content waits longer */
export const CHAPTER_DESCRIPTION_DELAY = 0.92;

/** Cards begin after chapter header completes */
export const CHAPTER_CONTENT_DELAY = 1.05;

export const chapterDividerTransition: Transition = {
  duration: LUXURY_MOTION_DURATION.divider,
  ease: LUXURY_EASE,
  delay: CHAPTER_DIVIDER_DELAY,
};

export const chapterDescriptionTransition: Transition = {
  duration: LUXURY_MOTION_DURATION.description,
  ease: LUXURY_EASE,
  delay: CHAPTER_DESCRIPTION_DELAY,
};

/** Cinematic entrance */
export const ENTRANCE_EXIT_DURATION = 1.35;
export const ENTRANCE_EXIT_START_MS = 3000;

/** Hero — architecture first, copy last */
export const HERO_REVEAL = {
  architecture: 0,
  badge: 0.42,
  line1: 0.72,
  line2: 1.08,
  subhead: 1.38,
  cta: 1.78,
  indicators: 2.02,
  goldSweep: 0.55,
} as const;

export const HERO_LINE_REVEAL_DURATION = 1.38;

/** Section scroll unveil */
export const SECTION_REVEAL_DURATION = 1.35;

export const sectionRevealContentVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.992,
    filter: 'blur(5px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: SECTION_REVEAL_DURATION,
      ease: LUXURY_EASE,
    },
  },
};

export const sectionRevealSweepVariants: Variants = {
  hidden: { x: '-50%', opacity: 0 },
  visible: {
    x: '160%',
    opacity: [0, 0.32, 0.24, 0],
    transition: {
      duration: SECTION_REVEAL_DURATION + 0.15,
      ease: LUXURY_EASE,
      opacity: { duration: SECTION_REVEAL_DURATION + 0.15, times: [0, 0.2, 0.8, 1] },
    },
  },
};

/** Chapter title — commanding editorial pause */
export const chapterHeadingVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 32,
    scale: 1.028,
    filter: 'blur(8px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: LUXURY_MOTION_DURATION.chapter,
      ease: LUXURY_EASE,
    },
  },
};

/** Card grid — sequential luxury product introduction */
export const STAGGER_CARD_DELAY = 0.16;
export const STAGGER_CARD_DURATION = LUXURY_MOTION_DURATION.card;

export const staggerCardContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: STAGGER_CARD_DELAY,
      delayChildren: CHAPTER_CONTENT_DELAY,
    },
  },
};

export const staggerCardItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 52,
    scale: 0.94,
    filter: 'blur(7px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: STAGGER_CARD_DURATION,
      ease: LUXURY_EASE,
    },
  },
};

/** Gold light sweep — ceremonial, not flashy */
export const goldSweepVariants: Variants = {
  hidden: { x: '-55%', opacity: 0 },
  visible: {
    x: '210%',
    opacity: [0, 0.28, 0.2, 0],
    transition: {
      duration: 1.65,
      ease: LUXURY_EASE,
      opacity: { duration: 1.65, times: [0, 0.22, 0.76, 1] },
    },
  },
};

export const GOLD_SWEEP_GRADIENT =
  'linear-gradient(90deg, transparent 0%, rgba(184, 134, 11, 0.028) 18%, rgba(212, 175, 55, 0.07) 42%, rgba(230, 200, 120, 0.085) 50%, rgba(212, 175, 55, 0.07) 58%, rgba(184, 134, 11, 0.028) 82%, transparent 100%)';

/** Final CTA — culmination choreography */
export const CTA_CULMINATION_STAGGER = 0.22;
export const CTA_CULMINATION_DELAY = 0.18;

export const ctaCulminationContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: CTA_CULMINATION_STAGGER,
      delayChildren: CTA_CULMINATION_DELAY,
    },
  },
};

export const ctaCulminationItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.975,
    filter: 'blur(6px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 1.28,
      ease: LUXURY_EASE,
    },
  },
};

export const ctaWellVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.968,
    filter: 'blur(4px)',
  },
  visible: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 1.45,
      ease: LUXURY_EASE,
    },
  },
};

/** Developer partners — curated prestige */
export const DEVELOPER_MARQUEE_DURATION_S = 140;
export const DEVELOPER_HOVER_DURATION = 0.72;

export { LUXURY_VIEWPORT };
