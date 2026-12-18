import { useState, useRef, useEffect, useMemo, useCallback } from 'react';

type SectionRefCallback = (el: HTMLElement | null) => void;

export function useScrollSpy<T extends string>(tabs: readonly T[]) {
  const [activeTab, setActiveTab] = useState<T>(tabs[0]);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const sectionElementsRef = useRef<Record<string, HTMLElement | null>>({});

  // One stable callback ref per tab, so section elements are registered
  // without calling hooks in a loop and without changing identity each render.
  const sectionRefCallbacks = useMemo(
    () =>
      Object.fromEntries(
        tabs.map((tab) => [
          tab,
          (el: HTMLElement | null) => {
            sectionElementsRef.current[tab] = el;
          },
        ]),
      ) as Record<string, SectionRefCallback>,
    [tabs],
  );

  const registerSection = useCallback(
    (tab: T): SectionRefCallback => sectionRefCallbacks[tab],
    [sectionRefCallbacks],
  );

  const scrollToSection = (tab: T) => {
    const target = sectionElementsRef.current[tab];
    const container = scrollContainerRef.current;
    if (target && container) {
      container.scrollTo({ top: target.offsetTop, behavior: 'smooth' });
      setActiveTab(tab);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveTab(entry.target.id as T);
        });
      },
      { root: container, rootMargin: '-150px 0px -70% 0px' },
    );

    tabs.forEach((tab) => {
      const el = sectionElementsRef.current[tab];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [tabs]);

  return { activeTab, scrollContainerRef, registerSection, scrollToSection };
}
