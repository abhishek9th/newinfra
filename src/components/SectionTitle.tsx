import {
  SECTION_HEADING_BLOCK_CLASS,
  SECTION_HEADING_DESCRIPTION_CLASS,
} from '../lib/sectionHeading';
import { cn } from '../lib/utils';
import {
  AnimatedSectionDescription,
  AnimatedSectionHeading,
  AnimatedSectionLabel,
  AnimatedSectionUnderline,
} from './AnimatedSectionHeading';

interface SectionTitleProps {
  title: string;
  description?: string;
  label?: string;
  layout?: 'center' | 'editorial';
  className?: string;
}

export default function SectionTitle({
  title,
  description,
  label,
  layout = 'center',
  className,
}: SectionTitleProps) {
  const isEditorial = layout === 'editorial';

  const block = (
    <div className={cn(SECTION_HEADING_BLOCK_CLASS, !isEditorial && 'text-center', isEditorial && 'text-left', className)}>
      {label && (
        <AnimatedSectionLabel className={!isEditorial ? 'mx-auto' : undefined}>{label}</AnimatedSectionLabel>
      )}
      <AnimatedSectionHeading title={title} />
      <AnimatedSectionUnderline className={!isEditorial ? 'mx-auto' : undefined} align={isEditorial ? 'left' : 'center'} />
      {description && (
        <AnimatedSectionDescription className={cn(SECTION_HEADING_DESCRIPTION_CLASS, !isEditorial && 'mx-auto')}>
          {description}
        </AnimatedSectionDescription>
      )}
    </div>
  );

  if (!isEditorial) return block;

  return (
    <div className="section-editorial-header">
      <div className="section-editorial-header__anchor" aria-hidden="true" />
      <div className="section-editorial-header__content">{block}</div>
    </div>
  );
}
