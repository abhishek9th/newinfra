import {
  Bed,
  ChefHat,
  Dumbbell,
  Sofa,
  UtensilsCrossed,
  Wine,
} from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ScrollCarousel } from './ScrollCarousel';
import type { FeatureItem } from './ScrollCarousel';
import { ScrollReveal } from './ScrollReveal';

const residenceFeatures: FeatureItem[] = [
  {
    icon: UtensilsCrossed,
    title: 'Banquet Hall',
    description: 'Grand celebrations in an elegant setting',
    image: '/images/residence/banquet.png',
  },
  {
    icon: Dumbbell,
    title: 'Fitness Center',
    description: 'State-of-the-art wellness facilities',
    image: '/images/residence/gym.png',
  },
  {
    icon: Bed,
    title: 'Master Bedroom',
    description: 'Italian marble & 10-foot ceilings',
    image: '/images/residence/bedroom.png',
  },
  {
    icon: Sofa,
    title: 'Living Room',
    description: 'Designer interiors with river views',
    image: '/images/residence/living-room.png',
  },
  {
    icon: ChefHat,
    title: 'Modular Kitchen',
    description: 'Premium finishes & smart integration',
    image: '/images/residence/kitchen.png',
  },
  {
    icon: Wine,
    title: 'Dining Space',
    description: 'Wine cellar & crystal-lit ambience',
    image: '/images/residence/dining-1.png',
  },
  {
    icon: UtensilsCrossed,
    title: 'Premium Dining',
    description: 'Marble flooring & panoramic views',
    image: '/images/residence/dining-2.png',
  },
];

export default function ResidenceFeatures() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="features" className="relative bg-black">
      <div className="grid lg:grid-cols-2 lg:min-h-[700px] overflow-hidden">
        <div className="relative h-[55vh] min-h-[320px] sm:h-[60vh] lg:h-auto lg:min-h-[700px]">
          <img
            src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop"
            alt="Luxury interior"
            className="absolute inset-0 w-full h-full object-cover object-center"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/80 lg:block hidden" />
          <div className="absolute inset-0 bg-black/50 lg:hidden" />
        </div>

        <div
          ref={ref}
          className="relative flex items-center bg-black section-padding"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(212,175,55,0.05),transparent_60%)]" />
          <div className="relative">
            <div className="mb-1 flex flex-wrap items-baseline gap-x-1">
              <ScrollReveal
                as="h2"
                size="lg"
                align="left"
                variant="default"
                containerClassName="my-0 inline-block"
                textClassName="font-display text-2xl font-bold leading-tight gold-gradient-text sm:text-3xl md:text-4xl lg:text-5xl"
                enableBlur
                baseRotation={0}
                staggerDelay={0.04}
                threshold={0.35}
              >
                10 Foot Ceilings,
              </ScrollReveal>
              <ScrollReveal
                as="h2"
                size="lg"
                align="left"
                variant="default"
                containerClassName="my-0 inline-block"
                textClassName="font-display text-2xl font-bold leading-tight sm:text-3xl md:text-4xl lg:text-5xl"
                enableBlur
                baseRotation={0}
                staggerDelay={0.04}
                threshold={0.35}
              >
                Vastu Perfect Layouts,
              </ScrollReveal>
            </div>

            <ScrollReveal
              as="h2"
              size="lg"
              align="left"
              variant="default"
              containerClassName="mb-6"
              textClassName="font-display text-2xl font-bold leading-tight gold-gradient-text sm:text-3xl md:text-4xl lg:text-5xl"
              enableBlur
              baseRotation={0}
              staggerDelay={0.05}
              threshold={0.35}
            >
              Gomti Riverfront Views.
            </ScrollReveal>

            <ScrollReveal
              size="md"
              align="left"
              variant="muted"
              containerClassName="mb-8 max-w-lg"
              textClassName="font-normal font-body text-base md:text-lg leading-relaxed"
              enableBlur
              baseRotation={0}
              staggerDelay={0.025}
              threshold={0.3}
              blurStrength={3}
            >
              Each residence is engineered to be light, air, and naturally in their best setting — elevated 10-foot ceilings, precision Vastu-aligned layouts, premium Italian marble flooring, and unobstructed Gomti riverfront views that transform everyday moments into extraordinary experiences.
            </ScrollReveal>

            <div
              className={`grid grid-cols-1 gap-3 transition-all duration-700 delay-400 min-[400px]:grid-cols-2 sm:gap-4 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {[
                '10-Foot Ceilings',
                'Vastu-Perfect Layouts',
                'Gomti Riverfront Views',
                'Smart Home Integration',
                'Italian Marble Flooring',
                'VRV Air Conditioning',
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent-gold" />
                  <span className="text-white/70 text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative mt-10 border-t border-white/5 bg-black sm:mt-16 md:mt-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.04),transparent_70%)]" />
        <ScrollCarousel features={residenceFeatures} className="bg-black" />
      </div>
    </section>
  );
}
