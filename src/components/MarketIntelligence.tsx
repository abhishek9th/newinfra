import { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, BarChart3, Shield, Zap } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { LUXURY_EASE, LUXURY_VIEWPORT } from '../lib/motion';
import { CARD_TITLE_CLASS, METRIC_LABEL_CLASS, SECTION_LEAD_MUTED_CLASS } from '../lib/sectionTypography';
import { cn } from '../lib/utils';
import PremiumMetricValue from './PremiumMetricValue';
import SectionHeader from './SectionHeader';
import SectionHeadingDivider from './SectionHeadingDivider';
import SectionSurface from './SectionSurface';
import { StaggeredCard, StaggeredCardGrid } from './StaggeredCardReveal';
import {
  DESC_INVESTMENT_ADVISORY,
  INTELLIGENCE_CAPABILITIES,
  SECTION_DATA_DRIVEN,
  SECTION_INVESTMENT_ADVISORY_LABEL,
} from '../content/brandContent';

const capabilityIcons = [Brain, BarChart3, Shield, Zap] as const;

const capabilityDescriptions = [
  'Advanced analytics across pricing trends, absorption rates, and micro-market dynamics to support intelligent property selection.',
  'Scenario-based modelling with risk-adjusted analysis for premium residential opportunities and commercial investment assets.',
  'Structured due diligence covering legal, financial, and developer credibility before any recommendation.',
  'Current market intelligence and verified inventory updates to inform strategic real estate advisory.',
];

const capabilities = INTELLIGENCE_CAPABILITIES.map((item, i) => ({
  icon: capabilityIcons[i],
  title: item.title,
  description: capabilityDescriptions[i],
}));

const metrics = [
  { value: 50, suffix: '+', label: 'Cities Analysed' },
  { value: 1200, suffix: '+', label: 'Data Points Per Property' },
  { value: 94, suffix: '%', label: 'Forecast Accuracy' },
  { value: 48, suffix: 'hr', label: 'Advisory Turnaround' },
];

const capabilityContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const capabilityItemVariants = {
  hidden: { opacity: 0, x: -16, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.9, ease: LUXURY_EASE },
  },
};

export default function MarketIntelligence() {
  return (
    <SectionSurface id="intelligence" variant="gold-light" goldAccent="bottom">
      <div className="container-site">
        <SectionHeader
          label={SECTION_INVESTMENT_ADVISORY_LABEL}
          title={SECTION_DATA_DRIVEN}
          description={DESC_INVESTMENT_ADVISORY}
          layout="editorial"
        />

        <motion.div
          className="mb-8 grid grid-cols-1 gap-8 sm:mb-10 md:grid-cols-2 md:gap-x-12 md:gap-y-10 lg:gap-x-16"
          variants={capabilityContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={LUXURY_VIEWPORT}
        >
          {capabilities.map((item) => (
            <motion.article
              key={item.title}
              variants={capabilityItemVariants}
              className="editorial-feature group flex gap-5 sm:gap-6"
            >
              <div className="editorial-feature__icon flex h-12 w-12 shrink-0 items-center justify-center border border-gold/25 transition-all duration-500 group-hover:border-gold/50 group-hover:bg-gold/[0.06] sm:h-14 sm:w-14">
                <item.icon className="h-5 w-5 text-gold" strokeWidth={1.5} />
              </div>
              <div className="min-w-0 flex-1 border-l border-white/[0.06] pl-5 sm:pl-6">
                <h3 className={cn(CARD_TITLE_CLASS, 'mb-2 sm:mb-3')}>{item.title}</h3>
                <p className={SECTION_LEAD_MUTED_CLASS}>{item.description}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <SectionHeadingDivider align="left" className="mb-8 sm:mb-10" />

        <MetricsGrid />
      </div>
    </SectionSurface>
  );
}

function MetricsGrid() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <StaggeredCardGrid ref={ref} className="grid grid-cols-1 gap-px bg-white/[0.05] sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => (
        <MetricCard key={metric.label} {...metric} isVisible={isVisible} />
      ))}
    </StaggeredCardGrid>
  );
}

function MetricCard({
  value,
  suffix,
  label,
  isVisible,
}: {
  value: number;
  suffix: string;
  label: string;
  isVisible: boolean;
}) {
  const [hasPulsed, setHasPulsed] = useState(false);

  return (
    <StaggeredCard
      className={cn(
        'border border-transparent bg-card/90 p-7 text-center sm:p-9',
        hasPulsed && 'metric-card--pulse',
      )}
    >
      <PremiumMetricValue
        value={value}
        suffix={suffix}
        isVisible={isVisible}
        onComplete={() => setHasPulsed(true)}
        format={(n) => String(n)}
        valueClassName="text-3xl sm:text-4xl lg:text-5xl"
        suffixClassName="text-gold-metallic"
        lineClassName="mb-3 mt-3"
      />
      <p className={METRIC_LABEL_CLASS}>{label}</p>
    </StaggeredCard>
  );
}
