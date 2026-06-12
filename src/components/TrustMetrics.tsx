import { useCallback, useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import PremiumMetricValue from './PremiumMetricValue';
import SectionHeader from './SectionHeader';
import SectionSurface from './SectionSurface';
import { StaggeredCard, StaggeredCardGrid } from './StaggeredCardReveal';
import { METRIC_LABEL_CLASS } from '../lib/sectionTypography';
import { cn } from '../lib/utils';
import {
  SECTION_TRUST_HEADLINE,
  SECTION_TRUST_LABEL,
  TRUST_METRICS,
} from '../content/brandContent';

export default function TrustMetrics() {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <SectionSurface id="trust" variant="obsidian">
      <div className="container-site">
        <SectionHeader
          label={SECTION_TRUST_LABEL}
          title={SECTION_TRUST_HEADLINE}
          layout="editorial"
        />

        <StaggeredCardGrid
          ref={ref}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6"
        >
          {TRUST_METRICS.map((metric) => (
            <MetricCard key={metric.label} {...metric} isVisible={isVisible} />
          ))}
        </StaggeredCardGrid>
      </div>
    </SectionSurface>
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
  const handleComplete = useCallback(() => setHasPulsed(true), []);

  return (
    <StaggeredCard
      as="article"
      className={cn(
        'luxury-card-base luxury-card group relative flex flex-col items-center overflow-hidden px-4 py-8 text-center backdrop-blur-sm sm:px-6 sm:py-10 md:py-12',
        hasPulsed && 'metric-card--pulse',
      )}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="mb-6 flex h-8 w-8 items-center justify-center border border-gold/20 transition-colors duration-500 group-hover:border-gold/45">
        <span className="h-1 w-1 rounded-full bg-gold" />
      </div>

      <PremiumMetricValue
        value={value}
        suffix={suffix}
        isVisible={isVisible}
        onComplete={handleComplete}
        valueClassName="text-3xl sm:text-4xl lg:text-5xl"
        suffixClassName="text-gold-metallic"
        lineClassName="mb-4 mt-4"
      />

      <p className={cn(METRIC_LABEL_CLASS, 'leading-snug')}>
        {label}
      </p>
    </StaggeredCard>
  );
}
