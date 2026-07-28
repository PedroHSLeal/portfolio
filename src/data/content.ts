import { useTranslation } from 'react-i18next'
import { resolveLocale } from '../i18n'
import type { Profile, SkillGroup, TimelineEntry } from './types'
import { contentEn } from './content.en'
import { contentPt } from './content.pt'

export interface PortfolioContent {
  profile: Profile
  timeline: TimelineEntry[]
  skillGroups: SkillGroup[]
}

const byLocale = { en: contentEn, pt: contentPt } as const

/**
 * Structured portfolio content for the active language.
 *
 * This is a hook on purpose: the locale must come from `useTranslation()`
 * (a reactive value React Compiler tracks), not from the module-level i18n
 * instance — otherwise the compiler memoizes the content forever and
 * components never update on language change.
 */
export function useContent(): PortfolioContent {
  const { i18n } = useTranslation()
  return byLocale[resolveLocale(i18n.language)]
}
