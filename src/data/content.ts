import i18n, { resolveLocale } from '../i18n'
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
 * Components using `useTranslation()` re-render on language change,
 * so calling this during render always returns the current locale.
 */
export function getContent(): PortfolioContent {
  return byLocale[resolveLocale(i18n.language)]
}
