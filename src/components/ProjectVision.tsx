import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Building, Compass, Landmark, TreePine } from 'lucide-react';

const features = [
  { icon: Building, title: 'Solo Hi-Rise Tower, 20+ Storeys', desc: 'Stands tall as the only premium high-rise in this corridor with panoramic views' },
  { icon: Compass, title: '3 Entrances: Tri-Level Gardens', desc: 'Multi-level garden experience with dedicated zones for relaxation and activity' },
  { icon: Landmark, title: 'Rooftop Sky Lounge', desc: 'Exclusive sky lounge offering 360-degree city views and premium entertaining space' },
  { icon: TreePine, title: '3.2 Acres Curated Greens', desc: 'Over 40% open space with zero concrete corridors and lush landscaping' },
];

export default function ProjectVision() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding bg-gradient-to-b from-black via-neutral-950 to-black relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-gold/5 rounded-full blur-[120px]" />

      <div ref={ref} className="relative max-w-6xl mx-auto">
        <div className="mb-10 text-center sm:mb-16">
          <div
            className={`inline-block px-4 py-1.5 border border-accent-gold/30 rounded-full mb-6 transition-all duration-700 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="text-xs tracking-[0.15em] uppercase text-accent-gold">
              The Vision
            </span>
          </div>
          <h2
            className={`font-display text-2xl font-bold text-white text-balance mb-4 transition-all duration-700 delay-200 sm:text-3xl md:text-4xl lg:text-5xl ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            The Vision of <span className="gold-gradient-text">Excellence</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div
            className={`space-y-6 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            {features.map((feature, i) => (
              <div
                key={i}
                className="flex gap-4 group glass-card p-5 rounded-xl hover:border-accent-gold/20 transition-all duration-300"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent-gold/10 flex items-center justify-center group-hover:bg-accent-gold/20 transition-colors">
                  <feature.icon className="w-5 h-5 text-accent-gold" />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">{feature.title}</h4>
                  <p className="text-white/40 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div
            className={`transition-all duration-700 delay-500 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-br from-accent-gold/20 to-transparent rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <img
                src="https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"
                alt="Luxury tower"
                className="relative h-[280px] w-full rounded-2xl object-cover shadow-2xl transition-transform duration-500 group-hover:scale-[1.02] sm:h-[380px] lg:h-[500px]"
                loading="lazy"
              />
              <div className="absolute bottom-6 left-6 right-6 glass-card-gold p-4 rounded-xl">
                <p className="text-accent-gold text-sm font-medium">Shalimar Valencia Towers</p>
                <p className="text-white/60 text-xs mt-1">Gomti Nagar Extension, Lucknow</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
