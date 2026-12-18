import { useCallback, useEffect, useRef, useState } from 'react';
import { ScanSearch, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { INSPECT_SELECTOR, readInspectTarget, type InspectKind, type InspectTarget } from './inspectTarget';

interface HoveredTarget {
  rect: DOMRect;
  kind: InspectKind;
  title: string;
}

interface InspectModeProps {
  /** Whether Inspect Mode is on. Owned by App so other buttons (e.g. in the chat header) can turn it on. */
  active: boolean;
  onActiveChange: (active: boolean) => void;
  /** Called with the clicked target; Inspect Mode has already been turned off. */
  onSelect: (target: InspectTarget) => void;
  /** Hide the floating button (e.g. while the chat section is on screen). Ignored while active. */
  hideButton?: boolean;
}

const TOOLTIP_SPACE = 40;

function findTarget(node: EventTarget | null): HTMLElement | null {
  return node instanceof Element ? node.closest<HTMLElement>(INSPECT_SELECTOR) : null;
}

/**
 * Floating "Inspect & Ask" button. While active, every inspect target on the page is outlined,
 * the hovered one is highlighted with a tooltip, and clicking it calls `onSelect`.
 * Clicks outside targets still work normally (switching tabs, carousels, ...). Esc cancels.
 */
export function InspectMode({ active, onActiveChange, onSelect, hideButton = false }: InspectModeProps) {
  const { t } = useTranslation();
  const [hovered, setHovered] = useState<HoveredTarget | null>(null);

  // Keep the latest callbacks without re-binding the document listeners on every render.
  const onSelectRef = useRef(onSelect);
  const onActiveChangeRef = useRef(onActiveChange);
  useEffect(() => {
    onSelectRef.current = onSelect;
    onActiveChangeRef.current = onActiveChange;
  });

  const exit = useCallback(() => {
    setHovered(null);
    onActiveChangeRef.current(false);
  }, []);

  const toggle = () => {
    setHovered(null);
    onActiveChange(!active);
  };

  useEffect(() => {
    if (!active) return;

    const root = document.documentElement;
    root.dataset.inspecting = 'true';
    let current: HTMLElement | null = null;

    const measure = () => {
      const target = current && readInspectTarget(current);
      setHovered(
        current && target ? { rect: current.getBoundingClientRect(), kind: target.kind, title: target.title } : null,
      );
    };

    const handleOver = (event: MouseEvent) => {
      const el = findTarget(event.target);
      if (el !== current) {
        current = el;
        measure();
      }
    };

    const handleReposition = () => {
      if (current) measure();
    };

    const handleClick = (event: MouseEvent) => {
      const el = findTarget(event.target);
      if (!el) return; // not a target: let the click do its usual job
      event.preventDefault();
      event.stopPropagation();
      const target = readInspectTarget(el);
      exit();
      if (target) onSelectRef.current(target);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') exit();
    };

    document.addEventListener('mouseover', handleOver, true);
    document.addEventListener('click', handleClick, true);
    document.addEventListener('scroll', handleReposition, true);
    window.addEventListener('resize', handleReposition);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      delete root.dataset.inspecting;
      document.removeEventListener('mouseover', handleOver, true);
      document.removeEventListener('click', handleClick, true);
      document.removeEventListener('scroll', handleReposition, true);
      window.removeEventListener('resize', handleReposition);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [active, exit]);

  const tooltipAbove = hovered ? hovered.rect.top > TOOLTIP_SPACE : true;

  return (
    <>
      {/* Highlight + tooltip for the hovered target */}
      {active && hovered && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-[60] rounded-xl ring-[1.5px] ring-stone-800 transition-all duration-150"
          style={{
            top: hovered.rect.top - 4,
            left: hovered.rect.left - 4,
            width: hovered.rect.width + 8,
            height: hovered.rect.height + 8,
          }}
        >
          <p
            className={`absolute left-0 max-w-[min(22rem,80vw)] truncate rounded-md bg-stone-800 text-white px-2.5 py-1 text-[11px] leading-snug ${
              tooltipAbove ? 'bottom-full mb-1.5' : 'top-full mt-1.5'
            }`}
          >
            <span className="text-stone-400">{t(`inspect.kinds.${hovered.kind}`)}</span>
            <span className="mx-1.5 text-stone-500">/</span>
            <span className="font-bold">{hovered.title}</span>
            <span className="mx-1.5 text-stone-500">·</span>
            <span className="text-stone-400">{t('inspect.tooltip')}</span>
          </p>
        </div>
      )}

      {/* Status banner */}
      {active && (
        <div
          role="status"
          className="fixed top-20 md:top-24 left-1/2 -translate-x-1/2 z-[70] w-[calc(100%-2rem)] max-w-xl animate-fade-in-up"
        >
          <div className="flex items-center gap-4 rounded-xl border border-stone-200 bg-white/95 backdrop-blur-sm pl-4 pr-3 py-2.5 shadow-sm">
            <p className="flex-1 text-xs md:text-sm text-stone-600 leading-snug">{t('inspect.banner')}</p>
            <button
              type="button"
              onClick={exit}
              className="flex-none flex items-center gap-2 text-[10px] md:text-[11px] font-black tracking-[0.2em] uppercase text-stone-800 hover:text-stone-500 transition-colors"
            >
              {t('inspect.cancel')}
              <kbd className="hidden md:inline rounded border border-stone-200 px-1 text-[10px] font-mono font-normal tracking-normal text-stone-400">
                {t('inspect.escHint')}
              </kbd>
            </button>
          </div>
        </div>
      )}

      {/* Floating action button */}
      {(active || !hideButton) && (
        <button
          type="button"
          onClick={toggle}
          aria-pressed={active}
          aria-label={active ? t('inspect.close') : t('inspect.open')}
          title={active ? t('inspect.close') : t('inspect.open')}
          className={`fixed bottom-5 right-5 md:bottom-10 md:right-10 z-[70] w-11 h-11 md:w-12 md:h-12 rounded-full flex items-center justify-center shadow-sm border transition-colors animate-fade-in ${
            active
              ? 'bg-stone-800 border-stone-800 text-white'
              : 'bg-white border-stone-200 text-stone-600 hover:text-stone-900 hover:border-stone-400'
          }`}
        >
          {active ? <X className="w-5 h-5" /> : <ScanSearch className="w-5 h-5" strokeWidth={1.75} />}
        </button>
      )}
    </>
  );
}
