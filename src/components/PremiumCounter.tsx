import { useEffect } from 'react';
import { useCounter } from '../hooks/useScrollAnimation';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { METRIC_ANIMATION_DURATION } from '../lib/metricAnimation';
import { cn } from '../lib/utils';

interface PremiumCounterProps {
  value: number;
  isVisible: boolean;
  className?: string;
  format?: (value: number) => string;
  onComplete?: () => void;
  duration?: number;
}

export default function PremiumCounter({
  value,
  isVisible,
  className,
  format = (n) => n.toLocaleString(),
  onComplete,
  duration = METRIC_ANIMATION_DURATION,
}: PremiumCounterProps) {
  const reducedMotion = useReducedMotion();
  const resolvedDuration = reducedMotion ? 0 : duration;
  const { count, isComplete } = useCounter(value, resolvedDuration, isVisible);

  useEffect(() => {
    if (isComplete) onComplete?.();
  }, [isComplete, onComplete]);

  const displayValue = reducedMotion && isVisible ? value : count;

  return (
    <span className={cn('premium-counter tabular-nums', className)}>
      {format(displayValue)}
    </span>
  );
}
