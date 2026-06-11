import {
  forwardRef,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type RefObject,
} from 'react';
import type { LucideIcon } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

export interface FeatureItem {
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
}

export interface ScrollCarouselProps {
  features: FeatureItem[];
  className?: string;
  maxScrollHeight?: number;
}

const useFeatureAnimations = (
  containerRef: RefObject<HTMLDivElement | null>,
  scrollContainerRef: RefObject<HTMLDivElement | null>,
  scrollContainerRef2: RefObject<HTMLDivElement | null>,
  progressBarRef: RefObject<HTMLDivElement | null>,
  cardRefs: MutableRefObject<HTMLDivElement[]>,
  cardRefs2: MutableRefObject<HTMLDivElement[]>,
  isDesktop: boolean,
  maxScrollHeight?: number,
  featureCount = 0,
) => {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (isDesktop) {
        const scrollWidth1 = scrollContainerRef.current?.scrollWidth || 0;
        const scrollWidth2 = scrollContainerRef2.current?.scrollWidth || 0;
        const containerWidth = containerRef.current?.offsetWidth || 0;
        const cardWidth = cardRefs.current[0]?.offsetWidth || 0;
        const viewportOffset = (containerWidth - cardWidth) / 2;

        const finalOffset1 = scrollWidth1 - containerWidth + viewportOffset;
        const finalOffset2 = scrollWidth2 - containerWidth + viewportOffset;
        const scrollDistance = maxScrollHeight || finalOffset1;

        if (scrollContainerRef2.current) {
          gsap.set(scrollContainerRef2.current, {
            x: -finalOffset2 + viewportOffset * 2,
          });
        }

        gsap
          .timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top top',
              end: () => `+=${scrollDistance}`,
              scrub: 1,
              pin: true,
            },
          })
          .fromTo(
            scrollContainerRef.current,
            { x: viewportOffset },
            { x: -finalOffset1 + viewportOffset, ease: 'none' },
          );

        if (scrollContainerRef2.current) {
          gsap
            .timeline({
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: () => `+=${scrollDistance}`,
                scrub: 1,
              },
            })
            .to(scrollContainerRef2.current, { x: viewportOffset, ease: 'none' });
        }

        if (progressBarRef.current) {
          gsap.to(progressBarRef.current, {
            width: '100%',
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top top',
              end: () => `+=${scrollDistance}`,
              scrub: true,
            },
          });
        }
      } else {
        const allCards = [...cardRefs.current, ...cardRefs2.current].filter(Boolean);
        const slideOffset = window.innerWidth < 768 ? 48 : 200;
        allCards.forEach((card, index) => {
          gsap.fromTo(
            card,
            {
              opacity: 0,
              x: index % 2 === 0 ? -slideOffset : slideOffset,
            },
            {
              opacity: 1,
              x: 0,
              duration: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none none',
                once: true,
              },
            },
          );
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [isDesktop, maxScrollHeight, featureCount]);
};

export const ScrollCarousel = forwardRef<HTMLDivElement, ScrollCarouselProps>(
  ({ features, className, maxScrollHeight }, ref) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const scrollContainerRef2 = useRef<HTMLDivElement>(null);
    const progressBarRef = useRef<HTMLDivElement>(null);
    const cardRefs = useRef<HTMLDivElement[]>([]);
    const cardRefs2 = useRef<HTMLDivElement[]>([]);
    const [isDesktop, setIsDesktop] = useState(false);

    const features2 = useMemo(
      () => [...features].reverse(),
      [features],
    );

    useEffect(() => {
      const checkDesktop = () => {
        setIsDesktop(window.matchMedia('(min-width: 768px)').matches);
      };
      checkDesktop();
      window.addEventListener('resize', checkDesktop);
      return () => window.removeEventListener('resize', checkDesktop);
    }, []);

    useFeatureAnimations(
      containerRef,
      scrollContainerRef,
      scrollContainerRef2,
      progressBarRef,
      cardRefs,
      cardRefs2,
      isDesktop,
      maxScrollHeight,
      features.length,
    );

    const renderFeatureCards = (
      featureSet: FeatureItem[],
      refs: MutableRefObject<HTMLDivElement[]>,
      keyPrefix: string,
    ) =>
      featureSet.map((feature, index) => {
        const Icon = feature.icon;
        return (
          <div
            key={`${keyPrefix}-${feature.title}-${index}`}
            ref={(el) => {
              if (el) refs.current[index] = el;
            }}
            className="feature-card group relative z-10 mx-auto flex h-[50vh] min-h-[280px] w-full max-w-[min(100%,420px)] flex-shrink-0 gap-4 transition-all duration-300 ease-in-out sm:h-[55vh] sm:min-h-[320px] md:mx-0 md:h-[65vh] md:w-[min(70vw,560px)] md:max-w-none"
          >
            <div
              className={cn(
                'relative my-4 flex h-full w-full items-center justify-center rounded-3xl border border-white/10 p-4 backdrop-blur-lg transition-all duration-300 lg:p-8',
                'group-hover:scale-[1.02]',
              )}
            >
              <img
                src={feature.image}
                alt={feature.title}
                className="absolute inset-0 z-[-1] h-full w-full rounded-3xl object-cover"
              />
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-4 z-10 flex w-full flex-col items-center px-4 text-center">
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-accent-gold/30 bg-black/40 backdrop-blur-sm">
                  <Icon className="h-5 w-5 text-accent-gold" aria-hidden />
                </div>
                <h3 className="mb-1 text-xl font-bold text-white transition-all duration-300 md:text-2xl">
                  {feature.title}
                </h3>
                <p className="mb-2 max-w-xs text-xs text-white/60 opacity-90">
                  {feature.description}
                </p>
              </div>
              <div className="pointer-events-none absolute inset-0 rounded-3xl transition-all duration-300 group-hover:bg-black/10" />
            </div>
          </div>
        );
      });

    return (
      <section
        className={cn('relative overflow-hidden bg-transparent text-white', className)}
        ref={ref}
      >
        <div
          ref={containerRef}
          className="relative z-10 flex flex-col gap-0 overflow-hidden py-10 sm:py-14 md:flex md:h-screen md:flex-col md:py-20 lg:[mask-image:linear-gradient(to_right,transparent_0,black_5%,black_95%,transparent_100%)]"
        >
          <div
            ref={scrollContainerRef}
            className="flex w-full flex-col items-center justify-center gap-10 px-4 sm:gap-12 sm:px-6 md:h-full md:flex-row md:gap-8 md:px-0"
          >
            {renderFeatureCards(features, cardRefs, 'row1')}
          </div>

          <div
            ref={scrollContainerRef2}
            className="hidden flex-col items-center gap-8 px-6 xl:flex xl:flex-row xl:px-0"
          >
            {renderFeatureCards(features2, cardRefs2, 'row2')}
          </div>

          {isDesktop && (
            <div className="absolute bottom-10 left-1/2 z-50 h-2 w-64 -translate-x-1/2 overflow-hidden rounded-full bg-white/20">
              <div
                ref={progressBarRef}
                className="relative h-full overflow-hidden rounded-full transition-all duration-100"
                style={{ width: '0%' }}
              >
                <div className="animated-water-gold absolute inset-0" />
              </div>
            </div>
          )}
        </div>
      </section>
    );
  },
);

ScrollCarousel.displayName = 'ScrollCarousel';

export default ScrollCarousel;
