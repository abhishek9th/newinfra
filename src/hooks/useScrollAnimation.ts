import { useEffect, useRef, useState } from 'react';
import { METRIC_ANIMATION_DURATION } from '../lib/metricAnimation';

export const PREMIUM_COUNTER_DURATION = METRIC_ANIMATION_DURATION;

export function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export function useScrollAnimation(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

export function useCounter(
  end: number,
  duration = PREMIUM_COUNTER_DURATION,
  isVisible = false,
) {
  const [count, setCount] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (!isVisible) return;

    if (duration <= 0) {
      setCount(end);
      setIsComplete(true);
      return;
    }

    let startTime: number | null = null;
    let animationFrame: number;
    setIsComplete(false);
    setCount(0);

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = easeOutCubic(progress);
      const next = progress < 1 ? Math.round(eased * end) : end;

      setCount(next);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setIsComplete(true);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, isVisible]);

  return { count, isComplete };
}
