import { useScrollAnimation, useCounter } from '../hooks/useScrollAnimation';
import { Shield, Award, Clock, Building } from 'lucide-react';

const credentials = [
  { icon: Shield, value: 'RERA Registered', desc: 'Fully compliant and registered under UP RERA for complete transparency' },
  { icon: Clock, value: '30+ Years, 80 Projects', desc: 'Shalimar Group — a legacy of delivering premium residences across India' },
  { icon: Award, value: 'ISO 9001:2015 Certified', desc: 'International quality standards maintained across every project phase' },
  { icon: Building, value: '15,000+ Families', desc: 'Trusted by thousands of families who call Shalimar home' },
];

export default function TrustQuality() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding bg-gradient-to-b from-black via-neutral-950 to-black relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(212,175,55,0.04),transparent_60%)]" />

      <div ref={ref} className="relative max-w-6xl mx-auto">
        <div className="mb-10 text-center sm:mb-16">
          <div
            className={`inline-block px-4 py-1.5 border border-accent-gold/30 rounded-full mb-6 transition-all duration-700 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="text-xs tracking-[0.15em] uppercase text-accent-gold">
              Trust & Legacy
            </span>
          </div>
          <h2
            className={`font-display text-2xl font-bold text-white text-balance mb-4 transition-all duration-700 delay-200 sm:text-3xl md:text-4xl lg:text-5xl ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Our Commitment to <span className="gold-gradient-text">Quality</span>
          </h2>
          <p
            className={`max-w-2xl mx-auto text-white/50 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Backed by 3 decades of excellence in real estate development — Shalimar Group delivers
            a tradition of precision, premium architecture, and lasting value.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {credentials.map((cred, i) => (
            <div
              key={i}
              className={`glass-card-gold p-6 rounded-2xl text-center hover:-translate-y-2 transition-all duration-500 group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${400 + i * 120}ms` }}
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-accent-gold/10 flex items-center justify-center mb-4 group-hover:bg-accent-gold/20 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.2)] transition-all duration-300">
                <cred.icon className="w-6 h-6 text-accent-gold" />
              </div>
              <p className="text-white font-semibold text-sm mb-2">{cred.value}</p>
              <p className="text-white/40 text-xs leading-relaxed">{cred.desc}</p>
            </div>
          ))}
        </div>

        <div
          className={`mt-12 glass-card p-6 rounded-xl text-center transition-all duration-700 delay-700 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <p className="text-white/50 text-sm">
            <span className="text-accent-gold font-medium">Structural design</span> by Registered certified engineers.
            Seismic Zone-II compliant. Every unit independently tested for quality standards by certified agencies.
          </p>
        </div>
      </div>
    </section>
  );
}
