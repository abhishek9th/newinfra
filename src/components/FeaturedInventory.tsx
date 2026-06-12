import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import CategoryTabs from './CategoryTabs';
import LuxuryImageHover from './LuxuryImageHover';
import { LuxuryImageReveal } from './LuxuryImageReveal';
import SectionTitle from './SectionTitle';
import { luxuryCardHover } from '../lib/luxuryCardMotion';
import { LUXURY_EASE } from '../lib/motion';
import {
  CTA_EXPLORE_PROPERTIES,
  DESC_FEATURED_PROJECTS,
  FEATURED_PROJECT_CATEGORIES,
  LABEL_INVESTMENT_HIGHLIGHTS,
  LABEL_STARTING_PRICE,
  SECTION_FEATURED_PROJECTS,
} from '../content/brandContent';

type Category = (typeof FEATURED_PROJECT_CATEGORIES)[number];

interface Project {
  category: Category;
  image: string;
  name: string;
  location: string;
  startingPrice: string;
  highlights: string[];
}

const projects: Project[] = [
  {
    category: 'Luxury Apartments',
    image: '/images/shalimar-valencia-towers.png',
    name: 'Shalimar Valencia Towers',
    location: 'Gomti Nagar, Lucknow',
    startingPrice: '₹2.64 Cr onwards',
    highlights: [
      'Premium riverfront residential address',
      'Strong capital appreciation corridor',
      'Exclusive developer partnership',
    ],
  },
  {
    category: 'Luxury Apartments',
    image: '/images/eldeco-sky-gardens.png',
    name: 'Eldeco Sky Gardens',
    location: 'Sector 150, Noida',
    startingPrice: '₹1.85 Cr onwards',
    highlights: [
      'High-growth expressway connectivity',
      'Institutional-grade amenities',
      'Curated investment opportunity',
    ],
  },
  {
    category: 'Villas',
    image: '/images/residence/living-room.png',
    name: 'Purvanchal Golf Villas',
    location: 'Sultanpur Road, Lucknow',
    startingPrice: '₹3.20 Cr onwards',
    highlights: [
      'Exclusive luxury residences',
      'Gated community with landscaped greens',
      'Intelligent property selection corridor',
    ],
  },
  {
    category: 'Villas',
    image: '/images/hero-3.png',
    name: 'Experion Windchants',
    location: 'Sector 112, Gurugram',
    startingPrice: '₹5.50 Cr onwards',
    highlights: [
      'Ultra-premium villa inventory',
      'Established micro-market demand',
      'Long-term wealth creation potential',
    ],
  },
  {
    category: 'Penthouses',
    image: '/images/residence/bedroom.png',
    name: 'DLF Camellias Penthouse',
    location: 'Golf Course Road, Gurugram',
    startingPrice: '₹12.00 Cr onwards',
    highlights: [
      'Exclusive luxury residences at elevation',
      'Panoramic skyline views',
      'Trusted advisory verified inventory',
    ],
  },
  {
    category: 'Penthouses',
    image: '/images/hero-4.png',
    name: 'Lodha World Towers',
    location: 'Worli, Mumbai',
    startingPrice: '₹18.50 Cr onwards',
    highlights: [
      'Iconic address in premium corridor',
      'Data-driven investment positioning',
      'Exclusive inventory access',
    ],
  },
  {
    category: 'Office Spaces',
    image: '/images/hero-bg.png',
    name: 'Cyberthum Office Suites',
    location: 'Sector 140, Noida',
    startingPrice: '₹1.10 Cr onwards',
    highlights: [
      'Grade-A commercial investment asset',
      'Institutional occupancy corridor',
      'Strategic real estate advisory selection',
    ],
  },
  {
    category: 'Office Spaces',
    image: '/images/hero-5.png',
    name: 'One Horizon Center',
    location: 'Golf Course Road, Gurugram',
    startingPrice: '₹2.40 Cr onwards',
    highlights: [
      'Premium commercial address',
      'Sustained rental demand outlook',
      'Market intelligence supported',
    ],
  },
  {
    category: 'Retail Shops',
    image: '/images/residence/dining-1.png',
    name: 'Eldeco Centre Point',
    location: 'Vibhuti Khand, Lucknow',
    startingPrice: '₹85 Lakh onwards',
    highlights: [
      'High-visibility retail frontage',
      'Established catchment demand',
      'Curated investment opportunity',
    ],
  },
  {
    category: 'Retail Shops',
    image: '/images/hero-2.png',
    name: 'M3M Broadway',
    location: 'Sector 71, Gurugram',
    startingPrice: '₹1.25 Cr onwards',
    highlights: [
      'Premium retail corridor positioning',
      'Mixed-use development adjacency',
      'Exclusive inventory access',
    ],
  },
  {
    category: 'Business Parks',
    image: '/images/hero-1.png',
    name: 'Embassy TechVillage',
    location: 'Outer Ring Road, Bengaluru',
    startingPrice: '₹1.75 Cr onwards',
    highlights: [
      'Institutional-grade business park',
      'Technology corridor demand',
      'Data-driven investment decisions',
    ],
  },
  {
    category: 'Business Parks',
    image: '/images/hero-3.png',
    name: 'Candor TechSpace',
    location: 'Sector 21, Gurugram',
    startingPrice: '₹1.55 Cr onwards',
    highlights: [
      'Established IT/ITES occupancy',
      'Strategic expressway connectivity',
      'Commercial investment asset',
    ],
  },
  {
    category: 'Commercial Investment Assets',
    image: '/images/hero-bg.png',
    name: 'Aerocity Commercial Hub',
    location: 'Aerocity, New Delhi',
    startingPrice: '₹3.80 Cr onwards',
    highlights: [
      'Strategic commercial hub address',
      'Institutional interest corridor',
      'Trusted advisory due diligence',
    ],
  },
  {
    category: 'Commercial Investment Assets',
    image: '/images/hero-5.png',
    name: 'Wave City Center',
    location: 'Sector 32, Noida',
    startingPrice: '₹2.10 Cr onwards',
    highlights: [
      'Mixed commercial investment asset',
      'High-growth micro-market outlook',
      'Intelligent property selection',
    ],
  },
];

export default function FeaturedInventory() {
  const [activeCategory, setActiveCategory] = useState<Category>('Luxury Apartments');

  const filtered = projects.filter((p) => p.category === activeCategory);

  return (
    <section id="featured-projects" className="section-padding relative overflow-hidden bg-brand-bg">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(200,164,93,0.035),transparent_65%)]" />
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="container-site relative">
        <SectionTitle title={SECTION_FEATURED_PROJECTS} description={DESC_FEATURED_PROJECTS} />

        <CategoryTabs
          categories={FEATURED_PROJECT_CATEGORIES}
          activeCategory={activeCategory}
          onChange={setActiveCategory}
          layoutId="featured-category-tab"
          className="mb-12 sm:mb-16"
        />

        {/* Project cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.55, ease: LUXURY_EASE }}
            className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.name} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.95, delay: index * 0.12, ease: LUXURY_EASE }}
      whileHover={luxuryCardHover}
      className="property-card luxury-card--motion group flex flex-col overflow-hidden"
    >
      <LuxuryImageHover
        className="relative aspect-[16/10]"
        overlayClassName="bg-gradient-to-t from-black/95 via-black/50 to-black/15"
      >
        <LuxuryImageReveal className="h-full w-full">
          <img
            src={project.image}
            alt={project.name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </LuxuryImageReveal>
        <span className="absolute left-5 top-5 z-[2] font-body text-[10px] uppercase tracking-[0.2em] text-gold">
          {project.category}
        </span>
      </LuxuryImageHover>

      <div className="property-card__content flex flex-1 flex-col p-6 sm:p-8">
        <h3 className="font-display mb-2 text-xl text-ivory sm:text-2xl">{project.name}</h3>
        <p className="font-body mb-5 text-sm text-platinum/65">{project.location}</p>

        <div className="mb-6 border-t border-ivory/[0.06] pt-5">
          <p className="font-body mb-1.5 text-[10px] uppercase tracking-[0.18em] text-platinum/45">
            {LABEL_STARTING_PRICE}
          </p>
          <p className="font-display text-lg text-gold sm:text-xl">{project.startingPrice}</p>
        </div>

        <div className="mt-auto">
          <p className="font-body mb-4 text-[10px] uppercase tracking-[0.2em] text-gold">
            {LABEL_INVESTMENT_HIGHLIGHTS}
          </p>
          <ul className="space-y-2.5">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="font-body flex items-start gap-2.5 text-xs leading-relaxed text-platinum/75 sm:text-sm"
              >
                <span className="mt-2 h-1 w-3 shrink-0 bg-gold/70" />
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <div className="property-card__cta mt-8">
          <div className="property-card__cta-line mb-3 h-px" />
          <span className="font-body inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-gold-metallic">
            {CTA_EXPLORE_PROPERTIES}
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </span>
        </div>
      </div>
    </motion.article>
  );
}
