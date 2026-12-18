/** Languages the site ships with. Add a code here (and its dictionary/content files) to support a new language. */
export const SUPPORTED_LANGUAGES = ['zh-TW'] as const;

export type Language = (typeof SUPPORTED_LANGUAGES)[number];

export const DEFAULT_LANGUAGE: Language = 'zh-TW';

export function isSupportedLanguage(value: string | undefined): value is Language {
  return SUPPORTED_LANGUAGES.includes(value as Language);
}

/** Map any i18next language code onto a supported one, falling back to the default. */
export function toSupportedLanguage(value: string | undefined): Language {
  return isSupportedLanguage(value) ? value : DEFAULT_LANGUAGE;
}
