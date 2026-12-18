import { useMemo } from 'react';
import { useLanguage } from '../i18n/useLanguage';
import { getProfile } from '../data/profile';
import { getExperience } from '../data/experience';
import { getProjects } from '../data/projects';

// Site content for the active language. Each value is memoized per language,
// so components get a stable reference until the language changes.

export function useProfile() {
  const lang = useLanguage();
  return useMemo(() => getProfile(lang), [lang]);
}

export function useExperience() {
  const lang = useLanguage();
  return useMemo(() => getExperience(lang), [lang]);
}

export function useProjects() {
  const lang = useLanguage();
  return useMemo(() => getProjects(lang), [lang]);
}
