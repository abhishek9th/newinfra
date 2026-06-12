import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';
import {
  ctaCulminationContainerVariants,
  ctaCulminationItemVariants,
  ctaWellVariants,
} from '../lib/luxuryMotion';
import { LUXURY_EASE } from '../lib/motion';
import { FINAL_CTA_HEADING_CLASS } from '../lib/finalCta';
import LuxuryButton from './LuxuryButton';
import MaskRevealHeading from './MaskRevealHeading';
import SectionHeadingDivider from './SectionHeadingDivider';
import { cn } from '../lib/utils';
import { SECTION_EYEBROW_CLASS, SECTION_LEAD_CLASS } from '../lib/sectionTypography';
import {
  BRAND_POSITIONING,
  BRAND_PROMISE,
  CTA_EXPLORE_PROPERTIES,
  CTA_SCHEDULE_CONSULTATION,
  SECTION_SCHEDULE_CONSULTATION,
} from '../content/brandContent';

const CTA_VIDEO = '/videos/hero-3.mp4';
const CTA_POSTER = '/images/hero-3.png';
const CTA_ZOOM_DURATION = 52;
const CTA_ZOOM_SCALE = 1.065;

const ctaViewport = { once: true, amount: 0.22 } as const;

export default function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  const [videoReady, setVideoReady] = useState(false);
  const [usePoster, setUsePoster] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion || usePoster) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => setUsePoster(true));
        } else {
          video.pause();
        }
      },
      { threshold: 0.15 },
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [reducedMotion, usePoster]);

  const showVideo = !reducedMotion && !usePoster && videoReady;

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="final-cta relative isolate overflow-hidden"
      aria-labelledby="final-cta-heading"
    >
      <div className="final-cta__frame pointer-events-none absolute inset-x-0 top-0 z-[5] h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      <div className="final-cta__culmination-light pointer-events-none absolute inset-0 z-[2]" aria-hidden="true" />

      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute inset-[-4%] will-change-transform"
          initial={{ scale: 1 }}
          animate={reducedMotion ? { scale: 1 } : { scale: CTA_ZOOM_SCALE }}
          transition={{
            duration: CTA_ZOOM_DURATION,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'linear',
          }}
        >
          {!reducedMotion && !usePoster && (
            <video
              ref={videoRef}
              className="absolute inset-0 h-full w-full object-cover"
              style={{ opacity: showVideo ? 1 : 0, transition: 'opacity 2s ease' }}
              src={CTA_VIDEO}
              poster={CTA_POSTER}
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
              backgroundImage: `url(${CTA_POSTER})`,
              opacity: showVideo ? 0 : 1,
              transition: 'opacity 2s ease',
            }}
            aria-hidden="true"
          />
        </motion.div>
      </div>

      <div className="final-cta__overlay final-cta__overlay--base pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />
      <div className="final-cta__overlay final-cta__overlay--vertical pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />
      <div className="final-cta__overlay final-cta__overlay--horizontal pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />
      <div className="final-cta__overlay final-cta__overlay--vignette pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />
      <div className="final-cta__overlay final-cta__overlay--gold pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />
      <div className="final-cta__grain pointer-events-none absolute inset-0 z-[2]" aria-hidden="true" />

      <div className="final-cta__inner relative z-[4]">
        <motion.div
          className="container-site mx-auto max-w-4xl text-center"
          variants={ctaCulminationContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={ctaViewport}
        >
          <motion.div
            className="final-cta__well mx-auto px-6 py-14 sm:px-10 sm:py-16 md:px-14 md:py-20 lg:px-16 lg:py-24"
            variants={ctaWellVariants}
          >
            <motion.p
              variants={ctaCulminationItemVariants}
              className={cn(SECTION_EYEBROW_CLASS, 'mx-auto mb-8 border-gold/40 sm:mb-10')}
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-metallic" aria-hidden="true" />
              <span>{BRAND_POSITIONING}</span>
            </motion.p>

            <SectionHeadingDivider animateWithParent className="mx-auto mb-8 sm:mb-10" />

            <MaskRevealHeading
              as="h2"
              id="final-cta-heading"
              animateWithParent
              delay={0.18}
              containerClassName="mb-8 sm:mb-10"
              className={FINAL_CTA_HEADING_CLASS}
            >
              {SECTION_SCHEDULE_CONSULTATION}
            </MaskRevealHeading>

            <SectionHeadingDivider animateWithParent className="mx-auto mb-8 sm:mb-10" />

            <motion.p
              variants={ctaCulminationItemVariants}
              className={cn(
                SECTION_LEAD_CLASS,
                'final-cta__lead mx-auto mb-12 max-w-2xl sm:mb-14 md:max-w-3xl',
              )}
            >
              {BRAND_PROMISE}
            </motion.p>

            <motion.div
              variants={ctaCulminationItemVariants}
              className="final-cta__actions flex flex-col items-stretch justify-center gap-5 sm:flex-row sm:items-center sm:gap-6"
            >
              <LuxuryButton
                href="#contact"
                variant="primary"
                glow
                className="final-cta__btn final-cta__btn--primary w-full sm:min-w-[280px] sm:w-auto"
              >
                {CTA_SCHEDULE_CONSULTATION}
              </LuxuryButton>
              <LuxuryButton
                href="#investment-opportunities"
                variant="outline"
                shimmer={false}
                className="final-cta__btn final-cta__btn--outline w-full sm:min-w-[260px] sm:w-auto"
              >
                {CTA_EXPLORE_PROPERTIES}
              </LuxuryButton>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <div className="final-cta__frame pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
    </section>
  );
}
