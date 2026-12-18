/** Languages the site ships with. Add a code here (and its dictionary/content files) to support a new language. */
export const SUPPORTED_LANGUAGES = ['zh-TW', 'en'] as const;

export type Language = (typeof SUPPORTED_LANGUAGES)[number];

export const DEFAULT_LANGUAGE: Language = 'zh-TW';

/** Short label for the language switcher, written in the language itself so it is never translated. */
export const LANGUAGE_LABELS: Record<Language, string> = {
  'zh-TW': '中',
  en: 'EN',
};

/** Query parameter and localStorage key used to pick the language, e.g. `?lang=en`. */
export const LANGUAGE_QUERY_PARAM = 'lang';
export const LANGUAGE_STORAGE_KEY = 'lang';

export function isSupportedLanguage(value: string | undefined): value is Language {
  return SUPPORTED_LANGUAGES.includes(value as Language);
}

/** Map any i18next language code onto a supported one, falling back to the default. */
export function toSupportedLanguage(value: string | undefined): Language {
  return isSupportedLanguage(value) ? value : DEFAULT_LANGUAGE;
}

/**
 * Normalize a detected browser/URL language code onto a supported language:
 * any Chinese variant (zh, zh-TW, zh-Hant, zh-CN, ...) -> 'zh-TW'; any English variant -> 'en'.
 * Anything else falls back to the default.
 */
export function normalizeLanguage(code: string): Language {
  const lower = code.trim().toLowerCase();
  if (lower === 'zh' || lower.startsWith('zh-')) return 'zh-TW';
  if (lower === 'en' || lower.startsWith('en-')) return 'en';
  return DEFAULT_LANGUAGE;
}
