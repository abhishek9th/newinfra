export type SectionSurfaceVariant = 'obsidian' | 'gradient' | 'gold-light' | 'texture';

export type SectionGoldAccent = 'center' | 'top' | 'bottom' | 'sides';

/** Alternating luxury surfaces — cycles obsidian → gradient → gold-light → texture */
export const SECTION_SURFACE_SEQUENCE: SectionSurfaceVariant[] = [
  'gradient',
  'obsidian',
  'gold-light',
  'texture',
];
