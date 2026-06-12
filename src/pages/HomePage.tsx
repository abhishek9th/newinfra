import { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import CinematicEntrance from '../components/CinematicEntrance';
import CursorSpotlight from '../components/CursorSpotlight';
import FloatingParticles from '../components/FloatingParticles';
import GoldReflections from '../components/GoldReflections';
import ScrollProgressLine from '../components/ScrollProgressLine';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import SectionReveal from '../components/SectionReveal';
import About from '../components/About';
import TrustMetrics from '../components/TrustMetrics';
import WhySmartInfra from '../components/WhySmartInfra';
import Services from '../components/Services';
import NRIServices from '../components/NRIServices';
import Audience from '../components/Audience';
import MarketIntelligence from '../components/MarketIntelligence';
import InvestmentOpportunities from '../components/InvestmentOpportunities';
import LuxuryVisualBreak from '../components/LuxuryVisualBreak';
import Partners from '../components/Partners';
import Philosophy from '../components/Philosophy';
import Testimonials from '../components/Testimonials';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';
import { LUXURY_EASE } from '../lib/motion';

export default function HomePage() {
  const location = useLocation();

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [showEntrance, setShowEntrance] = useState(!prefersReducedMotion);
  const [entranceComplete, setEntranceComplete] = useState(prefersReducedMotion);

  const handleEntranceExitStart = useCallback(() => setEntranceComplete(true), []);
  const handleEntranceDone = useCallback(() => setShowEntrance(false), []);

  useEffect(() => {
    if (!entranceComplete || !location.hash) return;

    const id = location.hash.replace('#', '');
    const scrollToTarget = () => {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const timer = window.setTimeout(scrollToTarget, 120);
    return () => window.clearTimeout(timer);
  }, [entranceComplete, location.hash]);

  return (
    <>
      <AnimatePresence>
        {showEntrance && (
          <CinematicEntrance
            key="cinematic-entrance"
            onExitStart={handleEntranceExitStart}
            onComplete={handleEntranceDone}
          />
        )}
      </AnimatePresence>

      <div className="overflow-x-hidden bg-brand-bg text-ivory">
        {entranceComplete && (
          <>
            <GoldReflections />
            <ScrollProgressLine />
            <FloatingParticles />
            <CursorSpotlight />
          </>
        )}

        <motion.div
          className="relative z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
        >
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: entranceComplete ? 1 : 0, y: entranceComplete ? 0 : -8 }}
            transition={{ duration: 0.85, delay: entranceComplete ? 0.15 : 0, ease: LUXURY_EASE }}
          >
            <Navbar />
          </motion.div>

          <Hero introComplete={entranceComplete} />

          {entranceComplete && (
            <>
              <SectionReveal>
                <About />
              </SectionReveal>
              <SectionReveal>
                <TrustMetrics />
              </SectionReveal>
              <SectionReveal>
                <WhySmartInfra />
              </SectionReveal>
              <SectionReveal>
                <Services />
              </SectionReveal>
              <SectionReveal>
                <NRIServices />
              </SectionReveal>
              <SectionReveal>
                <Audience />
              </SectionReveal>
              <SectionReveal>
                <MarketIntelligence />
              </SectionReveal>
              <SectionReveal>
                <InvestmentOpportunities />
              </SectionReveal>
              <SectionReveal>
                <LuxuryVisualBreak />
              </SectionReveal>
              <SectionReveal>
                <Testimonials />
              </SectionReveal>
              <SectionReveal>
                <Partners />
              </SectionReveal>
              <SectionReveal>
                <Philosophy />
              </SectionReveal>
              <SectionReveal>
                <FinalCTA />
              </SectionReveal>
              <Footer />
            </>
          )}
        </motion.div>
      </div>
    </>
  );
}
