import { Globe, FileText, Building2 } from 'lucide-react';
import SectionTitle from './SectionTitle';
import { StaggeredCard, StaggeredCardGrid } from './StaggeredCardReveal';
import { NRI_SERVICE_TITLES, SECTION_NRI } from '../content/brandContent';

const serviceIcons = [Globe, FileText, Building2] as const;

const services = NRI_SERVICE_TITLES.map((title, i) => ({
  icon: serviceIcons[i],
  title,
}));

function WorldMapBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.07]" aria-hidden="true">
      <svg
        className="world-map-drift absolute left-1/2 top-1/2 h-[140%] w-[140%] -translate-x-1/2 -translate-y-1/2"
        viewBox="0 0 1000 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <ellipse cx="500" cy="250" rx="480" ry="230" stroke="#F8F8F6" strokeWidth="0.5" />
        <ellipse cx="500" cy="250" rx="320" ry="230" stroke="#F8F8F6" strokeWidth="0.5" />
        <ellipse cx="500" cy="250" rx="160" ry="230" stroke="#F8F8F6" strokeWidth="0.5" />
        <line x1="20" y1="250" x2="980" y2="250" stroke="#F8F8F6" strokeWidth="0.5" />
        <line x1="500" y1="20" x2="500" y2="480" stroke="#F8F8F6" strokeWidth="0.5" />
        <path
          d="M180 180 C220 140 280 130 340 150 C400 170 460 160 520 140 C580 120 640 130 700 150 C760 170 800 200 820 240"
          stroke="#C8A45D"
          strokeWidth="0.8"
        />
        <circle className="map-node-pulse" cx="320" cy="200" r="3" fill="#C8A45D" />
        <circle className="map-node-pulse map-node-pulse--delay" cx="500" cy="250" r="4" fill="#C8A45D" />
        <circle className="map-node-pulse map-node-pulse--delay-2" cx="680" cy="220" r="3" fill="#C8A45D" />
      </svg>
    </div>
  );
}

export default function NRIServices() {
  return (
    <section id="nri-services" className="section-padding relative overflow-hidden bg-navy">
      <WorldMapBackground />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,164,93,0.03),transparent_65%)]" />
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="container-site relative">
        <SectionTitle title={SECTION_NRI} />

        <StaggeredCardGrid className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3">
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
              <h3 className="font-display text-lg text-ivory">{service.title}</h3>
              <div className="mt-8 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
            </StaggeredCard>
          ))}
        </StaggeredCardGrid>
      </div>
    </section>
  );
}
