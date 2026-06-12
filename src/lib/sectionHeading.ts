import {
  SECTION_HEADER_TO_CONTENT,
  SECTION_TITLE_TO_UNDERLINE,
  SECTION_UNDERLINE_TO_DESCRIPTION,
} from './sectionSpacing';

/** Hero-adjacent section titles — Playfair Display, editorial scale */
export const SECTION_HEADING_CLASS =
  'section-heading font-display font-medium leading-[1.08] tracking-[0.015em] text-balance text-ivory text-[1.875rem] sm:text-[2.5rem] sm:leading-[1.06] md:text-6xl md:tracking-[0.022em] lg:text-[3.75rem] lg:leading-[1.03] xl:text-[4.75rem] xl:tracking-[0.028em]';

export const SECTION_HEADING_BLOCK_CLASS = SECTION_HEADER_TO_CONTENT;

export const SECTION_HEADING_UNDERLINE_CLASS = SECTION_TITLE_TO_UNDERLINE;

export const SECTION_HEADING_DESCRIPTION_CLASS = SECTION_UNDERLINE_TO_DESCRIPTION;
