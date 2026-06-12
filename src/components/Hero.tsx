import { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import GoldSweep from './GoldSweep';
import HeroHeadlineReveal from './HeroHeadlineReveal';
import LuxuryButton from './LuxuryButton';
import { useHeroParallax } from '../hooks/useHeroParallax';
import { HERO_REVEAL } from '../lib/luxuryMotion';
import {
  CTA_EXPLORE_PROPERTIES,
  CTA_SCHEDULE_CONSULTATION,
  HERO_BADGE,
  HERO_HEADLINE,
  HERO_SUBHEADLINE,
} from '../content/brandContent';

const HERO_MEDIA = [
  { video: '/videos/hero-1.mp4', poster: '/images/hero-1.png' },
  { video: '/videos/hero-2.mp4', poster: '/images/hero-2.png' },
  { video: '/videos/hero-3.mp4', poster: '/images/hero-3.png' },
];

const SLIDE_INTERVAL_MS = 12000;
const CROSSFADE_MS = 4200;

const BG_ZOOM_DURATION = 92;
const BG_ZOOM_SCALE = 1.014;
const FG_ZOOM_DURATION = 68;
const FG_ZOOM_SCALE = 1.02;

const headlineLines = HERO_HEADLINE.split('\n');

const HERO_CINEMATIC_EASE = [0.22, 1, 0.36, 1] as const;

interface HeroProps {
  /** False while cinematic entrance is playing */
  introComplete?: boolean;
}

interface HeroSlideLayerProps {
  media: (typeof HERO_MEDIA)[number];
  index: number;
  isActive: boolean;
  showVideo: boolean;
  videoReady: boolean;
  useImageFallback: boolean;
  zoomDuration: number;
  zoomScale: number;
  playVideo?: boolean;
  onVideoCanPlay: (index: number) => void;
  onVideoError: (index: number) => void;
}

function HeroSlideLayer({
  media,
  index,
  isActive,
  showVideo,
  videoReady,
  useImageFallback,
  zoomDuration,
  zoomScale,
  playVideo = true,
  onVideoCanPlay,
  onVideoError,
}: HeroSlideLayerProps) {
  const showPoster = !playVideo || useImageFallback || !videoReady;

  return (
    <motion.div
      className="absolute inset-0"
      animate={{ opacity: isActive ? 1 : 0 }}
      transition={{ duration: CROSSFADE_MS / 1000, ease: HERO_CINEMATIC_EASE }}
    >
      <motion.div
        className="absolute inset-0 will-change-transform"
        initial={{ scale: 1 }}
        animate={isActive ? { scale: zoomScale } : { scale: 1 }}
        transition={{
          duration: zoomDuration,
          repeat: isActive ? Infinity : 0,
          repeatType: 'reverse',
          ease: 'linear',
        }}
      >
        {playVideo && !useImageFallback && (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              opacity: showVideo && isActive ? 1 : 0,
              transition: 'opacity 1.6s ease-in-out',
            }}
            src={media.video}
            poster={media.poster}
            autoPlay={isActive}
            muted
            loop
            playsInline
            preload={isActive ? 'auto' : 'metadata'}
            onCanPlay={() => onVideoCanPlay(index)}
            onError={() => onVideoError(index)}
          />
        )}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${media.poster})`,
            opacity: showPoster ? 1 : 0,
            transition: 'opacity 1.6s ease-in-out',
          }}
          aria-hidden="true"
        />
      </motion.div>
    </motion.div>
  );
}

export default function Hero({ introComplete = true }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const backgroundParallaxRef = useRef<HTMLDivElement>(null);
  const foregroundParallaxRef = useRef<HTMLDivElement>(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [videoReady, setVideoReady] = useState<boolean[]>(() => HERO_MEDIA.map(() => false));
  const [useImageFallback, setUseImageFallback] = useState(false);
  const [sweepKey, setSweepKey] = useState(0);

  useHeroParallax(sectionRef, backgroundParallaxRef, foregroundParallaxRef, {
    enabled: introComplete,
  });

  const advanceSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % HERO_MEDIA.length);
  }, []);

  useEffect(() => {
    if (!introComplete) return;
    const interval = setInterval(advanceSlide, SLIDE_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [advanceSlide, introComplete]);

  useEffect(() => {
    if (introComplete) setSweepKey((k) => k + 1);
  }, [introComplete]);

  const handleVideoError = (index: number) => {
    setVideoReady((prev) => {
      const next = [...prev];
      next[index] = false;
      if (next.every((ready) => !ready)) setUseImageFallback(true);
      return next;
    });
  };

  const handleVideoCanPlay = (index: number) => {
    setVideoReady((prev) => {
      const next = [...prev];
      next[index] = true;
      return next;
    });
    setUseImageFallback(false);
  };

  const showVideo = !useImageFallback && videoReady[currentIndex];

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-brand-bg"
    >
      <motion.div
        className="hero-parallax-root absolute inset-0 z-0"
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: introComplete ? 1 : 0.25, scale: introComplete ? 1 : 1.04 }}
        transition={{ duration: introComplete ? 2.2 : 0, ease: HERO_CINEMATIC_EASE }}
      >
        <div
          ref={backgroundParallaxRef}
          className="hero-parallax-layer hero-parallax-layer--bg absolute inset-0"
        >
          {HERO_MEDIA.map((media, i) => (
            <HeroSlideLayer
              key={`bg-${media.video}`}
              media={media}
              index={i}
              isActive={i === currentIndex}
              showVideo={showVideo}
              videoReady={videoReady[i]}
              useImageFallback={useImageFallback}
              zoomDuration={BG_ZOOM_DURATION}
              zoomScale={BG_ZOOM_SCALE}
              onVideoCanPlay={handleVideoCanPlay}
              onVideoError={handleVideoError}
            />
          ))}
        </div>

        <div
          ref={foregroundParallaxRef}
          className="hero-parallax-layer hero-parallax-layer--fg absolute inset-0"
        >
          {HERO_MEDIA.map((media, i) => (
            <HeroSlideLayer
              key={`fg-${media.video}`}
              media={media}
              index={i}
              isActive={i === currentIndex}
              showVideo={showVideo}
              videoReady={videoReady[i]}
              useImageFallback={useImageFallback}
              zoomDuration={FG_ZOOM_DURATION}
              zoomScale={FG_ZOOM_SCALE}
              playVideo={false}
              onVideoCanPlay={handleVideoCanPlay}
              onVideoError={handleVideoError}
            />
          ))}
        </div>
      </motion.div>

      <div className="hero-ambient-light pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />
      <div className="hero-ambient-light hero-ambient-light--secondary pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />
      <div className="hero-cinematic-sheen pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />

      <div className="pointer-events-none absolute inset-0 z-[1] bg-black/58" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/72 via-black/42 to-black/75"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 40%, rgba(5, 5, 5, 0.55) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-black/50 via-transparent to-black/50"
        aria-hidden="true"
      />

      {introComplete && <GoldSweep key={sweepKey} delay={HERO_REVEAL.goldSweep} />}

      <motion.div
        className="relative z-10 mx-auto w-full max-w-5xl px-5 pt-28 pb-24 text-center sm:px-8 sm:pt-32 md:px-12 md:pt-36 lg:pt-40"
        initial={{ opacity: 0 }}
        animate={{ opacity: introComplete ? 1 : 0 }}
        transition={{ duration: 1.4, ease: HERO_CINEMATIC_EASE }}
      >
        <motion.div
          initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
          animate={
            introComplete
              ? { opacity: 1, y: 0, filter: 'blur(0px)' }
              : { opacity: 0, y: 10, filter: 'blur(4px)' }
          }
          transition={{
            duration: 1.15,
            delay: introComplete ? HERO_REVEAL.badge : 0,
            ease: HERO_CINEMATIC_EASE,
          }}
          className="mb-8 inline-flex max-w-full flex-wrap items-center justify-center gap-3 border border-gold/30 bg-black/55 px-4 py-2.5 text-center backdrop-blur-md sm:mb-10 sm:px-5"
        >
          <motion.span
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-metallic"
            animate={introComplete ? { opacity: [0.55, 1, 0.55] } : { opacity: 0.55 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <span className="font-body text-[10px] font-medium uppercase tracking-[0.22em] text-ivory/90 sm:text-[11px] sm:tracking-[0.25em]">
            {HERO_BADGE}
          </span>
        </motion.div>

        <HeroHeadlineReveal lines={headlineLines} introComplete={introComplete} />

        <motion.p
          initial={{ opacity: 0, y: 18, filter: 'blur(5px)' }}
          animate={
            introComplete
              ? { opacity: 1, y: 0, filter: 'blur(0px)' }
              : { opacity: 0, y: 18, filter: 'blur(5px)' }
          }
          transition={{
            duration: 1.25,
            delay: introComplete ? HERO_REVEAL.subhead : 0,
            ease: HERO_CINEMATIC_EASE,
          }}
          className="hero-subheadline-strip font-body mx-auto mb-10 block max-w-2xl bg-black/80 px-4 py-3.5 text-left text-sm leading-relaxed text-ivory/95 backdrop-blur-[2px] sm:mb-12 sm:inline-block sm:px-6 sm:py-4 sm:text-center sm:text-lg sm:leading-[1.75] md:max-w-3xl md:px-7 md:py-4 md:text-xl"
        >
          {HERO_SUBHEADLINE}
        </motion.p>

        <motion.div
          className="hero-cta-group flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center sm:gap-5"
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={
            introComplete
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 20, scale: 0.98 }
          }
          transition={{
            duration: 1.2,
            delay: introComplete ? HERO_REVEAL.cta : 0,
            ease: HERO_CINEMATIC_EASE,
          }}
        >
          <LuxuryButton
            href="#investment-opportunities"
            variant="outline"
            className="w-full sm:min-w-[220px] sm:w-auto"
          >
            {CTA_EXPLORE_PROPERTIES}
          </LuxuryButton>
          <LuxuryButton
            href="#contact"
            variant="primary"
            glow
            className="w-full sm:min-w-[220px] sm:w-auto"
          >
            {CTA_SCHEDULE_CONSULTATION}
          </LuxuryButton>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 gap-3 sm:bottom-12"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: introComplete ? 1 : 0, y: introComplete ? 0 : 8 }}
        transition={{
          duration: 1,
          delay: introComplete ? HERO_REVEAL.indicators : 0,
          ease: HERO_CINEMATIC_EASE,
        }}
      >
        {HERO_MEDIA.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === currentIndex ? 'true' : undefined}
            onClick={() => setCurrentIndex(i)}
            className="flex h-11 min-w-11 items-center justify-center px-2"
          >
            <motion.span
              className="block h-px origin-center"
              animate={{
                width: i === currentIndex ? 40 : 20,
                backgroundColor:
                  i === currentIndex ? 'rgba(212, 175, 55, 1)' : 'rgba(245, 245, 245, 0.25)',
              }}
              whileHover={{
                backgroundColor:
                  i === currentIndex ? 'rgba(212, 175, 55, 1)' : 'rgba(245, 245, 245, 0.5)',
              }}
              transition={{ duration: 0.75, ease: HERO_CINEMATIC_EASE }}
            />
          </button>
        ))}
      </motion.div>
    </section>
  );
}
