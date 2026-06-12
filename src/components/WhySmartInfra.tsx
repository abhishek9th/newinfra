import { Brain, KeyRound, LineChart, ShieldCheck, Handshake } from 'lucide-react';
import { CARD_TITLE_CLASS } from '../lib/sectionTypography';
import SectionSurface from './SectionSurface';
import SectionTitle from './SectionTitle';
import { StaggeredCard, StaggeredCardGrid } from './StaggeredCardReveal';
import { SECTION_WHY_SMART_INFRA, WHY_SMART_INFRA_FEATURES } from '../content/brandContent';

const featureIcons = [Brain, KeyRound, LineChart, ShieldCheck, Handshake] as const;

const features = WHY_SMART_INFRA_FEATURES.map((title, i) => ({
  icon: featureIcons[i],
  title,
}));

export default function WhySmartInfra() {
  return (
    <SectionSurface id="why-smart-infra" variant="gold-light" goldAccent="center">
      <div className="container-site">
        <SectionTitle title={SECTION_WHY_SMART_INFRA} layout="editorial" />

        <StaggeredCardGrid className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4 2xl:grid-cols-5">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </StaggeredCardGrid>
      </div>
    </SectionSurface>
  );
}

function FeatureCard({
  icon: Icon,
  title,
}: {
  icon: typeof Brain;
  title: string;
}) {
  return (
    <StaggeredCard
      as="article"
      className="luxury-card-base luxury-card group relative flex flex-col items-center px-6 py-9 text-center sm:px-8 sm:py-11"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="mb-8 flex h-14 w-14 items-center justify-center border border-gold/25 transition-all duration-500 group-hover:border-gold/55 group-hover:bg-gold/[0.06] group-hover:shadow-[0_0_24px_rgba(212,175,55,0.12)]">
        <Icon
          className="h-5 w-5 text-gold transition-transform duration-500 group-hover:scale-110"
          strokeWidth={1.5}
        />
      </div>

      <h3 className={CARD_TITLE_CLASS}>{title}</h3>

      <div className="section-heading-divider mt-7 h-[2px] w-8 opacity-60 transition-all duration-500 group-hover:w-14 group-hover:opacity-100 sm:mt-8" />
    </StaggeredCard>
  );
}
