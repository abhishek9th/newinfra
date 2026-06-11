import { useScrollAnimation } from '../hooks/useScrollAnimation';
import PremiumCounter from './PremiumCounter';
import SectionHeader from './SectionHeader';
import { StaggeredCard, StaggeredCardGrid } from './StaggeredCardReveal';
import {
  SECTION_TRUST_HEADLINE,
  SECTION_TRUST_LABEL,
  TRUST_METRICS,
} from '../content/brandContent';

export default function TrustMetrics() {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section id="trust" className="section-padding relative overflow-hidden bg-[#0B1F3A]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,164,93,0.04),transparent_72%)]" />
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="container-site relative">
        <SectionHeader label={SECTION_TRUST_LABEL} title={SECTION_TRUST_HEADLINE} />

        <StaggeredCardGrid
          ref={ref}
          className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-6"
        >
          {TRUST_METRICS.map((metric) => (
            <MetricCard key={metric.label} {...metric} isVisible={isVisible} />
          ))}
        </StaggeredCardGrid>
      </div>
    </section>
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
    <StaggeredCard
      as="article"
      className="group relative flex flex-col items-center overflow-hidden border border-ivory/[0.08] bg-ivory/[0.03] px-4 py-8 text-center backdrop-blur-sm sm:px-6 sm:py-10 md:py-12"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="mb-6 flex h-8 w-8 items-center justify-center border border-gold/20 transition-colors duration-500 group-hover:border-gold/45">
        <span className="h-1 w-1 rounded-full bg-gold" />
      </div>

      <p className="font-display mb-4 text-3xl leading-none tracking-tight text-ivory sm:text-4xl md:text-[2.75rem] lg:text-5xl">
        <PremiumCounter value={value} isVisible={isVisible} />
        <span className="text-gold">{suffix}</span>
      </p>

      <div className="mx-auto mb-4 h-px w-8 bg-gold/30 transition-all duration-500 group-hover:w-12" />

      <p className="font-body max-w-[9rem] text-[11px] font-medium uppercase leading-snug tracking-[0.12em] text-platinum/65 sm:max-w-none sm:text-xs sm:tracking-[0.14em]">
        {label}
      </p>
    </StaggeredCard>
  );
}
