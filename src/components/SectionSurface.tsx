import type { ReactNode } from 'react';
import type { SectionGoldAccent, SectionSurfaceVariant } from '../lib/sectionSurfaces';
import { cn } from '../lib/utils';
import SectionCinematicLayers from './SectionCinematicLayers';

interface SectionSurfaceProps {
  id: string;
  variant: SectionSurfaceVariant;
  /** Fine-tune gold-light radial placement per section */
  goldAccent?: SectionGoldAccent;
  className?: string;
  children: ReactNode;
  /** Decorative layers rendered above the surface (e.g. world map) */
  backdrop?: ReactNode;
  showTopDivider?: boolean;
}

const goldAccentClass: Record<SectionGoldAccent, string> = {
  center: 'section-surface--gold-center',
  top: 'section-surface--gold-top',
  bottom: 'section-surface--gold-bottom',
  sides: 'section-surface--gold-sides',
};

export default function SectionSurface({
  id,
  variant,
  goldAccent = 'center',
  className,
  children,
  backdrop,
  showTopDivider = true,
}: SectionSurfaceProps) {
  return (
    <section
      id={id}
      className={cn(
        'section-surface section-padding relative overflow-hidden',
        `section-surface--${variant}`,
        variant === 'gold-light' && goldAccentClass[goldAccent],
        className,
      )}
    >
      <SectionCinematicLayers />

      {backdrop && (
        <div className="pointer-events-none absolute inset-0 z-[2]" aria-hidden="true">
          {backdrop}
        </div>
      )}

      {showTopDivider && (
        <div className="section-divider pointer-events-none absolute left-0 right-0 top-0 z-[3]" aria-hidden="true" />
      )}

      <div className="relative z-[4]">{children}</div>
    </section>
  );
}
