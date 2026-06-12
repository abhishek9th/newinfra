export interface PartnerGalleryImage {
  src: string;
  alt: string;
}

export interface PartnerGallery {
  title: string;
  images: readonly PartnerGalleryImage[];
}

export interface PartnerPageContent {
  slug: string;
  name: string;
  eyebrow: string;
  headline: string;
  description: string;
  heroImage: string;
  overviewTitle: string;
  overviewBody: string | readonly string[];
  highlights: string[];
  highlightsTitle?: string;
  highlightsColumns?: 2 | 4;
  gallery?: PartnerGallery;
}

export const PARTNER_NAV_ITEMS = [
  { label: 'Pinnacle', slug: 'pinnacle' },
  { label: 'Shalimar', slug: 'shalimar' },
  { label: 'Shalimar Valencia Phase2', slug: 'shalimar-valencia-phase-2' },
  { label: 'Gaur The Legacy', slug: 'gaur-the-legacy' },
] as const;

export type PartnerSlug = (typeof PARTNER_NAV_ITEMS)[number]['slug'];

const PLACEHOLDER_BODY =
  'Detailed project information for this partnership will be published here. Our advisory team is preparing comprehensive insights on location, investment profile, amenities, and availability.';

export const PARTNER_PAGES: Record<PartnerSlug, PartnerPageContent> = {
  pinnacle: {
    slug: 'pinnacle',
    name: 'Pinnacle',
    eyebrow: 'Developer Partnership',
    headline: 'Pinnacle',
    description:
      'A distinguished residential partnership offering premium inventory access through Smart Infra Realty advisory.',
    heroImage: '/images/pinnacle-hero.png',
    overviewTitle: 'Shalimar Pinnacle',
    overviewBody: [
      'Shalimar Pinnacle is one of the most luxurious and iconic skyscraper developments in Lucknow, designed to redefine high-rise living in the city. Located in the well-planned premium township of Shalimar One World, the project stands as a symbol of modern architecture, advanced engineering, and elevated lifestyle. Developed by the trusted Shalimar and Pinnacle Buildcon LLP, the tower is crafted to deliver world-class comfort, unmatched convenience, and a truly global living experience.',
      'With its stunning elevation, innovative design, and premium amenities, Shalimar Pinnacle has already captured the attention of homebuyers and investors across Lucknow. The project promises luxury, exclusivity, and an elite neighbourhood—making it one of the most desirable residential addresses in the city. Whether it is the lifestyle, location advantage, or long-term value, the skyscraper brings everything together for a grand living experience.',
    ],
    highlightsTitle: 'Amenities',
    highlightsColumns: 2,
    highlights: [
      'Gymnasium',
      "Kid's Nursery with Play Area",
      'Indoor Gaming Zone',
      'Water Wall',
      'Indoor Pool with deck',
      'Pergola with Cabana',
      "Children's Pool with play area",
      'Retail Store & Café',
    ],
    gallery: {
      title: 'Shalimar Pinnacle Gallery',
      images: [
        {
          src: '/images/pinnacle-gallery/pinnacle-gallery-1.png',
          alt: 'Shalimar Pinnacle twin towers with skybridge at dusk',
        },
        {
          src: '/images/pinnacle-gallery/pinnacle-gallery-2.png',
          alt: 'Aerial view of Shalimar Pinnacle towers and landscaped township',
        },
        {
          src: '/images/pinnacle-gallery/pinnacle-gallery-3.png',
          alt: 'Shalimar Pinnacle master plan with golf green and sports courts',
        },
        {
          src: '/images/pinnacle-gallery/pinnacle-gallery-4.png',
          alt: 'Pedestrian plaza and retail frontage at Shalimar Pinnacle',
        },
        {
          src: '/images/pinnacle-gallery/pinnacle-gallery-5.png',
          alt: 'Musical fountain and landscaped walkway at Shalimar Pinnacle',
        },
        {
          src: '/images/pinnacle-gallery/pinnacle-gallery-6.png',
          alt: 'Luxury lobby and reception interior at Shalimar Pinnacle',
        },
      ],
    },
  },
  shalimar: {
    slug: 'shalimar',
    name: 'Shalimar',
    eyebrow: 'Developer Partnership',
    headline: 'Shalimar',
    description:
      'A legacy developer partnership connecting discerning buyers and investors to trusted Shalimar residences.',
    heroImage: '/images/hero-2.png',
    overviewTitle: 'Partnership Overview',
    overviewBody: PLACEHOLDER_BODY,
    highlights: [
      'Established developer credibility',
      'Premium residential portfolio',
      'Long-term value positioning',
      'Dedicated advisory support',
    ],
  },
  'shalimar-valencia-phase-2': {
    slug: 'shalimar-valencia-phase-2',
    name: 'Shalimar Valencia Phase2',
    eyebrow: 'Developer Partnership',
    headline: 'Shalimar Valencia Phase 2',
    description:
      'The next chapter of Shalimar Valencia — a curated luxury residential opportunity within a high-growth corridor.',
    heroImage: '/images/shalimar-valencia-towers.png',
    overviewTitle: 'Project Overview',
    overviewBody: PLACEHOLDER_BODY,
    highlights: [
      'Phase 2 luxury residences',
      'Riverfront lifestyle address',
      'Institutional-grade planning',
      'Investment-grade positioning',
    ],
  },
  'gaur-the-legacy': {
    slug: 'gaur-the-legacy',
    name: 'Gaur The Legacy',
    eyebrow: 'Developer Partnership',
    headline: 'Gaur The Legacy',
    description:
      'An exclusive Gaur development partnership presenting premium residences for families and long-term investors.',
    heroImage: '/images/hero-3.png',
    overviewTitle: 'Partnership Overview',
    overviewBody: PLACEHOLDER_BODY,
    highlights: [
      'Signature Gaur development',
      'Premium lifestyle amenities',
      'Strong micro-market demand',
      'Trusted advisory pathway',
    ],
  },
};

export function getPartnerBySlug(slug: string | undefined): PartnerPageContent | undefined {
  if (!slug) return undefined;
  return PARTNER_PAGES[slug as PartnerSlug];
}

export function getPartnerPath(slug: PartnerSlug): string {
  return `/partners/${slug}`;
}
