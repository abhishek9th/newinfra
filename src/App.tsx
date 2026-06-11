import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import CursorSpotlight from './components/CursorSpotlight';
import FloatingParticles from './components/FloatingParticles';
import LuxuryLoader from './components/LuxuryLoader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SectionReveal from './components/SectionReveal';
import About from './components/About';
import TrustMetrics from './components/TrustMetrics';
import WhySmartInfra from './components/WhySmartInfra';
import Services from './components/Services';
import NRIServices from './components/NRIServices';
import Audience from './components/Audience';
import MarketIntelligence from './components/MarketIntelligence';
import FeaturedInventory from './components/FeaturedInventory';
import InvestmentOpportunities from './components/InvestmentOpportunities';
import Partners from './components/Partners';
import Philosophy from './components/Philosophy';
import Testimonials from './components/Testimonials';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import { LUXURY_EASE } from './lib/motion';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const handleLoadComplete = useCallback(() => setIsLoading(false), []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <LuxuryLoader key="luxury-loader" onComplete={handleLoadComplete} />}
      </AnimatePresence>

      <div className="bg-navy text-ivory overflow-x-hidden">
        <FloatingParticles />
        <CursorSpotlight />

        <motion.div
          className="relative z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoading ? 0 : 1 }}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
        >
          <Navbar />
          <Hero />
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
            <FeaturedInventory />
          </SectionReveal>
          <SectionReveal>
            <InvestmentOpportunities />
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
        </motion.div>
      </div>
    </>
  );
}

export default App;
