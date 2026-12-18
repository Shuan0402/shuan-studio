import { useTranslation } from 'react-i18next';

/** One topic per main section of the knowledge base (data/00_profile, 01_experience, 02_projects). */
export const QUICK_PROMPT_IDS = [
  'profile',
  'skills',
  'work',
  'research',
  'projects',
  'awards',
  'activities',
  'contact',
] as const;

interface QuickPromptsProps {
  onSelect: (prompt: string) => void;
  disabled?: boolean;
}

/**
 * Topic list: a column of plain text links on md+, a horizontally scrolling row on mobile.
 * Clicking a topic sends its prompt right away.
 */
export function QuickPrompts({ onSelect, disabled = false }: QuickPromptsProps) {
  const { t } = useTranslation();

  return (
    <nav
      aria-label={t('chat.topicsLabel')}
      className="w-full md:w-56 flex-none border-b md:border-b-0 md:border-r border-stone-200 md:py-10 md:pl-10 md:pr-6 overflow-x-auto md:overflow-y-auto scrollbar-hide"
    >
      <p className="hidden md:block text-[10px] font-black tracking-[0.2em] uppercase text-stone-400 mb-5">
        {t('chat.topicsLabel')}
      </p>
      <ul className="flex md:flex-col gap-1 md:gap-0.5 min-w-max md:min-w-0 px-3 py-2.5 md:p-0">
        {QUICK_PROMPT_IDS.map((id) => (
          <li key={id}>
            <button
              type="button"
              disabled={disabled}
              onClick={() => onSelect(t(`chat.quickPrompts.${id}.prompt`))}
              className="whitespace-nowrap md:whitespace-normal md:w-full text-left px-2.5 md:px-0 py-1.5 md:py-2 text-xs md:text-sm font-bold text-stone-500 hover:text-stone-900 disabled:text-stone-300 disabled:cursor-not-allowed transition-colors"
            >
              {t(`chat.quickPrompts.${id}.label`)}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
