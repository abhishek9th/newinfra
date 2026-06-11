import { Brain, KeyRound, LineChart, ShieldCheck, Handshake } from 'lucide-react';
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
    <section id="why-smart-infra" className="section-padding relative overflow-hidden bg-[#0B1F3A]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,164,93,0.035),transparent_70%)]" />
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="container-site relative">
        <SectionTitle title={SECTION_WHY_SMART_INFRA} />

        <StaggeredCardGrid className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-5">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </StaggeredCardGrid>
      </div>
    </section>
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
      className="group relative flex flex-col items-center border border-ivory/[0.08] bg-ivory/[0.03] px-6 py-10 text-center sm:px-8 sm:py-12"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="mb-8 flex h-14 w-14 items-center justify-center border border-gold/25 transition-all duration-500 group-hover:border-gold/55 group-hover:bg-gold/[0.06] group-hover:shadow-[0_0_24px_rgba(200,164,93,0.12)]">
        <Icon
          className="h-5 w-5 text-gold transition-transform duration-500 group-hover:scale-110"
          strokeWidth={1.5}
        />
      </div>

      <h3 className="font-body text-sm font-medium leading-snug tracking-wide text-ivory sm:text-[0.9375rem]">
        {title}
      </h3>

      <div className="mt-8 h-px w-6 bg-gold/30 transition-all duration-500 group-hover:w-12 group-hover:bg-gold/60" />
    </StaggeredCard>
  );
}
