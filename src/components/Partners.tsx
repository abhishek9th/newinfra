import { motion } from 'framer-motion';
import { LUXURY_EASE } from '../lib/motion';
import {
  CHAPTER_CONTENT_DELAY,
  DEVELOPER_HOVER_DURATION,
  LUXURY_MOTION_DURATION,
} from '../lib/luxuryMotion';
import { developerCardHover } from '../lib/luxuryCardMotion';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useReducedMotion } from '../hooks/useReducedMotion';
import SectionSurface from './SectionSurface';
import SectionTitle from './SectionTitle';
import {
  DEVELOPER_PARTNERS,
  DESC_DEVELOPER_PARTNERS,
  SECTION_DEVELOPER_PARTNERS,
} from '../content/brandContent';

const HOVER_TRANSITION = { duration: DEVELOPER_HOVER_DURATION, ease: LUXURY_EASE };

const developerCardVariants = {
  rest: {
    scale: 1,
    y: 0,
    boxShadow:
      '0 4px 24px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(245, 245, 245, 0.04)',
    borderColor: 'rgba(255, 255, 255, 0.06)',
    backgroundColor: '#141414',
  },
  hover: {
    ...developerCardHover,
    transition: HOVER_TRANSITION,
  },
};

const developerAccentVariants = {
  rest: { opacity: 0, scaleX: 0.35 },
  hover: { opacity: 1, scaleX: 1, transition: HOVER_TRANSITION },
};

const developerSpotlightVariants = {
  rest: { opacity: 0, scale: 0.82 },
  hover: { opacity: 1, scale: 1, transition: { duration: 0.85, ease: LUXURY_EASE } },
};

const developerGlowVariants = {
  rest: { opacity: 0, scale: 0.92 },
  hover: { opacity: 1, scale: 1.04, transition: { duration: 0.8, ease: LUXURY_EASE } },
};

const developerMarkVariants = {
  rest: {
    filter: 'grayscale(100%) brightness(0.72)',
    opacity: 0.48,
    scale: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    backgroundColor: 'rgba(5, 5, 5, 0.65)',
  },
  hover: {
    filter: 'grayscale(0%) brightness(1.1)',
    opacity: 1,
    scale: 1.03,
    borderColor: 'rgba(212, 175, 55, 0.45)',
    backgroundColor: 'rgba(212, 175, 55, 0.05)',
    transition: HOVER_TRANSITION,
  },
};

const developerInitialsVariants = {
  rest: { color: 'rgba(245, 245, 245, 0.4)' },
  hover: {
    color: '#D4AF37',
    textShadow: '0 0 20px rgba(212, 175, 55, 0.35)',
    transition: HOVER_TRANSITION,
  },
};

const developerLabelVariants = {
  rest: { color: 'rgba(179, 179, 179, 0.26)' },
  hover: { color: 'rgba(212, 175, 55, 0.5)', transition: HOVER_TRANSITION },
};

const developerNameVariants = {
  rest: { color: 'rgba(245, 245, 245, 0.48)' },
  hover: { color: 'rgba(245, 245, 245, 0.94)', transition: HOVER_TRANSITION },
};

const marqueeRevealVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: LUXURY_MOTION_DURATION.content, delay: CHAPTER_CONTENT_DELAY, ease: LUXURY_EASE },
  },
};

export default function Partners() {
  const reducedMotion = useReducedMotion();
  const isMobile = useMediaQuery('(max-width: 767px)');
  const useStaticGrid = reducedMotion || isMobile;
  const marqueeItems = [...DEVELOPER_PARTNERS, ...DEVELOPER_PARTNERS];

  return (
    <SectionSurface
      id="partners"
      variant="gold-light"
      goldAccent="sides"
      className="developer-showcase"
    >
      <div className="container-site">
        <SectionTitle
          title={SECTION_DEVELOPER_PARTNERS}
          description={DESC_DEVELOPER_PARTNERS}
          layout="editorial"
        />
      </div>

      {useStaticGrid ? (
        <div className="container-site relative">
          <div className="developer-showcase__grid grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-5">
            {DEVELOPER_PARTNERS.map((name) => (
              <DeveloperCard key={name} name={name} />
            ))}
          </div>
        </div>
      ) : (
        <motion.div
          className="developer-marquee relative overflow-hidden py-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={marqueeRevealVariants}
        >
          <div
            className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-16 bg-gradient-to-r from-brand-secondary via-brand-secondary/80 to-transparent sm:w-32 md:w-40"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-16 bg-gradient-to-l from-brand-secondary via-brand-secondary/80 to-transparent sm:w-32 md:w-40"
            aria-hidden="true"
          />

          <div className="developer-marquee__track flex w-max gap-5 sm:gap-6 md:gap-8">
            {marqueeItems.map((name, i) => (
              <DeveloperCard key={`${name}-${i}`} name={name} />
            ))}
          </div>
        </motion.div>
      )}
    </SectionSurface>
  );
}

function DeveloperCard({ name }: { name: string }) {
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <motion.article
      className="developer-card developer-card--motion premium-card group relative flex h-36 w-52 shrink-0 flex-col items-center justify-center gap-4 border px-6 sm:h-40 sm:w-60 sm:gap-5 md:h-44 md:w-64"
      initial="rest"
      whileHover="hover"
      animate="rest"
      variants={developerCardVariants}
    >
      <motion.div
        className="absolute inset-x-6 top-0 h-px origin-center bg-gradient-to-r from-transparent via-gold/55 to-transparent"
        variants={developerAccentVariants}
        aria-hidden="true"
      />

      <div className="developer-logo relative h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem]">
        <motion.div
          className="developer-logo__spotlight"
          aria-hidden="true"
          variants={developerSpotlightVariants}
        />
        <motion.div
          className="developer-logo__glow"
          aria-hidden="true"
          variants={developerGlowVariants}
        />
        <motion.div
          className="developer-logo__mark relative z-[1] flex h-full w-full items-center justify-center border"
          variants={developerMarkVariants}
        >
          <motion.span
            className="font-display text-lg sm:text-xl"
            variants={developerInitialsVariants}
          >
            {initials}
          </motion.span>
        </motion.div>
      </div>

      <div className="flex flex-col items-center gap-1.5 text-center">
        <motion.span
          className="font-body text-[10px] uppercase tracking-[0.2em] sm:text-[11px] sm:tracking-[0.24em]"
          variants={developerLabelVariants}
        >
          Endorsed Partner
        </motion.span>
        <motion.p
          className="font-display max-w-[12rem] text-sm leading-snug sm:text-base"
          variants={developerNameVariants}
        >
          {name}
        </motion.p>
      </div>
    </motion.article>
  );
}
