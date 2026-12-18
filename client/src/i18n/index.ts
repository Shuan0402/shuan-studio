import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES } from './config';
import { zhTW } from './locales/zh-TW';

// Keep <html lang> in step with the active language (affects screen readers and CJK font selection).
i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng;
});

void i18n.use(initReactI18next).init({
  resources: {
    'zh-TW': { translation: zhTW },
  },
  lng: DEFAULT_LANGUAGE,
  fallbackLng: DEFAULT_LANGUAGE,
  supportedLngs: SUPPORTED_LANGUAGES,
  // Resources are bundled, so initialize synchronously and render translated text on the first paint.
  initAsync: false,
  interpolation: {
    escapeValue: false, // React already escapes rendered strings
  },
});

export default i18n;
