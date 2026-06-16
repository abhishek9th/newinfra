import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import LuxuryButton from '../../components/LuxuryButton';
import SectionReveal from '../../components/SectionReveal';
import PartnerGallery from '../../components/PartnerGallery';
import { StaggeredCard, StaggeredCardGrid } from '../../components/StaggeredCardReveal';
import { getPartnerBySlug } from '../../content/partnerPages';
import { CTA_SCHEDULE_CONSULTATION } from '../../content/brandContent';
import { LUXURY_EASE } from '../../lib/motion';
import { SECTION_EYEBROW_CLASS, SECTION_LEAD_CLASS } from '../../lib/sectionTypography';
import { SECTION_HEADING_CLASS } from '../../lib/sectionHeading';
import { cn } from '../../lib/utils';

export default function PartnerPage() {
  const { slug } = useParams<{ slug: string }>();
  const partner = getPartnerBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!partner) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="overflow-x-hidden bg-brand-bg text-ivory">
      <Navbar />

      <section className="partner-hero relative flex min-h-[48svh] items-end overflow-hidden sm:min-h-[58vh] md:min-h-[64vh]">
        <div
          className="partner-hero__bg absolute inset-0 bg-cover bg-no-repeat"
          style={{
            backgroundImage: `url(${partner.heroImage})`,
            backgroundPosition: partner.heroImagePosition ?? 'center',
          }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 bg-black/62" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-bg via-black/45 to-black/30"
          aria-hidden="true"
        />

        <div className="container-site relative z-10 pb-12 pt-28 sm:pb-16 sm:pt-32 md:pb-20 md:pt-40">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: LUXURY_EASE }}
          >
            <Link
              to="/"
              className="font-body mb-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-platinum/65 transition-colors duration-500 hover:text-gold"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
              Back to Home
            </Link>

            <p className={`${SECTION_EYEBROW_CLASS} mb-6`}>
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-metallic" aria-hidden="true" />
              <span>{partner.eyebrow}</span>
            </p>

            <div className="section-heading-divider mb-6 h-[2px] w-[100px] sm:mb-8" />

            <h1 className={`${SECTION_HEADING_CLASS} mb-6 max-w-4xl text-balance break-words sm:mb-8`}>{partner.headline}</h1>

            <p className={`${SECTION_LEAD_CLASS} max-w-3xl`}>{partner.description}</p>
          </motion.div>
        </div>
      </section>

      <SectionReveal>
        <section className="section-padding relative bg-brand-bg">
          <div className="section-divider absolute left-0 right-0 top-0" />
          <div className="container-site">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className={`${SECTION_HEADING_CLASS} mb-6`}>{partner.overviewTitle}</h2>
              <div className="section-heading-divider mx-auto mb-8 h-[2px] w-[100px]" />
              <div className="space-y-6 sm:space-y-7">
                {(Array.isArray(partner.overviewBody)
                  ? partner.overviewBody
                  : [partner.overviewBody]
                ).map((paragraph, index) => (
                  <p key={index} className={SECTION_LEAD_CLASS}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>
      </SectionReveal>

      <SectionReveal>
        <section className="section-padding relative bg-[#0d0d0d]">
          <div className="container-site">
            <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
              <h2 className={`${SECTION_HEADING_CLASS} mb-6`}>
                {partner.highlightsTitle ?? 'Investment Highlights'}
              </h2>
              <div className="section-heading-divider mx-auto h-[2px] w-[100px]" />
            </div>

            <StaggeredCardGrid
              className={cn(
                'grid grid-cols-1 gap-4 sm:gap-5',
                partner.highlightsColumns === 2
                  ? 'mx-auto max-w-4xl sm:grid-cols-2'
                  : 'sm:grid-cols-2 lg:grid-cols-4',
              )}
            >
              {partner.highlights.map((highlight) => (
                <StaggeredCard
                  key={highlight}
                  className={cn(
                    'glass-intelligence flex min-h-[5.5rem] flex-col justify-center p-5 sm:min-h-[6rem] sm:p-6',
                    partner.highlightsColumns === 2
                      ? 'partner-amenity-card items-center text-center'
                      : 'items-start sm:min-h-[9rem] sm:p-7',
                  )}
                >
                  {partner.highlightsColumns === 2 ? (
                    <p className="font-body text-sm leading-relaxed text-ivory sm:text-[0.9375rem]">
                      {highlight}
                    </p>
                  ) : (
                    <>
                      <div className="section-heading-divider mb-4 h-[2px] w-8 opacity-60" />
                      <p className="font-body text-sm leading-relaxed text-ivory sm:text-[0.9375rem]">
                        {highlight}
                      </p>
                    </>
                  )}
                </StaggeredCard>
              ))}
            </StaggeredCardGrid>
          </div>
        </section>
      </SectionReveal>

      {partner.gallery && <PartnerGallery gallery={partner.gallery} />}

      <SectionReveal>
        <section className="section-padding relative bg-brand-bg">
          <div className="container-site">
            <div className="final-cta__well mx-auto max-w-3xl px-6 py-14 text-center sm:px-10 sm:py-16 md:px-14 md:py-20">
              <h2 className={`${SECTION_HEADING_CLASS} mb-6`}>Request Advisory Access</h2>
              <div className="section-heading-divider mx-auto mb-8 h-[2px] w-[100px]" />
              <p className={`${SECTION_LEAD_CLASS} mx-auto mb-10 max-w-2xl`}>
                Connect with our team for detailed project briefs, availability, and private consultation
                for {partner.name}.
              </p>
              <LuxuryButton href="/#contact" variant="primary" glow className="w-full sm:w-auto sm:min-w-[280px]">
                {CTA_SCHEDULE_CONSULTATION}
              </LuxuryButton>
            </div>
          </div>
        </section>
      </SectionReveal>

      <Footer />
    </div>
  );
}
