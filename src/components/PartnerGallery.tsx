import { motion } from 'framer-motion';
import SectionReveal from './SectionReveal';
import { LuxuryImageReveal } from './LuxuryImageReveal';
import { LUXURY_EASE } from '../lib/motion';
import { SECTION_HEADING_CLASS } from '../lib/sectionHeading';
import type { PartnerGallery as PartnerGalleryData } from '../content/partnerPages';

const galleryContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const galleryItemVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 1.1, ease: LUXURY_EASE },
  },
};

interface PartnerGalleryProps {
  gallery: PartnerGalleryData;
}

export default function PartnerGallery({ gallery }: PartnerGalleryProps) {
  return (
    <SectionReveal>
      <section className="section-padding relative bg-brand-bg">
        <div className="section-divider absolute left-0 right-0 top-0" />
        <div className="container-site">
          <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
            <h2 className={`${SECTION_HEADING_CLASS} mb-6`}>{gallery.title}</h2>
            <div className="section-heading-divider mx-auto h-[2px] w-[100px]" />
          </div>

          <motion.div
            className="partner-gallery grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            variants={galleryContainerVariants}
          >
            {gallery.images.map((image) => (
              <motion.figure
                key={image.src}
                variants={galleryItemVariants}
                className="partner-gallery__item group overflow-hidden border border-white/[0.08] bg-[#141414]"
              >
                <LuxuryImageReveal className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </LuxuryImageReveal>
              </motion.figure>
            ))}
          </motion.div>
        </div>
      </section>
    </SectionReveal>
  );
}
