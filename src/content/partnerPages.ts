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
  heroImagePosition?: string;
  overviewTitle: string;
  overviewBody: string | readonly string[];
  highlights: string[];
  highlightsTitle?: string;
  highlightsColumns?: 2 | 4;
  gallery?: PartnerGallery;
}

export const PARTNER_NAV_ITEMS = [
  { label: 'Pinnacle', slug: 'pinnacle' },
  { label: 'Shalimar 21', slug: 'shalimar' },
  { label: 'Shalimar Valencia Phase2', slug: 'shalimar-valencia-phase-2' },
  { label: 'Gaur The Legacy', slug: 'gaur-the-legacy' },
] as const;

export type PartnerSlug = (typeof PARTNER_NAV_ITEMS)[number]['slug'];

const PARTNER_OVERVIEW_BODY = [
  'Shalimar Pinnacle is one of the most luxurious and iconic skyscraper developments in Lucknow, designed to redefine high-rise living in the city. Located in the well-planned premium township of Shalimar One World, the project stands as a symbol of modern architecture, advanced engineering, and elevated lifestyle. Developed by the trusted Shalimar and Pinnacle Buildcon LLP, the tower is crafted to deliver world-class comfort, unmatched convenience, and a truly global living experience.',
  'With its stunning elevation, innovative design, and premium amenities, Shalimar Pinnacle has already captured the attention of homebuyers and investors across Lucknow. The project promises luxury, exclusivity, and an elite neighbourhood—making it one of the most desirable residential addresses in the city. Whether it is the lifestyle, location advantage, or long-term value, the skyscraper brings everything together for a grand living experience.',
] as const;

const SHALIMAR_AMENITIES = [
  'Guest Waiting Lounge Area',
  'Double Height Café',
  'Jogging Track',
  'Pergola with Cabanas',
  'Carrom Room',
  'Card Room',
  'Kids Play Area',
  'TT Room',
  'Kids Pool',
  'Swimming Pool with Deck & Changing Room',
  'Gymnasium',
  'Event Lawn and Sitting',
  'Pet Park',
] as const;

const SHALIMAR_GALLERY_IMAGES: readonly PartnerGalleryImage[] = [
  {
    src: '/images/shalimar-gallery/shalimar-gallery-1.png',
    alt: 'Aerial night view of Shalimar 21 with illuminated towers and amenities',
  },
  {
    src: '/images/shalimar-gallery/shalimar-gallery-2.png',
    alt: 'Central courtyard at Shalimar 21 with landscaped gardens and towers',
  },
  {
    src: '/images/shalimar-gallery/shalimar-gallery-3.png',
    alt: 'Aerial perspective of Shalimar 21 towers along landscaped boulevard',
  },
  {
    src: '/images/shalimar-gallery/shalimar-gallery-4.png',
    alt: 'Luxury master bedroom with city skyline view at Shalimar 21',
  },
  {
    src: '/images/shalimar-gallery/shalimar-gallery-5.png',
    alt: 'Double height café interior at Shalimar 21',
  },
  {
    src: '/images/shalimar-gallery/shalimar-gallery-6.png',
    alt: 'Elegant dining room with chandelier at Shalimar 21',
  },
  {
    src: '/images/shalimar-gallery/shalimar-gallery-7.png',
    alt: 'Contemporary living room with city views at Shalimar 21',
  },
  {
    src: '/images/shalimar-gallery/shalimar-gallery-8.png',
    alt: 'Grand lobby and reception lounge at Shalimar 21',
  },
  {
    src: '/images/shalimar-gallery/shalimar-gallery-9.png',
    alt: 'Premium bedroom interior with sculptural lighting at Shalimar 21',
  },
];

const VALENCIA_PHASE_2_AMENITIES = [
  'Multipurpose Hall',
  'Badminton Court',
  'Fountains',
  'Gymnasium',
  'Kids Play Area',
  'Jogging Track Walkway',
  'Double Height Cafe',
  'Pet Park',
  'Changing Room',
  'Carrom Room',
  'Card Room',
  'Meeting Conference Rooms',
  'Massage Room & Steam Room',
  'Twin Banquet Hall With Open Space & Kitchen',
  'Deck Area With Seating Near Pool',
  'Muga Court',
] as const;

const VALENCIA_PHASE_2_GALLERY_IMAGES: readonly PartnerGalleryImage[] = [
  {
    src: '/images/valencia-phase-2-gallery/valencia-gallery-1.png',
    alt: 'Shalimar Valencia Towers exterior at dusk with illuminated towers',
  },
  {
    src: '/images/valencia-phase-2-gallery/valencia-gallery-2.png',
    alt: 'Luxury living room interior at Shalimar Valencia Towers',
  },
  {
    src: '/images/valencia-phase-2-gallery/valencia-gallery-3.png',
    alt: 'Modern kitchen with balcony view at Shalimar Valencia Towers',
  },
  {
    src: '/images/valencia-phase-2-gallery/valencia-gallery-4.png',
    alt: 'Elegant dining room with chandelier at Shalimar Valencia Towers',
  },
  {
    src: '/images/valencia-phase-2-gallery/valencia-gallery-5.png',
    alt: 'Shalimar Valencia Towers daytime exterior with landscaped grounds',
  },
  {
    src: '/images/valencia-phase-2-gallery/valencia-gallery-6.png',
    alt: 'Aerial night view of Shalimar Valencia Towers and central courtyard',
  },
  {
    src: '/images/valencia-phase-2-gallery/valencia-gallery-7.png',
    alt: 'Master bedroom with balcony overlooking greenery at Shalimar Valencia Towers',
  },
  {
    src: '/images/valencia-phase-2-gallery/valencia-gallery-8.png',
    alt: 'Contemporary bedroom interior with crystal chandelier at Shalimar Valencia Towers',
  },
  {
    src: '/images/valencia-phase-2-gallery/valencia-gallery-9.png',
    alt: 'State-of-the-art gymnasium at Shalimar Valencia Towers',
  },
];

const PARTNER_AMENITIES = [
  'Gymnasium',
  "Kid's Nursery with Play Area",
  'Indoor Gaming Zone',
  'Water Wall',
  'Indoor Pool with deck',
  'Pergola with Cabana',
  "Children's Pool with play area",
  'Retail Store & Café',
] as const;

const PARTNER_GALLERY_IMAGES: readonly PartnerGalleryImage[] = [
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
];

function buildPartnerGallery(title: string): PartnerGallery {
  return {
    title,
    images: PARTNER_GALLERY_IMAGES,
  };
}

const SHARED_PAGE_FIELDS = {
  eyebrow: 'Developer Partnership',
  description:
    'A distinguished residential partnership offering premium inventory access through Smart Infra Realty advisory.',
  heroImage: '/images/pinnacle-hero.png',
  overviewBody: PARTNER_OVERVIEW_BODY,
  highlightsTitle: 'Amenities',
  highlightsColumns: 2 as const,
  highlights: [...PARTNER_AMENITIES],
};

export const PARTNER_PAGES: Record<PartnerSlug, PartnerPageContent> = {
  pinnacle: {
    slug: 'pinnacle',
    name: 'Pinnacle',
    headline: 'Pinnacle',
    overviewTitle: 'Shalimar Pinnacle',
    gallery: buildPartnerGallery('Shalimar Pinnacle Gallery'),
    ...SHARED_PAGE_FIELDS,
  },
  shalimar: {
    slug: 'shalimar',
    name: 'Shalimar 21',
    headline: 'Shalimar 21',
    overviewTitle: 'Shalimar 21',
    gallery: {
      title: 'Shalimar 21 Gallery',
      images: SHALIMAR_GALLERY_IMAGES,
    },
    ...SHARED_PAGE_FIELDS,
    heroImage: '/images/shalimar-21-hero.png',
    heroImagePosition: '58% center',
    overviewBody:
      "Reimagine your lifestyle at Shalimar 21 with meticulously crafted ground-level amenities. Indulge in 16 exquisite offerings designed to elevate every moment - from engaging activities to serene relaxation. Here, you'll find the perfect balance of community, comfort, and cherished memories with loved ones. Welcome to a space where every experience is magnificently crafted.",
    highlights: [...SHALIMAR_AMENITIES],
  },
  'shalimar-valencia-phase-2': {
    slug: 'shalimar-valencia-phase-2',
    name: 'Shalimar Valencia Phase2',
    headline: 'Shalimar Valencia Phase 2',
    overviewTitle: 'Shalimar Valencia Phase 2',
    gallery: {
      title: 'Shalimar Valencia Phase 2 Gallery',
      images: VALENCIA_PHASE_2_GALLERY_IMAGES,
    },
    ...SHARED_PAGE_FIELDS,
    heroImage: '/images/valencia-phase-2-hero.png',
    heroImagePosition: '72% center',
    overviewBody:
      'Amidst the dynamic and vibrant development vistas of Lucknow, Shalimar Valencia Towers rises as a gleaming beacon of an exemplary lifestyle. This stunning residential complex, featuring six elegant towers, offers a perfect harmony of picturesque landscapes, contemporary design and luxurious amenities. A celebrated testament to the emergence of sophisticated urban living.',
    highlights: [...VALENCIA_PHASE_2_AMENITIES],
  },
  'gaur-the-legacy': {
    slug: 'gaur-the-legacy',
    name: 'Gaur The Legacy',
    headline: 'Gaur The Legacy',
    overviewTitle: 'Gaur The Legacy',
    gallery: buildPartnerGallery('Gaur The Legacy Gallery'),
    ...SHARED_PAGE_FIELDS,
    overviewBody: [
      "In the world of luxury, true greatness isn't just about the present; it's about creating something that stands the test of time. Introducing Legacy by Gaurs, an ultra-luxury residential destination inspired by the timeless elegance of the Fleur-de-lis—a symbol of nobility, sophistication, and French-inspired grandeur.",
      'Nestled within the prestigious Jaypee Greens in Greater Noida, this project is designed for those who seek more than just a home; they seek a heritage.',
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
