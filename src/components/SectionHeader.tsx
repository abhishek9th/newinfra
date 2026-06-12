import { SECTION_HEADING_DESCRIPTION_CLASS } from '../lib/sectionHeading';
import {
  SECTION_HEADER_TO_CONTENT,
  SECTION_HEADER_TO_CONTENT_COMPACT,
} from '../lib/sectionSpacing';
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
  /** Editorial layout — left anchor, magazine hierarchy */
  layout?: 'center' | 'editorial';
  compact?: boolean;
  className?: string;
}

export default function SectionHeader({
  label,
  title,
  description,
  align = 'center',
  layout = 'center',
  compact = false,
  className,
}: SectionHeaderProps) {
  const isEditorial = layout === 'editorial';
  const dividerAlign = isEditorial ? 'left' : align;

  const header = (
    <div
      className={cn(
        compact ? SECTION_HEADER_TO_CONTENT_COMPACT : SECTION_HEADER_TO_CONTENT,
        !isEditorial && align === 'center' && 'text-center',
        isEditorial && 'text-left',
        className,
      )}
    >
      {label && (
        <AnimatedSectionLabel className={!isEditorial && align === 'center' ? 'mx-auto' : undefined}>
          {label}
        </AnimatedSectionLabel>
      )}
      <AnimatedSectionHeading title={title} />
      <AnimatedSectionUnderline align={dividerAlign} />
      {description && (
        <AnimatedSectionDescription
          className={cn(
            SECTION_HEADING_DESCRIPTION_CLASS,
            !isEditorial && align === 'center' && 'mx-auto',
          )}
        >
          {description}
        </AnimatedSectionDescription>
      )}
    </div>
  );

  if (!isEditorial) return header;

  return (
    <div className="section-editorial-header">
      <div className="section-editorial-header__anchor" aria-hidden="true" />
      <div className="section-editorial-header__content">{header}</div>
    </div>
  );
}
