import { ArrowUpRight, BarChart3, Layers, Target, TrendingUp } from 'lucide-react';
import { CARD_TITLE_CLASS } from '../lib/sectionTypography';
import SectionHeadingDivider from './SectionHeadingDivider';
import SectionSurface from './SectionSurface';
import SectionTitle from './SectionTitle';
import { StaggeredCard, StaggeredCardGrid } from './StaggeredCardReveal';
import {
  DESC_INVESTMENT_OPPORTUNITIES,
  INVESTMENT_PILLARS,
  LABEL_LOCATION,
  MESSAGING_CURATED_OPPORTUNITIES,
  MESSAGING_DATA_DRIVEN,
  MESSAGING_EXCLUSIVE_RESIDENCES,
  MESSAGING_INTELLIGENT_SELECTION,
  MESSAGING_STRATEGIC_ADVISORY,
  SECTION_INVESTMENT_OPPORTUNITIES,
} from '../content/brandContent';

const pillarIcons = [Target, BarChart3, Layers, TrendingUp] as const;

const advisoryPillars = INVESTMENT_PILLARS.map((label, i) => ({
  icon: pillarIcons[i],
  label,
}));

const opportunities = [
  {
    focus: INVESTMENT_PILLARS[0],
    category: MESSAGING_CURATED_OPPORTUNITIES,
    location: 'Gomti Nagar, Lucknow',
    profile: 'Premium Residential',
    outlook:
      'Structured advisory evaluating long-term capital appreciation through intelligent property selection in a high-growth residential corridor.',
    metrics: [INVESTMENT_PILLARS[1], MESSAGING_DATA_DRIVEN],
  },
  {
    focus: INVESTMENT_PILLARS[1],
    category: MESSAGING_STRATEGIC_ADVISORY,
    location: 'Sector 142, Noida',
    profile: 'Commercial Investment Assets',
    outlook:
      'Institutional-grade market intelligence supporting portfolio decisions across sustained rental demand and occupancy fundamentals.',
    metrics: [INVESTMENT_PILLARS[0], INVESTMENT_PILLARS[2]],
  },
  {
    focus: INVESTMENT_PILLARS[2],
    category: MESSAGING_INTELLIGENT_SELECTION,
    location: 'Golf Course Road, Gurugram',
    profile: MESSAGING_EXCLUSIVE_RESIDENCES,
    outlook:
      'Diversified exposure across premium residential inventory identified through strategic real estate advisory and verified due diligence.',
    metrics: [INVESTMENT_PILLARS[3], INVESTMENT_PILLARS[1]],
  },
  {
    focus: INVESTMENT_PILLARS[3],
    category: MESSAGING_DATA_DRIVEN,
    location: 'Aerocity, New Delhi',
    profile: 'Commercial Investment Assets',
    outlook:
      'Scenario-based modelling and advisory frameworks aligned with long-term wealth creation across a strategic commercial hub.',
    metrics: [INVESTMENT_PILLARS[0], MESSAGING_STRATEGIC_ADVISORY],
  },
] as const;

export default function InvestmentOpportunities() {
  return (
    <SectionSurface id="investment-opportunities" variant="texture">
      <div className="container-site">
        <SectionTitle
          title={SECTION_INVESTMENT_OPPORTUNITIES}
          description={DESC_INVESTMENT_OPPORTUNITIES}
          layout="editorial"
        />

        <StaggeredCardGrid className="mb-8 grid grid-cols-1 gap-3 sm:mb-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {advisoryPillars.map((pillar) => (
            <StaggeredCard
              key={pillar.label}
              className="luxury-card-base flex items-center gap-3 px-4 py-4 sm:px-5 sm:py-5"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-gold/25">
                <pillar.icon className="h-4 w-4 text-gold" strokeWidth={1.5} />
              </div>
              <p className="font-body text-[11px] font-medium leading-snug tracking-wide text-ivory sm:text-xs">
                {pillar.label}
              </p>
            </StaggeredCard>
          ))}
        </StaggeredCardGrid>

        <SectionHeadingDivider align="left" className="mb-8 sm:mb-10" />

        <StaggeredCardGrid className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2 lg:gap-8">
          {opportunities.map((item) => (
            <OpportunityCard key={item.category} item={item} />
          ))}
        </StaggeredCardGrid>
      </div>
    </SectionSurface>
  );
}

function OpportunityCard({ item }: { item: (typeof opportunities)[number] }) {
  return (
    <StaggeredCard
      as="article"
      className="luxury-card-base luxury-card group relative flex flex-col"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="flex items-start justify-between gap-4 p-6 sm:p-8">
        <div className="min-w-0 flex-1">
          <p className="font-body mb-2 text-[10px] uppercase tracking-[0.2em] text-gold-metallic">
            {item.focus}
          </p>
          <h3 className={CARD_TITLE_CLASS}>{item.category}</h3>
        </div>

        <a
          href="#contact"
          className="flex h-11 w-11 shrink-0 items-center justify-center border border-ivory/10 text-ivory/40 transition-all duration-500 group-hover:border-gold/45 group-hover:bg-gold/[0.06] group-hover:text-gold"
          aria-label={`Advisory consultation for ${item.category}`}
        >
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
        </a>
      </div>

      <div className="mx-6 border-t border-ivory/[0.06] sm:mx-8" />

      <div className="grid flex-1 grid-cols-1 gap-6 p-6 sm:grid-cols-2 sm:p-8">
        <div>
          <p className="font-body mb-2 text-[10px] uppercase tracking-[0.15em] text-platinum/45">
            {LABEL_LOCATION}
          </p>
          <p className="font-body text-sm text-platinum/75">{item.location}</p>
        </div>
        <div>
          <p className="font-body mb-2 text-[10px] uppercase tracking-[0.15em] text-platinum/45">
            Investment Profile
          </p>
          <p className="font-display text-lg text-gold-metallic sm:text-xl">{item.profile}</p>
        </div>
      </div>

      <div className="mx-6 border-t border-ivory/[0.06] sm:mx-8" />

      <div className="p-6 sm:p-8">
        <p className="font-body mb-3 text-sm leading-relaxed text-platinum/70">{item.outlook}</p>

        <div className="flex flex-wrap gap-2">
          {item.metrics.map((tag) => (
            <span
              key={tag}
              className="font-body border border-gold/20 px-3 py-1.5 text-[10px] uppercase tracking-[0.12em] text-platinum/60"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-auto h-px w-0 bg-gold transition-all duration-700 group-hover:w-full" />
    </StaggeredCard>
  );
}
