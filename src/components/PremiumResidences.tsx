import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Home, BookOpen, Users2, Paintbrush, Gem } from 'lucide-react';

const residenceFeatures = [
  { icon: Home, title: 'Grand 4 BHK + Study + SQ', desc: '4,341 sq.ft & 4,371 sq.ft — premier configurations with endless luxury space' },
  { icon: BookOpen, title: 'Jaquar Builder Bathrooms', desc: 'Premium sanitaryware and fixtures — luxury designed for everyday indulgence' },
  { icon: Paintbrush, title: 'Boss Kitchen with Full Modular', desc: 'Chef-grade modular kitchens with premium countertops and integrated appliances' },
  { icon: Users2, title: 'Dedicated Servant Quarter', desc: 'Separate servant quarter with independent access for complete privacy' },
  { icon: Gem, title: 'Premium European Fittings', desc: 'Imported fittings, Italian marble, VRV AC, and designer lighting throughout' },
];

export default function PremiumResidences() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="residences" className="section-padding bg-black relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(212,175,55,0.04),transparent_60%)]" />

      <div ref={ref} className="relative max-w-6xl mx-auto">
        <div className="mb-10 text-center sm:mb-16">
          <div
            className={`inline-block px-4 py-1.5 border border-accent-gold/30 rounded-full mb-6 transition-all duration-700 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="text-xs tracking-[0.15em] uppercase text-accent-gold">
              Premium Living
            </span>
          </div>
          <h2
            className={`font-display text-2xl font-bold text-white text-balance mb-4 transition-all duration-700 delay-200 sm:text-3xl md:text-4xl lg:text-5xl ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Unrivaled <span className="gold-gradient-text">4 BHK Residences</span>
          </h2>
          <p
            className={`max-w-2xl mx-auto text-white/50 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Each of the ultra-premium apartments spans a light 4,341 sq.ft of meticulously planned living space.
            The layout features an unmatched configuration for grand family living.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {residenceFeatures.map((feature, i) => (
            <div
              key={i}
              className={`glass-card-gold p-6 rounded-2xl hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(212,175,55,0.1)] transition-all duration-500 group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${400 + i * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-accent-gold/10 flex items-center justify-center mb-4 group-hover:bg-accent-gold/20 transition-colors">
                <feature.icon className="w-6 h-6 text-accent-gold" />
              </div>
              <h4 className="text-white font-semibold mb-2">{feature.title}</h4>
              <p className="text-white/40 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
