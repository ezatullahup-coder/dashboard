import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import enTranslations from './locales/en.json'
import drTranslations from './locales/dr.json'
import psTranslations from './locales/ps.json'

const resources = {
  en: { translation: enTranslations },
  dr: { translation: drTranslations },
  ps: { translation: psTranslations },
}

i18n
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: false, // Disable debug in production
    interpolation: { escapeValue: false },
    // Remove LanguageDetector to prevent conflicts with Zustand store
    // The language will be set manually from the Zustand store
  })

export default i18n

