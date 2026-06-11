import { motion, type Variants } from 'framer-motion';
import {
  BRAND_POSITIONING,
  BRAND_PROMISE,
  CTA_EXPLORE_PROPERTIES,
  CTA_SCHEDULE_CONSULTATION,
  SECTION_SCHEDULE_CONSULTATION,
} from '../content/brandContent';

const CTA_ZOOM_DURATION = 30;
const CTA_ZOOM_SCALE = 1.08;
const CTA_EASE = [0.22, 1, 0.36, 1] as const;

const ctaViewport = { once: true, amount: 0.3 } as const;

const ctaContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const ctaItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: CTA_EASE,
    },
  },
};

export default function FinalCTA() {
  return (
    <section id="contact" className="relative overflow-hidden">
      <motion.div
        className="absolute inset-0 will-change-transform bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/images/hero-bg.png)' }}
        initial={{ scale: 1 }}
        animate={{ scale: CTA_ZOOM_SCALE }}
        transition={{
          duration: CTA_ZOOM_DURATION,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'linear',
        }}
        aria-hidden="true"
      />

      <div className="pointer-events-none absolute inset-0 bg-[#0B1F3A]/82" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B1F3A]/92 via-[#0B1F3A]/78 to-[#0B1F3A]/95"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1F3A]/60 via-transparent to-[#0B1F3A]/60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(200, 164, 93, 0.05) 0%, transparent 65%)',
        }}
        aria-hidden="true"
      />

      <div className="section-padding relative py-28 sm:py-32 md:py-40 lg:py-44">
        <motion.div
          className="container-site mx-auto max-w-3xl text-center"
          variants={ctaContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={ctaViewport}
        >
          <motion.p
            variants={ctaItemVariants}
            className="font-body mb-10 text-[10px] font-medium uppercase tracking-[0.22em] text-gold sm:mb-12 sm:text-[11px] sm:tracking-[0.25em]"
          >
            {BRAND_POSITIONING}
          </motion.p>

          <motion.h2
            variants={ctaItemVariants}
            className="font-display mb-10 text-3xl font-semibold leading-[1.12] text-ivory sm:mb-12 sm:text-4xl md:text-5xl lg:text-[3.25rem]"
          >
            {SECTION_SCHEDULE_CONSULTATION}
          </motion.h2>

          <motion.div
            variants={ctaItemVariants}
            className="mx-auto mb-12 h-px w-[100px] bg-[#C8A45D] sm:mb-14"
          />

          <motion.p
            variants={ctaItemVariants}
            className="font-body mx-auto mb-14 max-w-2xl text-base leading-relaxed text-platinum/80 sm:mb-16 sm:text-lg sm:leading-[1.8] md:max-w-3xl"
          >
            {BRAND_PROMISE}
          </motion.p>

          <motion.div
            variants={ctaItemVariants}
            className="flex flex-col items-stretch justify-center gap-5 sm:flex-row sm:items-center sm:gap-6"
          >
            <a
              href="#contact"
              className="btn-hero-primary btn-cta-glow w-full sm:min-w-[260px] sm:w-auto"
            >
              {CTA_SCHEDULE_CONSULTATION}
            </a>
            <a
              href="#featured-projects"
              className="btn-hero-outline w-full sm:min-w-[240px] sm:w-auto"
            >
              {CTA_EXPLORE_PROPERTIES}
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
