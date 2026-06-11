export const LUXURY_CARD_EASE = [0.22, 1, 0.36, 1] as const;

export const LUXURY_CARD_HOVER_TRANSITION = {
  duration: 0.45,
  ease: LUXURY_CARD_EASE,
};

export const luxuryCardHover = {
  y: -8,
  scale: 1.02,
  transition: LUXURY_CARD_HOVER_TRANSITION,
};
