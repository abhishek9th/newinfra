import { CARD_TITLE_CLASS } from '../lib/sectionTypography';
import SectionHeader from './SectionHeader';
import SectionSurface from './SectionSurface';
import { StaggeredCard, StaggeredCardGrid } from './StaggeredCardReveal';
import {
  AUDIENCE_TYPES,
  DESC_CLIENTS,
  SECTION_CLIENTS_HEADLINE,
  SECTION_CLIENTS_LABEL,
} from '../content/brandContent';

export default function Audience() {
  return (
    <SectionSurface id="clients" variant="gradient">
      <div className="container-site">
        <SectionHeader
          label={SECTION_CLIENTS_LABEL}
          title={SECTION_CLIENTS_HEADLINE}
          description={DESC_CLIENTS}
          layout="editorial"
        />

        <StaggeredCardGrid className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {AUDIENCE_TYPES.map((title) => (
            <StaggeredCard key={title} className="glass-intelligence group min-h-[10rem] p-6 sm:min-h-[11rem] sm:p-8">
              <div className="mb-5 flex items-start gap-4">
                <div className="mt-1 h-10 w-px shrink-0 origin-top bg-gold/50 transition-all duration-500 group-hover:h-12 group-hover:bg-gold/80" />
                <h3 className={CARD_TITLE_CLASS}>{title}</h3>
              </div>
              <div className="section-heading-divider mt-auto h-[2px] w-0 origin-left opacity-0 transition-all duration-500 group-hover:w-10 group-hover:opacity-100" />
            </StaggeredCard>
          ))}
        </StaggeredCardGrid>
      </div>
    </SectionSurface>
  );
}
