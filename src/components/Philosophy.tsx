import SectionHeader from './SectionHeader';
import { StaggeredCard, StaggeredCardGrid } from './StaggeredCardReveal';
import { BRAND_PERSONALITY, SECTION_BRAND_PERSONALITY } from '../content/brandContent';

export default function Philosophy() {
  return (
    <section id="philosophy" className="section-padding relative bg-navy">
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="container-site">
        <SectionHeader title={SECTION_BRAND_PERSONALITY} />

        <StaggeredCardGrid className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-7">
          {BRAND_PERSONALITY.map((trait) => (
            <StaggeredCard
              key={trait}
              className="glass-intelligence group p-6 text-center"
            >
              <div className="mx-auto mb-4 h-px w-6 bg-gold/35 transition-all duration-500 group-hover:w-10" />
              <p className="font-body text-sm font-medium text-ivory">{trait}</p>
            </StaggeredCard>
          ))}
        </StaggeredCardGrid>
      </div>
    </section>
  );
}
