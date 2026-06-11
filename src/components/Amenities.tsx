import { useScrollAnimation } from '../hooks/useScrollAnimation';
import {
  Waves,
  Building2,
  Dumbbell,
  TreePine,
  Theater,
  Trophy,
  Dog,
  Music,
} from 'lucide-react';

const amenities = [
  { icon: Building2, title: 'Club One Clubhouse', desc: '12,000+ Sq.Ft premium clubhouse with world-class facilities' },
  { icon: Waves, title: 'Olympic Length Swimming Pool', desc: 'Temperature-controlled infinity pool with poolside lounge' },
  { icon: Dumbbell, title: '5000 Sq Ft Gymnasium', desc: 'State-of-the-art fitness center with personal training' },
  { icon: Trophy, title: 'Indoor Sports Complex', desc: 'Multi-sport arena including badminton, squash, and table tennis' },
  { icon: TreePine, title: '400m Jogging Track & Pet Park', desc: 'Dedicated jogging paths with soft-surface tracking and pet zones' },
  { icon: Theater, title: 'Rooftop Amphitheatre & Event Lawn', desc: 'Open-air entertainment and celebration spaces with city views' },
  { icon: Dog, title: 'Pet-Friendly Zones', desc: 'Dedicated spaces designed for your four-legged family members' },
  { icon: Music, title: 'Party Hall & Banquet', desc: 'Grand celebration spaces for memorable gatherings and events' },
];

export default function Amenities() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="amenities" className="section-padding bg-gradient-to-b from-black via-neutral-950 to-black relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.03),transparent_60%)]" />

      <div ref={ref} className="relative max-w-6xl mx-auto">
        <div className="mb-10 text-center sm:mb-16">
          <div
            className={`inline-block px-4 py-1.5 border border-accent-gold/30 rounded-full mb-6 transition-all duration-700 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="text-xs tracking-[0.15em] uppercase text-accent-gold">
              Lifestyle
            </span>
          </div>
          <h2
            className={`font-display text-2xl font-bold text-white text-balance mb-4 transition-all duration-700 delay-200 sm:text-3xl md:text-4xl lg:text-5xl ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            A World of <span className="gold-gradient-text">26+ Lifestyle Features</span>
          </h2>
          <p
            className={`max-w-2xl mx-auto text-white/50 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Step into a world of Club-class luxury with the most exclusive benchmark level of luxury amenities,
            designed to elevate every moment of your life.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {amenities.map((amenity, i) => (
            <div
              key={i}
              className={`glass-card p-5 rounded-xl text-center hover:border-accent-gold/20 hover:-translate-y-1 transition-all duration-500 group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${300 + i * 80}ms` }}
            >
              <div className="w-12 h-12 mx-auto rounded-full bg-accent-gold/10 flex items-center justify-center mb-3 group-hover:bg-accent-gold/20 group-hover:shadow-[0_0_15px_rgba(212,175,55,0.2)] transition-all duration-300">
                <amenity.icon className="w-5 h-5 text-accent-gold" />
              </div>
              <h4 className="text-white text-sm font-medium mb-1">{amenity.title}</h4>
              <p className="text-white/35 text-xs leading-relaxed">{amenity.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
