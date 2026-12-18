import type { Language } from '../i18n/config';
import { experienceZhTW } from './locales/zh-TW/experience';
import { experienceEn } from './locales/en/experience';

/** Stable category ids. Display labels live in the i18n dictionary under `experience.categories`. */
export type ExperienceCategoryId = 'work' | 'research' | 'awards' | 'activities';

export type ExperienceItemId =
  // work
  | 'nthu-spm-ta' | 'amat-intern' | 'nthu-se-ta' | 'cyber-girl-expo' | 'qnap-intern' | 'ntut-cnc' | 'hitcon-cycraft' | 'mingguang-tutor'
  // research
  | 'nstc-code-lm-backdoor' | 'nstc-research-assistant' | 'ieaaie-2025-paper' | 'nstc-undergrad-project' | 'ntut-capstone-award'
  // awards
  | 'ais3-hackathon' | 'picoctf-2025' | 'hackfinity-2025' | 'cyber-girl-ctf' | 'cpe-2023'
  // activities
  | 'ais3-summer-school' | 'ntut-eecs-association' | 'ntut-programming-club' | 'gdsc-ntut' | 'sitcon-2022' | 'ntut-share-python';

/** Language-independent experience fields. Order here is display order. */
interface ExperienceItemBase {
  id: ExperienceItemId;
  /** Omitted when the dates are not known yet; the card then shows no date. */
  period?: string;
}

interface ExperienceGroupBase {
  category: ExperienceCategoryId;
  items: ExperienceItemBase[];
}

/** Experience text that is written separately for each language. */
export interface ExperienceText {
  title: string;
  desc: string;
  /** Overrides the base period when it needs wording in this language, e.g. '2026.11 - Present'. */
  period?: string;
}

export type ExperienceItem = ExperienceItemBase & ExperienceText;

export interface ExperienceGroup {
  category: ExperienceCategoryId;
  items: ExperienceItem[];
}

const experienceBase: ExperienceGroupBase[] = [
  {
    category: 'work',
    items: [
      { id: 'nthu-spm-ta', period: '2026.09 - 2026.12' },
      { id: 'amat-intern', period: '2026.07 - 2026.09' },
      { id: 'nthu-se-ta', period: '2026.02 - 2026.06' },
      { id: 'cyber-girl-expo', period: '2025.11' },
      { id: 'qnap-intern', period: '2025.01 - 2025.06' },
      { id: 'ntut-cnc', period: '2023.01 - 2025.01' },
      { id: 'hitcon-cycraft', period: '2022' },
      { id: 'mingguang-tutor', period: '2022.07 - 2023.01' },
    ],
  },
  {
    category: 'research',
    items: [
      { id: 'nstc-code-lm-backdoor' },
      { id: 'nstc-research-assistant', period: '2025.09 - 2026.01' },
      { id: 'ieaaie-2025-paper', period: '2025' },
      { id: 'nstc-undergrad-project', period: '2025' },
      { id: 'ntut-capstone-award', period: '2025' },
    ],
  },
  {
    category: 'awards',
    items: [
      { id: 'ais3-hackathon', period: '2026' },
      { id: 'picoctf-2025', period: '2025' },
      { id: 'hackfinity-2025', period: '2025' },
      { id: 'cyber-girl-ctf', period: '2023 - 2025' },
      { id: 'cpe-2023', period: '2023' },
    ],
  },
  {
    category: 'activities',
    items: [
      { id: 'ais3-summer-school', period: '2023' },
      { id: 'ntut-eecs-association', period: '2022.09 - 2023.09' },
      { id: 'ntut-programming-club', period: '2022.09 - 2024.09' },
      { id: 'gdsc-ntut', period: '2022.09 - 2023.09' },
      { id: 'sitcon-2022', period: '2022' },
      { id: 'ntut-share-python', period: '2021.09 - 2022.01' },
    ],
  },
];

// Record<ExperienceItemId, ...> makes TypeScript require text for every item in every language.
const experienceTexts: Record<Language, Record<ExperienceItemId, ExperienceText>> = {
  'zh-TW': experienceZhTW,
  en: experienceEn,
};

export function getExperience(lang: Language): ExperienceGroup[] {
  const texts = experienceTexts[lang];
  return experienceBase.map((group) => ({
    category: group.category,
    items: group.items.map((item) => ({ ...item, ...texts[item.id] })),
  }));
}
