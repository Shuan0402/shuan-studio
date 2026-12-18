import type { ReactNode } from 'react';

interface SectionHeadingProps {
  children: ReactNode;
}

/** Small, letter-spaced label shown at the top of a page section. */
export function SectionHeading({ children }: SectionHeadingProps) {
  return (
    <div className="w-full max-w-7xl mb-6 md:mb-12 flex-none">
      <h2 className="text-stone-400 text-xs tracking-[0.5em] uppercase font-black text-center md:text-left">
        {children}
      </h2>
    </div>
  );
}
