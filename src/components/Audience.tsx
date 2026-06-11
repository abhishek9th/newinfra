import SectionHeader from './SectionHeader';
import { StaggeredCard, StaggeredCardGrid } from './StaggeredCardReveal';
import {
  AUDIENCE_TYPES,
  DESC_CLIENTS,
  SECTION_CLIENTS_HEADLINE,
  SECTION_CLIENTS_LABEL,
} from '../content/brandContent';

export default function Audience() {
  return (
    <section id="clients" className="section-padding relative bg-navy">
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="container-site">
        <SectionHeader
          label={SECTION_CLIENTS_LABEL}
          title={SECTION_CLIENTS_HEADLINE}
          description={DESC_CLIENTS}
        />

        <StaggeredCardGrid className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {AUDIENCE_TYPES.map((title) => (
            <StaggeredCard key={title} className="glass-intelligence group p-6 sm:p-8">
              <div className="mb-5 h-8 w-px origin-top scale-y-100 bg-gold/50 transition-transform duration-500 group-hover:scale-y-110" />
              <h3 className="font-body text-sm font-medium text-ivory">{title}</h3>
            </StaggeredCard>
          ))}
        </StaggeredCardGrid>
      </div>
    </section>
  );
}
