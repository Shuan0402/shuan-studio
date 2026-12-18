import type { Ref } from 'react';

/** Stable ids of the page sections, in display order. Used as DOM ids and i18n keys (`nav.<id>`). */
export const SECTION_IDS = ['home', 'experience', 'projects', 'chat'] as const;

export type SectionId = (typeof SECTION_IDS)[number];

/** Props shared by every top-level page section rendered in App. */
export interface SectionProps {
  id: SectionId;
  ref?: Ref<HTMLElement>;
}
