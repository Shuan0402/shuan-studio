import type { ComponentProps } from 'react';

const CARD_BASE =
  'w-full max-w-7xl bg-white/70 backdrop-blur-sm border border-stone-200 rounded-[24px] md:rounded-[32px] shadow-sm';

/** Frosted, rounded container used as the main panel of a section. Accepts all <div> props, including ref. */
export function Card({ className = '', ...props }: ComponentProps<'div'>) {
  return <div className={`${CARD_BASE} ${className}`} {...props} />;
}
