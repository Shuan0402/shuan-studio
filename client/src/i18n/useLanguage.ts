import { useTranslation } from 'react-i18next';
import { toSupportedLanguage, type Language } from './config';

/** The active language, narrowed to one the site supports. Re-renders when the language changes. */
export function useLanguage(): Language {
  const { i18n } = useTranslation();
  return toSupportedLanguage(i18n.resolvedLanguage);
}
