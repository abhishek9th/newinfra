import { cn } from '../lib/utils';
import {
  AnimatedSectionDescription,
  AnimatedSectionHeading,
  AnimatedSectionLabel,
  AnimatedSectionUnderline,
} from './AnimatedSectionHeading';

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export default function SectionHeader({
  label,
  title,
  description,
  align = 'center',
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'mb-14 sm:mb-20',
        align === 'center' && 'text-center',
        className,
      )}
    >
      {label && <AnimatedSectionLabel>{label}</AnimatedSectionLabel>}
      <AnimatedSectionHeading title={title} />
      <AnimatedSectionUnderline align={align} />
      {description && (
        <AnimatedSectionDescription
          className={cn(
            'font-body mt-6 max-w-2xl text-base leading-relaxed text-platinum/70 sm:text-lg',
            align === 'center' && 'mx-auto',
          )}
        >
          {description}
        </AnimatedSectionDescription>
      )}
    </div>
  );
}
