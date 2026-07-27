import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import en from './en.json'
import pt from './pt.json'

export const defaultLocale = 'en'

export const locales = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'pt', label: 'Português', short: 'PT' },
] as const

export type Locale = (typeof locales)[number]['code']

/** i18next may report e.g. "pt-BR"; collapse to our two supported locales. */
export function resolveLocale(language: string): Locale {
  return language.startsWith('pt') ? 'pt' : 'en'
}

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      pt: { translation: pt },
    },
    fallbackLng: defaultLocale,
    detection: {
      // Only restore the user's explicit choice — no browser sniffing,
      // so English stays the default until someone switches.
      order: ['localStorage'],
      caches: ['localStorage'],
      lookupLocalStorage: 'portfolio-lang',
    },
    interpolation: { escapeValue: false },
  })

function syncHtmlLang(language: string): void {
  document.documentElement.lang = resolveLocale(language) === 'pt' ? 'pt-BR' : 'en'
}

syncHtmlLang(i18n.language)
i18n.on('languageChanged', syncHtmlLang)

export default i18n
