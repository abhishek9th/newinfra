import { useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Play } from 'lucide-react';
import CategoryTabs from './CategoryTabs';
import LuxuryImageHover from './LuxuryImageHover';
import { LuxuryImageReveal } from './LuxuryImageReveal';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { CHAPTER_CONTENT_DELAY } from '../lib/luxuryMotion';
import { luxuryCardHover, luxuryCardHoverReduced } from '../lib/luxuryCardMotion';
import { TESTIMONIAL_QUOTE_CLASS } from '../lib/sectionTypography';
import SectionSurface from './SectionSurface';
import SectionTitle from './SectionTitle';
import { SECTION_CLIENT_TESTIMONIALS, TESTIMONIAL_CATEGORIES } from '../content/brandContent';

type Category = (typeof TESTIMONIAL_CATEGORIES)[number];

interface Testimonial {
  category: Category;
  poster: string;
  quote: string;
  name: string;
  role: string;
}

const TESTIMONIAL_STAGGER = 0.18;
const TESTIMONIAL_DURATION = 1.2;
const TESTIMONIAL_EASE = [0.22, 1, 0.36, 1] as const;

const testimonialContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: TESTIMONIAL_STAGGER,
      delayChildren: CHAPTER_CONTENT_DELAY,
    },
  },
};

const testimonialCardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.97,
    filter: 'blur(5px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: TESTIMONIAL_DURATION,
      ease: TESTIMONIAL_EASE,
    },
  },
};

const testimonials: Testimonial[] = [
  {
    category: 'Investor Stories',
    poster: '/images/hero-1.png',
    quote:
      'Smart Infra Realty provided the market intelligence and data-driven investment decisions I needed to identify a curated investment opportunity with confidence.',
    name: 'Rajesh M.',
    role: 'Private Investor, Mumbai',
  },
  {
    category: 'Investor Stories',
    poster: '/images/hero-2.png',
    quote:
      'Their strategic real estate advisory approach helped me evaluate commercial investment assets with clarity and institutional rigour.',
    name: 'Anita K.',
    role: 'Portfolio Investor, Bengaluru',
  },
  {
    category: 'NRI Client Experiences',
    poster: '/images/hero-3.png',
    quote:
      'From documentation assistance to property management coordination, the team delivered trusted advisory throughout my remote property purchase.',
    name: 'Vikram S.',
    role: 'NRI Client, Dubai',
  },
  {
    category: 'NRI Client Experiences',
    poster: '/images/hero-4.png',
    quote:
      'Exclusive inventory access and transparent transactions made investing in premium residential opportunities from overseas seamless and informed.',
    name: 'Priya N.',
    role: 'NRI Client, London',
  },
  {
    category: 'Homebuyer Success Stories',
    poster: '/images/hero-5.png',
    quote:
      'Intelligent property selection and expert-led guidance led us to an exclusive luxury residence that aligned perfectly with our family\'s needs.',
    name: 'Arjun & Meera D.',
    role: 'Luxury Homebuyers, Lucknow',
  },
  {
    category: 'Homebuyer Success Stories',
    poster: '/images/hero-bg.png',
    quote:
      'The advisory team\'s attention to detail and market insights ensured we made a confident decision on our premium residential opportunity.',
    name: 'Sanjay T.',
    role: 'Homebuyer, Noida',
  },
];

export default function Testimonials() {
  const [activeCategory, setActiveCategory] = useState<Category>('Investor Stories');

  const filtered = testimonials.filter((t) => t.category === activeCategory);

  return (
    <SectionSurface id="testimonials" variant="obsidian">
      <div className="container-site">
        <SectionTitle title={SECTION_CLIENT_TESTIMONIALS} layout="editorial" />

        <CategoryTabs
          categories={TESTIMONIAL_CATEGORIES}
          activeCategory={activeCategory}
          onChange={setActiveCategory}
          layoutId="testimonial-category-tab"
          className="mb-8 sm:mb-10"
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, transition: { duration: 0.55, ease: TESTIMONIAL_EASE } }}
            variants={testimonialContainerVariants}
            className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2 lg:gap-8"
          >
            {filtered.map((item) => (
              <TestimonialCard key={item.name} item={item} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </SectionSurface>
  );
}

function TestimonialCard({ item }: { item: Testimonial }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      variants={testimonialCardVariants}
      whileHover={reducedMotion ? luxuryCardHoverReduced : luxuryCardHover}
      className="testimonial-card glass-intelligence luxury-card--motion group relative overflow-hidden border border-white/[0.06]"
    >
      <div className="absolute inset-x-0 top-0 z-[11] h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

      <LuxuryImageHover
        className="relative aspect-video"
        overlayClassName="bg-gradient-to-t from-black/92 via-black/40 to-black/20"
      >
        <LuxuryImageReveal className="h-full w-full">
          <img
            src={item.poster}
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </LuxuryImageReveal>
        <span className="absolute left-5 top-5 z-[1] font-body text-[10px] uppercase tracking-[0.2em] text-gold">
          {item.category}
        </span>
        <motion.button
          type="button"
          aria-label={`Play testimonial from ${item.name}`}
          className="absolute left-1/2 top-1/2 z-[2] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-gold/45 bg-black/60 backdrop-blur-md sm:h-[4.5rem] sm:w-[4.5rem]"
          whileHover={{ scale: 1.05, borderColor: 'rgba(212, 175, 55, 0.85)', backgroundColor: 'rgba(212, 175, 55, 0.12)' }}
          transition={{ duration: 0.55, ease: TESTIMONIAL_EASE }}
        >
          <Play className="ml-0.5 h-5 w-5 fill-gold text-gold sm:h-6 sm:w-6" strokeWidth={0} />
        </motion.button>
      </LuxuryImageHover>

      <div className="luxury-card__content relative z-[1] p-6 sm:p-8">
        <div className="section-heading-divider mb-6 h-[2px] w-12 opacity-70 sm:mb-7" />
        <blockquote className={TESTIMONIAL_QUOTE_CLASS}>
          &ldquo;{item.quote}&rdquo;
        </blockquote>
        <div className="mt-7 border-t border-ivory/[0.06] pt-5 sm:mt-8">
          <p className="font-display text-lg text-ivory sm:text-xl">{item.name}</p>
          <p className="font-body mt-1.5 text-xs tracking-wide text-platinum/55 sm:text-sm">
            {item.role}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
