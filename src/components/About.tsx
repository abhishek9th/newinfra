import { motion } from 'framer-motion';
import { LUXURY_EASE, LUXURY_VIEWPORT } from '../lib/motion';
import SectionHeader from './SectionHeader';
import {
  BRAND_POSITIONING,
  BRAND_PROMISE,
  SECTION_ABOUT_LABEL,
  TAGLINE,
} from '../content/brandContent';

export default function About() {
  return (
    <section id="about" className="section-padding relative bg-navy">
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="container-site">
        <SectionHeader
          label={SECTION_ABOUT_LABEL}
          title={BRAND_POSITIONING}
          description={BRAND_PROMISE}
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={LUXURY_VIEWPORT}
          transition={{ duration: 1, delay: 0.4, ease: LUXURY_EASE }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="font-display text-2xl leading-snug text-ivory sm:text-3xl">{TAGLINE}</p>
        </motion.div>
      </div>
    </section>
  );
}
