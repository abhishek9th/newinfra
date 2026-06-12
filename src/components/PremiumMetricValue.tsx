import { useEffect } from 'react';
import { useCounter } from '../hooks/useScrollAnimation';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { METRIC_ANIMATION_DURATION } from '../lib/metricAnimation';
import { cn } from '../lib/utils';
import MetricGoldLine from './MetricGoldLine';

interface PremiumMetricValueProps {
  value: number;
  suffix: string;
  isVisible: boolean;
  onComplete?: () => void;
  format?: (value: number) => string;
  valueClassName?: string;
  suffixClassName?: string;
  lineClassName?: string;
  showLine?: boolean;
}

export default function PremiumMetricValue({
  value,
  suffix,
  isVisible,
  onComplete,
  format = (n) => n.toLocaleString(),
  valueClassName,
  suffixClassName,
  lineClassName,
  showLine = true,
}: PremiumMetricValueProps) {
  const reducedMotion = useReducedMotion();
  const duration = reducedMotion ? 0 : METRIC_ANIMATION_DURATION;
  const { count, isComplete } = useCounter(value, duration, isVisible);

  useEffect(() => {
    if (isComplete) onComplete?.();
  }, [isComplete, onComplete]);

  const displayValue = reducedMotion && isVisible ? value : count;

  return (
    <div className="premium-metric-value flex flex-col items-center">
      <p className="font-display leading-none tracking-tight text-ivory">
        <span className={cn('premium-counter tabular-nums', valueClassName)}>
          {format(displayValue)}
        </span>
        <span className={suffixClassName}>{suffix}</span>
      </p>
      {showLine && (
        <MetricGoldLine
          isActive={isVisible && !reducedMotion}
          isInstant={reducedMotion && isVisible}
          className={lineClassName}
        />
      )}
    </div>
  );
}
