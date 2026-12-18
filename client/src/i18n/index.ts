import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_QUERY_PARAM,
  LANGUAGE_STORAGE_KEY,
  SUPPORTED_LANGUAGES,
  normalizeLanguage,
  type Language,
} from './config';
import { zhTW } from './locales/zh-TW';
import { en } from './locales/en';

i18n.on('languageChanged', (lng) => {
  // Keep <html lang> in step with the active language (affects screen readers and CJK font selection).
  document.documentElement.lang = lng;

  // If the page was opened with ?lang=..., keep that parameter in step so a reload or shared link shows the same language.
  const url = new URL(window.location.href);
  if (url.searchParams.has(LANGUAGE_QUERY_PARAM) && url.searchParams.get(LANGUAGE_QUERY_PARAM) !== lng) {
    url.searchParams.set(LANGUAGE_QUERY_PARAM, lng);
    window.history.replaceState(window.history.state, '', url);
  }
});

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      'zh-TW': { translation: zhTW },
      en: { translation: en },
    },
    fallbackLng: DEFAULT_LANGUAGE,
    supportedLngs: SUPPORTED_LANGUAGES,
    detection: {
      // ?lang= first, then the visitor's saved choice, then the browser language.
      order: ['querystring', 'localStorage', 'navigator'],
      lookupQuerystring: LANGUAGE_QUERY_PARAM,
      lookupLocalStorage: LANGUAGE_STORAGE_KEY,
      // Don't save auto-detected languages; only an explicit choice is saved (see changeLanguage below).
      caches: [],
      convertDetectedLanguage: normalizeLanguage,
    },
    // Resources are bundled, so initialize synchronously and render translated text on the first paint.
    initAsync: false,
    interpolation: {
      escapeValue: false, // React already escapes rendered strings
    },
  });

/** Switch language at the visitor's request and remember the choice for future visits. */
export function changeLanguage(lng: Language) {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lng);
  } catch {
    // Storage can be unavailable (e.g. some private browsing modes); switching still works for this visit.
  }
  return i18n.changeLanguage(lng);
}

export default i18n;
