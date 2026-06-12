import { LUXURY_MOTION_DURATION } from './luxuryMotion';

export const LUXURY_CARD_EASE = [0.22, 1, 0.36, 1] as const;

export const LUXURY_CARD_HOVER_DURATION = LUXURY_MOTION_DURATION.hover;

export const LUXURY_CARD_HOVER_TRANSITION = {
  duration: LUXURY_CARD_HOVER_DURATION,
  ease: LUXURY_CARD_EASE,
};

export const luxuryCardRest = {
  y: 0,
  scale: 1,
  boxShadow:
    '0 10px 40px rgba(0, 0, 0, 0.55), 0 2px 8px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(245, 245, 245, 0.06), inset 0 -1px 0 rgba(0, 0, 0, 0.2)',
  borderColor: 'rgba(255, 255, 255, 0.08)',
};

/** Acknowledges attention — restrained lift, no bounce */
export const luxuryCardHover = {
  y: -6,
  scale: 1.006,
  boxShadow:
    '0 24px 56px rgba(0, 0, 0, 0.68), 0 0 0 1px rgba(212, 175, 55, 0.34), 0 0 36px rgba(212, 175, 55, 0.09)',
  borderColor: 'rgba(212, 175, 55, 0.34)',
  backgroundColor: '#1a1a1a',
  transition: LUXURY_CARD_HOVER_TRANSITION,
};

export const luxuryCardHoverReduced = {
  borderColor: 'rgba(212, 175, 55, 0.28)',
  transition: { duration: 0.35 },
};

/** Developer partner cards — even more restrained */
export const developerCardHover = {
  scale: 1.018,
  y: -4,
  boxShadow:
    '0 20px 48px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(212, 175, 55, 0.32), 0 0 32px rgba(212, 175, 55, 0.08)',
  borderColor: 'rgba(212, 175, 55, 0.32)',
  backgroundColor: '#1a1a1a',
  transition: LUXURY_CARD_HOVER_TRANSITION,
};
