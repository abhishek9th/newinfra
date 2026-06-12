import { cn } from '../lib/utils';

interface MetricGoldLineProps {
  isActive: boolean;
  isInstant?: boolean;
  className?: string;
}

export default function MetricGoldLine({ isActive, isInstant, className }: MetricGoldLineProps) {
  return (
    <div
      className={cn(
        'metric-gold-line mx-auto',
        isActive && 'metric-gold-line--active',
        isInstant && 'metric-gold-line--instant',
        className,
      )}
      aria-hidden="true"
    />
  );
}
