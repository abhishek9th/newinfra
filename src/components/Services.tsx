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
    <section id="services" className="section-padding relative bg-navy">
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="container-site relative">
        <SectionTitle title={SECTION_SERVICES} />

        <StaggeredCardGrid className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {services.map((service) => (
            <StaggeredCard
              key={service.title}
              className="glass-intelligence group flex flex-col p-8 sm:p-10"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center border border-gold/20 transition-all duration-500 group-hover:border-gold/50 group-hover:bg-gold/5">
                <service.icon
                  className="h-5 w-5 text-gold/80 transition-colors duration-500 group-hover:text-gold"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="font-body text-sm font-medium leading-snug text-ivory">
                {service.title}
              </h3>
              <div className="mt-6 h-px w-0 bg-gold transition-all duration-500 group-hover:w-8" />
            </StaggeredCard>
          ))}
        </StaggeredCardGrid>
      </div>
    </section>
  );
}
