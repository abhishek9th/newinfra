import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function GreenLiving() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="relative min-h-[480px] overflow-hidden sm:min-h-[560px] lg:min-h-[600px]">
      <img
        src="https://images.pexels.com/photos/1308940/pexels-photo-1308940.jpeg?auto=compress&cs=tinysrgb&w=1920&h=800&fit=crop"
        alt="Green landscaping"
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/50" />

      <div ref={ref} className="relative flex min-h-[480px] items-center section-padding sm:min-h-[560px] lg:min-h-[600px]">
        <div className="w-full max-w-2xl">
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="inline-block px-4 py-1.5 border border-accent-green/30 rounded-full mb-6">
              <span className="text-xs tracking-[0.15em] uppercase text-accent-green/80">
                Eco Living
              </span>
            </div>

            <h2 className="font-display text-2xl font-bold leading-tight text-white text-balance mb-6 sm:text-3xl md:text-4xl lg:text-5xl">
              <span className="green-gradient-text">3.2 Acres</span> of Curated Green,{' '}
              <span className="text-white/90">40% Open Space, Zero Concrete Corridors</span>
            </h2>

            <p className="text-white/50 leading-relaxed mb-8 max-w-lg">
              Immerse yourself in a sanctuary of green. Every pathway is landscaped,
              every corner breathes fresh air. With over 40% open space and absolutely
              zero concrete corridors, this is luxury that lives and breathes nature.
            </p>

            <div className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:gap-4">
              {[
                'Landscaped Gardens',
                'Aromatic Plant Trails',
                'Meditation Zones',
                'Rainwater Harvesting',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-accent-green/70" />
                  <span className="text-white/70 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
