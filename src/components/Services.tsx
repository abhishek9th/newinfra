import {
  Building2,
  Briefcase,
  LineChart,
  Megaphone,
  Search,
  Globe,
  Scale,
  Handshake,
} from 'lucide-react';
import { CARD_TITLE_CLASS } from '../lib/sectionTypography';
import SectionSurface from './SectionSurface';
import SectionTitle from './SectionTitle';
import { StaggeredCard, StaggeredCardGrid } from './StaggeredCardReveal';
import { SECTION_SERVICES, SERVICES } from '../content/brandContent';

const serviceIcons = [
  Building2,
  Briefcase,
  LineChart,
  Megaphone,
  Search,
  Globe,
  Scale,
  Handshake,
] as const;

const services = SERVICES.map((title, i) => ({
  icon: serviceIcons[i],
  title,
}));

export default function Services() {
  return (
    <SectionSurface id="services" variant="texture">
      <div className="container-site">
        <SectionTitle title={SECTION_SERVICES} layout="editorial" />

        <StaggeredCardGrid className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {services.map((service) => (
            <StaggeredCard
              key={service.title}
              className="glass-intelligence group flex min-h-[11rem] flex-col p-7 sm:min-h-[12rem] sm:p-9"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center border border-gold/25 transition-all duration-500 group-hover:border-gold/50 group-hover:bg-gold/[0.06] group-hover:shadow-[0_0_28px_rgba(212,175,55,0.12)] sm:mb-7 sm:h-14 sm:w-14">
                <service.icon
                  className="h-5 w-5 text-gold/85 transition-colors duration-500 group-hover:text-gold"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className={CARD_TITLE_CLASS}>{service.title}</h3>
              <div className="mt-auto pt-6">
                <div className="section-heading-divider h-[2px] w-0 origin-left transition-all duration-500 group-hover:w-12" />
              </div>
            </StaggeredCard>
          ))}
        </StaggeredCardGrid>
      </div>
    </SectionSurface>
  );
}
