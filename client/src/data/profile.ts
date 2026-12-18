import type { Language } from '../i18n/config';
import { profileZhTW } from './locales/zh-TW/profile';
import { profileEn } from './locales/en/profile';

/** Language-independent profile fields. */
export const profileBase = {
  photo: 'Shuan.jpg',
  githubUsername: 'Shuan0402',
  contact: {
    email: 'shuan114164510@gapp.nthu.edu.tw',
    phone: '0905068174',
    github: 'https://github.com/Shuan0402',
    linkedin: 'https://www.linkedin.com/in/穎宣-何-4a2844356/',
  },
};

export interface EducationEntry {
  school: string;
  department: string;
  status: string;
  /** Years attended, e.g. '2021 - 2025'. */
  period: string;
}

/** Profile text that is written separately for each language. */
export interface ProfileText {
  /** Name shown first, in this language. */
  name: string;
  /** Name shown in parentheses after `name`. */
  altName: string;
  /** Name in the LinkedIn tooltip. */
  linkedinName: string;
  title: string;
  education: EducationEntry[];
  bio: string;
  /** Spoken languages line, e.g. 'Mandarin (native), English (TOEIC 755)'. */
  languages: string;
  skills: string[];
}

export type Profile = typeof profileBase & ProfileText;

const profileTexts: Record<Language, ProfileText> = {
  'zh-TW': profileZhTW,
  en: profileEn,
};

export function getProfile(lang: Language): Profile {
  return { ...profileBase, ...profileTexts[lang] };
}
