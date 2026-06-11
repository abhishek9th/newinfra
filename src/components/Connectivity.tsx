import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Plane, Train, ShoppingBag, MapPin } from 'lucide-react';

const connections = [
  { icon: Plane, time: '2 Hrs', label: 'Minutes from', place: 'Lucknow Airport' },
  { icon: Train, time: '1.2 Km', label: 'Distance from', place: 'Lucknow Metro' },
  { icon: ShoppingBag, time: '1 Km', label: 'Walking to', place: 'Ekana Sports City' },
  { icon: MapPin, time: '5 Min', label: 'Drive to', place: 'Shaheed Path' },
];

export default function Connectivity() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="connectivity" className="section-padding bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(0,200,0,0.03),transparent_50%)]" />

      <div ref={ref} className="relative max-w-6xl mx-auto">
        <div className="mb-10 text-center sm:mb-16">
          <div
            className={`inline-block px-4 py-1.5 border border-accent-gold/30 rounded-full mb-6 transition-all duration-700 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="text-xs tracking-[0.15em] uppercase text-accent-gold">
              Location Advantage
            </span>
          </div>
          <h2
            className={`font-display text-2xl font-bold text-white text-balance mb-4 transition-all duration-700 delay-200 sm:text-3xl md:text-4xl lg:text-5xl ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Strategic <span className="gold-gradient-text">Connectivity</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div
            className={`transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="glass-card-gold rounded-2xl p-5 sm:p-8">
              <h3 className="font-display text-xl font-bold text-white mb-4 sm:text-2xl">
                Everything Within Reach
              </h3>
              <p className="text-white/50 text-sm leading-relaxed mb-6">
                Strategically located in Gomti Nagar Extension on the Lucknow-Sultanpur Expressway,
                this address offers seamless connectivity to the city's most important landmarks while
                ensuring the tranquility of riverfront living.
              </p>
              <div className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:gap-4">
                {connections.map((conn, i) => (
                  <div
                    key={i}
                    className="bg-black/50 p-4 rounded-xl border border-white/5 hover:border-accent-gold/20 transition-colors"
                  >
                    <conn.icon className="w-5 h-5 text-accent-gold mb-2" />
                    <p className="text-white font-bold text-lg">{conn.time}</p>
                    <p className="text-white/40 text-xs">{conn.label}</p>
                    <p className="text-white/60 text-sm font-medium">{conn.place}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            className={`transition-all duration-700 delay-500 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="relative group">
              <img
                src="https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="City connectivity"
                className="h-[260px] w-full rounded-2xl object-cover shadow-2xl transition-transform duration-500 group-hover:scale-[1.02] sm:h-[340px] lg:h-[450px]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-2xl" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-white font-display text-xl font-bold">Gomti Nagar Extension</p>
                <p className="text-white/60 text-sm">Lucknow's fastest growing luxury corridor</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
