import { useCounter } from '../hooks/useScrollAnimation';
import { cn } from '../lib/utils';

interface PremiumCounterProps {
  value: number;
  isVisible: boolean;
  className?: string;
  format?: (value: number) => string;
}

export default function PremiumCounter({
  value,
  isVisible,
  className,
  format = (n) => n.toLocaleString(),
}: PremiumCounterProps) {
  const { count, isComplete } = useCounter(value, undefined, isVisible);

  return (
    <span
      className={cn(
        'premium-counter tabular-nums',
        isComplete && 'premium-counter--complete',
        className,
      )}
    >
      {format(count)}
    </span>
  );
}
