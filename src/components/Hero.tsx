import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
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

const SLIDE_INTERVAL_MS = 9000;
const CROSSFADE_MS = 2500;
const HERO_ZOOM_DURATION = 30;
const HERO_ZOOM_SCALE = 1.08;

const [headlineLine1, headlineLine2] = HERO_HEADLINE.split('\n');

const HERO_STAGGER = 0.2;
const HERO_SEQUENCE_DURATION = 1.5;
const HERO_CINEMATIC_EASE = [0.22, 1, 0.36, 1] as const;

const heroContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: HERO_STAGGER,
      delayChildren: 0,
    },
  },
};

const heroBadgeVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.55,
      ease: HERO_CINEMATIC_EASE,
    },
  },
};

const heroSlideUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: HERO_CINEMATIC_EASE,
    },
  },
};

const heroCtaVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: HERO_SEQUENCE_DURATION - HERO_STAGGER * 3,
      ease: HERO_CINEMATIC_EASE,
    },
  },
};

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [videoReady, setVideoReady] = useState<boolean[]>(() => HERO_MEDIA.map(() => false));
  const [useImageFallback, setUseImageFallback] = useState(false);

  const advanceSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % HERO_MEDIA.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(advanceSlide, SLIDE_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [advanceSlide]);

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
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-navy"
    >
      <div className="absolute inset-0 z-0">
        {HERO_MEDIA.map((media, i) => {
          const isActive = i === currentIndex;

          return (
            <div
              key={media.video}
              className="absolute inset-0 transition-opacity ease-in-out"
              style={{
                opacity: isActive ? 1 : 0,
                transitionDuration: `${CROSSFADE_MS}ms`,
              }}
            >
              <motion.div
                className="absolute inset-0 will-change-transform"
                initial={{ scale: 1 }}
                animate={isActive ? { scale: HERO_ZOOM_SCALE } : { scale: 1 }}
                transition={{
                  duration: HERO_ZOOM_DURATION,
                  repeat: isActive ? Infinity : 0,
                  repeatType: 'reverse',
                  ease: 'linear',
                }}
              >
                {!useImageFallback && (
                  <video
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{
                      opacity: showVideo && isActive ? 1 : 0,
                      transition: 'opacity 1.2s ease-in-out',
                    }}
                    src={media.video}
                    poster={media.poster}
                    autoPlay={isActive}
                    muted
                    loop
                    playsInline
                    preload={isActive ? 'auto' : 'metadata'}
                    onCanPlay={() => handleVideoCanPlay(i)}
                    onError={() => handleVideoError(i)}
                  />
                )}
                <div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{
                    backgroundImage: `url(${media.poster})`,
                    opacity: useImageFallback || !videoReady[i] ? 1 : 0,
                    transition: 'opacity 1.2s ease-in-out',
                  }}
                  aria-hidden="true"
                />
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* Cinematic navy overlay */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[#0B1F3A]/52" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#0B1F3A]/65 via-[#0B1F3A]/38 to-[#0B1F3A]/68"
        aria-hidden="true"
      />

      {/* Subtle vignette */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 42%, rgba(11, 31, 58, 0.48) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#0B1F3A]/45 via-transparent to-[#0B1F3A]/45"
        aria-hidden="true"
      />

      <motion.div
        className="relative z-10 mx-auto w-full max-w-5xl px-5 pt-28 pb-24 text-center sm:px-8 sm:pt-32 md:px-12 md:pt-36 lg:pt-40"
        variants={heroContainerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          variants={heroBadgeVariants}
          className="mb-10 inline-flex items-center gap-3 border border-gold/25 bg-[#0B1F3A]/50 px-5 py-2.5 backdrop-blur-md sm:mb-12"
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
          <span className="font-body text-[10px] font-medium uppercase tracking-[0.22em] text-ivory/90 sm:text-[11px] sm:tracking-[0.25em]">
            {HERO_BADGE}
          </span>
        </motion.div>

        <motion.h1
          variants={heroSlideUpVariants}
          className="font-display mb-8 text-[2.5rem] font-semibold leading-[1.1] tracking-tight text-ivory sm:mb-10 sm:text-5xl md:text-6xl md:leading-[1.08] lg:text-7xl xl:text-[5.25rem]"
        >
          {headlineLine1}
          <br />
          {headlineLine2}
        </motion.h1>

        <motion.p
          variants={heroSlideUpVariants}
          className="font-body mx-auto mb-12 max-w-2xl text-base leading-relaxed text-platinum/85 sm:mb-14 sm:text-lg sm:leading-[1.75] md:max-w-3xl md:text-xl"
        >
          {HERO_SUBHEADLINE}
        </motion.p>

        <motion.div
          variants={heroCtaVariants}
          className="flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center sm:gap-5"
        >
          <a
            href="#featured-projects"
            className="btn-hero-outline w-full sm:min-w-[220px] sm:w-auto"
          >
            {CTA_EXPLORE_PROPERTIES}
          </a>
          <a href="#contact" className="btn-hero-primary w-full sm:min-w-[220px] sm:w-auto">
            {CTA_SCHEDULE_CONSULTATION}
          </a>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 gap-3 sm:bottom-12">
        {HERO_MEDIA.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setCurrentIndex(i)}
            className={`h-px transition-all duration-700 ease-out ${
              i === currentIndex ? 'w-10 bg-gold' : 'w-5 bg-ivory/25 hover:bg-ivory/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
