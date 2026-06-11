import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionTitle from './SectionTitle';
import {
  DEVELOPER_PARTNERS,
  DESC_DEVELOPER_PARTNERS,
  SECTION_DEVELOPER_PARTNERS,
} from '../content/brandContent';

export default function Partners() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [isPaused, setIsPaused] = useState(false);
  const carouselItems = [...DEVELOPER_PARTNERS, ...DEVELOPER_PARTNERS];

  return (
    <section
      id="partners"
      ref={sectionRef}
      className="section-padding relative overflow-hidden bg-[#0B1F3A]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,164,93,0.04),transparent_68%)]" />
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="container-site relative mb-14 sm:mb-16 md:mb-20">
        <SectionTitle title={SECTION_DEVELOPER_PARTNERS} description={DESC_DEVELOPER_PARTNERS} />
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-20 bg-gradient-to-r from-[#0B1F3A] to-transparent sm:w-36" />
        <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-20 bg-gradient-to-l from-[#0B1F3A] to-transparent sm:w-36" />

        <div
          className="group/carousel overflow-hidden py-2"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <motion.div
            className="flex w-max gap-5 sm:gap-6 md:gap-8"
            animate={isInView && !isPaused ? { x: ['0%', '-50%'] } : undefined}
            transition={{
              duration: 45,
              repeat: Infinity,
              ease: 'linear',
              repeatType: 'loop',
            }}
          >
            {carouselItems.map((name, i) => (
              <DeveloperCard key={`${name}-${i}`} name={name} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function DeveloperCard({ name }: { name: string }) {
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="developer-card group relative flex h-36 w-52 shrink-0 flex-col items-center justify-center gap-5 border border-ivory/[0.08] bg-ivory/[0.03] px-6 sm:h-40 sm:w-60 md:h-44 md:w-64">
      <div className="developer-logo h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem]">
        <div className="developer-logo__glow" aria-hidden="true" />
        <div className="developer-logo__mark flex h-full w-full items-center justify-center border border-ivory/10 bg-[#0B1F3A]/40">
          <span className="font-display text-lg text-ivory sm:text-xl">{initials}</span>
        </div>
      </div>

      <p className="font-display max-w-[12rem] text-center text-sm leading-snug text-ivory/55 transition-colors duration-[400ms] ease-out group-hover:text-ivory sm:text-base">
        {name}
      </p>
    </article>
  );
}
