import { cn } from '../lib/utils';
import {
  AnimatedSectionDescription,
  AnimatedSectionHeading,
  AnimatedSectionUnderline,
} from './AnimatedSectionHeading';

interface SectionTitleProps {
  title: string;
  description?: string;
  className?: string;
}

export default function SectionTitle({ title, description, className }: SectionTitleProps) {
  return (
    <div className={cn('mb-14 text-center sm:mb-20', className)}>
      <AnimatedSectionHeading title={title} />
      <AnimatedSectionUnderline className="mx-auto" />
      {description && (
        <AnimatedSectionDescription className="font-body mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-platinum/70 sm:text-base">
          {description}
        </AnimatedSectionDescription>
      )}
    </div>
  );
}
