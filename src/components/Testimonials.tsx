import { useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Play } from 'lucide-react';
import CategoryTabs from './CategoryTabs';
import { LuxuryImageReveal } from './LuxuryImageReveal';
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

const TESTIMONIAL_STAGGER = 0.15;
const TESTIMONIAL_DURATION = 0.9;
const TESTIMONIAL_EASE = [0.22, 1, 0.36, 1] as const;

const testimonialContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: TESTIMONIAL_STAGGER,
    },
  },
};

const testimonialCardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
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
    <section id="testimonials" className="section-padding relative overflow-hidden bg-[#0B1F3A]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(200,164,93,0.04),transparent_62%)]" />
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="container-site relative">
        <SectionTitle title={SECTION_CLIENT_TESTIMONIALS} />

        <CategoryTabs
          categories={TESTIMONIAL_CATEGORIES}
          activeCategory={activeCategory}
          onChange={setActiveCategory}
          layoutId="testimonial-category-tab"
          className="mb-12 sm:mb-16"
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, transition: { duration: 0.35, ease: TESTIMONIAL_EASE } }}
            variants={testimonialContainerVariants}
            className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2"
          >
            {filtered.map((item) => (
              <TestimonialCard key={item.name} item={item} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <motion.article
      variants={testimonialCardVariants}
      className="testimonial-card glass-intelligence group relative overflow-hidden border border-ivory/[0.08]"
    >
      <div className="absolute inset-x-0 top-0 z-[11] h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative aspect-video overflow-hidden">
        <LuxuryImageReveal className="h-full w-full">
          <img
            src={item.poster}
            alt=""
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
            loading="lazy"
          />
        </LuxuryImageReveal>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/90 via-[#0B1F3A]/35 to-[#0B1F3A]/20 transition-opacity duration-500 group-hover:from-[#0B1F3A]/85" />
        <span className="absolute left-5 top-5 z-[1] font-body text-[10px] uppercase tracking-[0.2em] text-gold">
          {item.category}
        </span>
        <button
          type="button"
          aria-label={`Play testimonial from ${item.name}`}
          className="absolute left-1/2 top-1/2 z-[1] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-gold/45 bg-[#0B1F3A]/55 backdrop-blur-md transition-all duration-500 group-hover:scale-105 group-hover:border-gold group-hover:bg-gold/15 sm:h-[4.5rem] sm:w-[4.5rem]"
        >
          <Play className="ml-0.5 h-5 w-5 fill-gold text-gold sm:h-6 sm:w-6" strokeWidth={0} />
        </button>
      </div>

      <div className="relative z-[1] p-6 sm:p-8">
        <div className="mb-5 h-px w-10 bg-gold/40" />
        <blockquote className="font-body mb-7 text-sm leading-relaxed text-platinum/85 sm:text-base sm:leading-[1.75]">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
        <div className="border-t border-ivory/[0.06] pt-5">
          <p className="font-display text-base text-ivory sm:text-lg">{item.name}</p>
          <p className="font-body mt-1.5 text-xs tracking-wide text-platinum/55 sm:text-sm">
            {item.role}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
