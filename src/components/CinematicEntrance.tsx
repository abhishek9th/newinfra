import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import GoldSweep from './GoldSweep';
import LuxuryButton from './LuxuryButton';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ENTRANCE_EXIT_DURATION, ENTRANCE_EXIT_START_MS } from '../lib/luxuryMotion';
import { LUXURY_EASE } from '../lib/motion';
import {
  CTA_EXPLORE_PROPERTIES,
  CTA_SCHEDULE_CONSULTATION,
  HERO_HEADLINE,
} from '../content/brandContent';

export { ENTRANCE_EXIT_START_MS } from '../lib/luxuryMotion';

const EASE = LUXURY_EASE;

const HERO_POSTER = '/images/hero-1.png';
const HERO_VIDEO = '/videos/hero-1.mp4';

const [headlineLine1, headlineLine2] = HERO_HEADLINE.split('\n');

/** Choreographed wealth-platform entrance (seconds) */
const T = {
  logo: 0,
  stroke: 0.18,
  video: 0.55,
  scrimLift: 0.75,
  line1: 1.45,
  line2: 1.92,
  buttons: 2.55,
  goldSweep: 2.72,
  fadeOut: 2.85,
} as const;

interface CinematicEntranceProps {
  /** Fires when fade-out begins — hero content should start revealing */
  onExitStart: () => void;
  /** Fires after exit animation completes — safe to unmount */
  onComplete: () => void;
}

function LogoGoldFrame() {
  const side = { duration: 0.38, ease: EASE };
  const gap = 0.08;

  return (
    <div className="pointer-events-none absolute -inset-5 sm:-inset-6">
      <motion.span
        className="absolute left-0 top-0 h-px origin-left bg-gold-metallic"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ ...side, delay: T.stroke }}
        style={{ width: '100%' }}
      />
      <motion.span
        className="absolute right-0 top-0 w-px origin-top bg-gold-metallic"
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ ...side, delay: T.stroke + gap }}
        style={{ height: '100%' }}
      />
      <motion.span
        className="absolute bottom-0 right-0 h-px origin-right bg-gold-metallic"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ ...side, delay: T.stroke + gap * 2 }}
        style={{ width: '100%' }}
      />
      <motion.span
        className="absolute bottom-0 left-0 w-px origin-bottom bg-gold-metallic"
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ ...side, delay: T.stroke + gap * 3 }}
        style={{ height: '100%' }}
      />
      <motion.span
        className="absolute -left-px -top-px h-2 w-2 border-l border-t border-champagne/80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: T.stroke + gap * 4 }}
      />
      <motion.span
        className="absolute -right-px -top-px h-2 w-2 border-r border-t border-champagne/80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: T.stroke + gap * 4 }}
      />
      <motion.span
        className="absolute -bottom-px -right-px h-2 w-2 border-b border-r border-champagne/80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: T.stroke + gap * 4 }}
      />
      <motion.span
        className="absolute -bottom-px -left-px h-2 w-2 border-b border-l border-champagne/80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: T.stroke + gap * 4 }}
      />
    </div>
  );
}

export default function CinematicEntrance({ onExitStart, onComplete }: CinematicEntranceProps) {
  const reducedMotion = useReducedMotion();
  const [videoReady, setVideoReady] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      onExitStart();
      onComplete();
      return;
    }

    const exitTimer = window.setTimeout(() => {
      setIsExiting(true);
      onExitStart();
    }, ENTRANCE_EXIT_START_MS);

    return () => window.clearTimeout(exitTimer);
  }, [onComplete, onExitStart, reducedMotion]);

  if (reducedMotion) {
    return null;
  }

  return (
    <motion.div
      className="cinematic-entrance fixed inset-0 z-[200] flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-black"
      initial={{ opacity: 1 }}
      animate={{ opacity: isExiting ? 0 : 1 }}
      transition={{ duration: ENTRANCE_EXIT_DURATION, ease: EASE }}
      onAnimationComplete={() => {
        if (isExiting) onComplete();
      }}
      aria-hidden={isExiting}
      role="presentation"
    >
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: T.video, ease: EASE }}
      >
        <video
          className="absolute inset-0 h-full w-full object-cover"
          style={{ opacity: videoReady ? 1 : 0, transition: 'opacity 1s ease-out' }}
          src={HERO_VIDEO}
          poster={HERO_POSTER}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={() => setVideoReady(true)}
        />
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${HERO_POSTER})` }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/75" />
      </motion.div>

      <motion.div
        className="pointer-events-none absolute inset-0 z-[1] bg-black"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.4, delay: T.scrimLift, ease: EASE }}
      />

      <motion.div
        className="relative z-10 mb-10 sm:mb-12"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: isExiting ? 0 : 1, scale: isExiting ? 0.96 : 1 }}
        transition={{ duration: isExiting ? 0.7 : 0.55, delay: isExiting ? 0 : T.logo, ease: EASE }}
      >
        <LogoGoldFrame />
        <img
          src="/images/logo.png"
          alt="Smart Infra Realty"
          className="relative z-10 h-16 w-auto sm:h-[4.5rem] md:h-20"
        />
      </motion.div>

      <motion.div
        className="relative z-10 mx-auto max-w-5xl px-6 text-center"
        animate={{ opacity: isExiting ? 0 : 1, y: isExiting ? -12 : 0 }}
        transition={{ duration: 0.65, ease: EASE }}
      >
        <motion.h1
          className="font-display text-[2rem] font-semibold leading-[1.12] text-ivory sm:text-4xl md:text-5xl lg:text-6xl"
          aria-label={HERO_HEADLINE.replace('\n', ' ')}
        >
          <span className="block overflow-hidden">
            <motion.span
              className="block"
              initial={{ y: '110%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, delay: T.line1, ease: EASE }}
            >
              {headlineLine1}
            </motion.span>
          </span>
          <span className="mt-2 block overflow-hidden sm:mt-3">
            <motion.span
              className="block"
              initial={{ y: '110%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, delay: T.line2, ease: EASE }}
            >
              {headlineLine2}
            </motion.span>
          </span>
        </motion.h1>

        <motion.div
          className="mt-10 flex flex-col items-stretch justify-center gap-4 sm:mt-12 sm:flex-row sm:items-center sm:gap-5"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: T.buttons, ease: EASE }}
        >
          <LuxuryButton
            href="#investment-opportunities"
            variant="outline"
            shimmer={false}
            className="w-full sm:min-w-[200px] sm:w-auto"
          >
            {CTA_EXPLORE_PROPERTIES}
          </LuxuryButton>
          <LuxuryButton
            href="#contact"
            variant="primary"
            glow
            className="w-full sm:min-w-[200px] sm:w-auto"
          >
            {CTA_SCHEDULE_CONSULTATION}
          </LuxuryButton>
        </motion.div>
      </motion.div>

      {!isExiting && <GoldSweep delay={T.goldSweep} />}
    </motion.div>
  );
}
