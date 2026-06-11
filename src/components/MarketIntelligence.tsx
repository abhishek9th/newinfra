import { motion } from 'framer-motion';
import { Brain, BarChart3, Shield, Zap } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { LUXURY_EASE, LUXURY_VIEWPORT } from '../lib/motion';
import PremiumCounter from './PremiumCounter';
import SectionHeader from './SectionHeader';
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
    transition: { staggerChildren: 0.12 },
  },
};

const capabilityItemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: LUXURY_EASE },
  },
};

export default function MarketIntelligence() {
  return (
    <section id="intelligence" className="section-padding relative bg-navy">
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="container-site">
        <SectionHeader
          label={SECTION_INVESTMENT_ADVISORY_LABEL}
          title={SECTION_DATA_DRIVEN}
          description={DESC_INVESTMENT_ADVISORY}
        />

        <motion.div
          className="mb-20 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20"
          variants={capabilityContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={LUXURY_VIEWPORT}
        >
          {capabilities.map((item) => (
            <motion.div key={item.title} variants={capabilityItemVariants} className="group flex gap-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold/20 transition-colors duration-500 group-hover:border-gold/45">
                <item.icon className="h-4 w-4 text-gold" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-body mb-2 text-sm font-medium text-ivory">{item.title}</h3>
                <p className="font-body text-sm leading-relaxed text-platinum/60">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={LUXURY_VIEWPORT}
          transition={{ duration: 1, ease: LUXURY_EASE }}
          className="mb-12 h-px origin-left bg-gradient-to-r from-[#C8A45D]/40 via-[#C8A45D]/20 to-transparent"
        />

        <MetricsGrid />
      </div>
    </section>
  );
}

function MetricsGrid() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <StaggeredCardGrid ref={ref} className="grid grid-cols-2 gap-px bg-ivory/5 lg:grid-cols-4">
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
  return (
    <StaggeredCard className="border border-transparent bg-navy p-8 text-center sm:p-10">
      <p className="font-display mb-2 text-3xl text-ivory sm:text-4xl">
        <PremiumCounter value={value} isVisible={isVisible} format={(n) => String(n)} />
        <span className="text-gold">{suffix}</span>
      </p>
      <p className="font-body text-xs uppercase tracking-wide text-platinum/60">{label}</p>
    </StaggeredCard>
  );
}
