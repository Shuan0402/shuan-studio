import { useTranslation } from 'react-i18next';
import { LANGUAGE_LABELS, SUPPORTED_LANGUAGES } from '../../i18n/config';
import { changeLanguage } from '../../i18n';
import { useLanguage } from '../../i18n/useLanguage';

/** Segmented 中 / EN switch. The visitor's choice is saved in localStorage for future visits. */
export function LanguageToggle() {
  const { t } = useTranslation();
  const current = useLanguage();

  return (
    <div
      role="group"
      aria-label={t('nav.switchLanguage')}
      className="flex items-center rounded-full border border-stone-200 bg-white/60 p-0.5 text-xs font-bold"
    >
      {SUPPORTED_LANGUAGES.map((lng) => (
        <button
          key={lng}
          type="button"
          lang={lng}
          aria-pressed={lng === current}
          onClick={() => void changeLanguage(lng)}
          className={`px-2.5 py-1 rounded-full transition-colors duration-300 ${
            lng === current ? 'bg-stone-800 text-white' : 'text-stone-400 hover:text-stone-700'
          }`}
        >
          {LANGUAGE_LABELS[lng]}
        </button>
      ))}
    </div>
  );
}
