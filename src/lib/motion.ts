export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export const LUXURY_VIEWPORT = { once: true, amount: 0.2 } as const;

export const fadeUpVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay, ease: LUXURY_EASE },
  }),
};

export const fadeUpSoftVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: LUXURY_EASE },
  },
};

export const slideInLeftVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: LUXURY_EASE },
  },
};
