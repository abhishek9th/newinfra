import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import GoldSweep from './GoldSweep';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { LUXURY_EASE, LUXURY_VIEWPORT } from '../lib/motion';
import { TAGLINE } from '../content/brandContent';

const BREAK_VIDEO = '/videos/hero-2.mp4';
const BREAK_POSTER = '/images/hero-2.png';

const ZOOM_DURATION = 48;
const ZOOM_SCALE = 1.06;

const [lineOne, lineTwo] = TAGLINE.split('. ').map((part, i, arr) =>
  i < arr.length - 1 ? `${part}.` : part,
);

export default function LuxuryVisualBreak() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  const [videoReady, setVideoReady] = useState(false);
  const [usePoster, setUsePoster] = useState(false);
  const [sweepKey, setSweepKey] = useState(0);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          setSweepKey((k) => k + 1);
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion || usePoster) return;

    if (isInView) {
      video.play().catch(() => setUsePoster(true));
    } else {
      video.pause();
    }
  }, [isInView, reducedMotion, usePoster]);

  const showVideo = !reducedMotion && !usePoster && videoReady;

  return (
    <section
      ref={sectionRef}
      id="brand-moment"
      className="luxury-visual-break relative min-h-[52vh] overflow-hidden sm:min-h-[58vh] md:min-h-[64vh] lg:min-h-[70vh]"
      aria-label={TAGLINE}
    >
      <div className="luxury-visual-break__frame pointer-events-none absolute inset-x-0 top-0 z-[4] h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent" />
      <div className="luxury-visual-break__frame pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />

      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute inset-[-3%] will-change-transform"
          initial={{ scale: 1 }}
          animate={reducedMotion ? { scale: 1 } : { scale: ZOOM_SCALE }}
          transition={{
            duration: ZOOM_DURATION,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'linear',
          }}
        >
          {!reducedMotion && !usePoster && (
            <video
              ref={videoRef}
              className="absolute inset-0 h-full w-full object-cover"
              style={{ opacity: showVideo ? 1 : 0, transition: 'opacity 1.4s ease' }}
              src={BREAK_VIDEO}
              poster={BREAK_POSTER}
              muted
              loop
              playsInline
              preload="metadata"
              onCanPlay={() => setVideoReady(true)}
              onError={() => setUsePoster(true)}
              aria-hidden="true"
            />
          )}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${BREAK_POSTER})`,
              opacity: showVideo ? 0 : 1,
              transition: 'opacity 1.4s ease',
            }}
            aria-hidden="true"
          />
        </motion.div>
      </div>

      <div className="hero-ambient-light pointer-events-none absolute inset-0 z-[1] opacity-70" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-black/52" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/65 via-black/35 to-black/70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 32%, rgba(5, 5, 5, 0.62) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-black/45 via-transparent to-black/45"
        aria-hidden="true"
      />

      {isInView && !reducedMotion && <GoldSweep key={sweepKey} delay={0.25} />}

      <div className="relative z-[3] flex min-h-[inherit] items-center justify-center px-6 py-20 sm:px-10 sm:py-24 md:py-28">
        <motion.div
          className="max-w-4xl text-center"
          initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={LUXURY_VIEWPORT}
          transition={{ duration: 1.15, ease: LUXURY_EASE }}
        >
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={LUXURY_VIEWPORT}
            transition={{ duration: 1, delay: 0.15, ease: LUXURY_EASE }}
            className="section-heading-divider mx-auto mb-10 origin-center sm:mb-12"
            aria-hidden="true"
          />

          <h2 className="section-heading font-display text-[2rem] font-medium leading-[1.1] tracking-[0.02em] text-ivory sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-6xl">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: '110%', opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={LUXURY_VIEWPORT}
                transition={{ duration: 1.05, delay: 0.22, ease: LUXURY_EASE }}
              >
                {lineOne}
              </motion.span>
            </span>
            <span className="mt-2 block overflow-hidden text-ivory/92 sm:mt-3">
              <motion.span
                className="block"
                initial={{ y: '110%', opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={LUXURY_VIEWPORT}
                transition={{ duration: 1.05, delay: 0.36, ease: LUXURY_EASE }}
              >
                {lineTwo}
              </motion.span>
            </span>
          </h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={LUXURY_VIEWPORT}
            transition={{ duration: 1, delay: 0.5, ease: LUXURY_EASE }}
            className="section-heading-divider mx-auto mt-10 origin-center sm:mt-12"
            aria-hidden="true"
          />
        </motion.div>
      </div>
    </section>
  );
}
