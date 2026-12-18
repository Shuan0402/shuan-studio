import 'i18next';
import type { Messages } from './locales/zh-TW';

// Type-checks translation keys: t('nav.home') compiles, t('nav.typo') does not.
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: {
      translation: Messages;
    };
  }
}
