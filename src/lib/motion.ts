export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export const LUXURY_VIEWPORT = { once: true, amount: 0.2 } as const;

export const LUXURY_SLOW_DURATION = 1.2;
export const LUXURY_CARD_HOVER_DURATION = 0.55;

export const fadeUpVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: LUXURY_SLOW_DURATION, delay, ease: LUXURY_EASE },
  }),
};

export const blurFadeUpVariants = {
  hidden: { opacity: 0, y: 48, filter: 'blur(10px)' },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1.3, delay, ease: LUXURY_EASE },
  }),
};

export const fadeUpSoftVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: LUXURY_EASE },
  },
};

export const slideInLeftVariants = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1, ease: LUXURY_EASE },
  },
};

export const luxuryImageHoverVariants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.04,
    transition: { duration: 1.65, ease: LUXURY_EASE },
  },
};

export const luxuryOverlayVariants = {
  rest: { opacity: 0.75 },
  hover: {
    opacity: 1,
    transition: { duration: 0.9, ease: LUXURY_EASE },
  },
};
