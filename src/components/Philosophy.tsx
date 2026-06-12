import { CARD_TITLE_SM_CLASS } from '../lib/sectionTypography';
import SectionHeader from './SectionHeader';
import SectionSurface from './SectionSurface';
import { StaggeredCard, StaggeredCardGrid } from './StaggeredCardReveal';
import { BRAND_PERSONALITY, SECTION_BRAND_PERSONALITY } from '../content/brandContent';

export default function Philosophy() {
  return (
    <SectionSurface id="philosophy" variant="gradient">
      <div className="container-site">
        <SectionHeader title={SECTION_BRAND_PERSONALITY} layout="editorial" />

        <StaggeredCardGrid className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 xl:gap-5">
          {BRAND_PERSONALITY.map((trait) => (
            <StaggeredCard
              key={trait}
              className="glass-intelligence philosophy-trait-card group flex min-h-[7.5rem] flex-col items-start justify-center p-5 sm:min-h-[8rem] sm:p-6"
            >
              <div className="section-heading-divider mb-4 h-[2px] w-8 opacity-50 transition-all duration-500 group-hover:w-12 group-hover:opacity-100" />
              <p className={`philosophy-trait-card__label w-full ${CARD_TITLE_SM_CLASS}`}>{trait}</p>
            </StaggeredCard>
          ))}
        </StaggeredCardGrid>
      </div>
    </SectionSurface>
  );
}
