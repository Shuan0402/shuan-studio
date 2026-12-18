import type { Ref } from 'react';

/** Props shared by every top-level page section rendered in App. */
export interface SectionProps {
  id: string;
  ref?: Ref<HTMLElement>;
}
