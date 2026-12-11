import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import es from './locales/es.json'
import zh from './locales/zh.json'

const DOCUMENT_LANG: Record<string, string> = {
  es: 'es',
  en: 'en',
  zh: 'zh-Hans',
}

function syncDocumentLanguage(language: string): void {
  if (typeof document === 'undefined') {
    return
  }

  const base = language.split('-')[0] ?? 'es'
  document.documentElement.lang = DOCUMENT_LANG[base] ?? 'es'
}

i18n.on('languageChanged', syncDocumentLanguage)

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    es: { translation: es },
    zh: { translation: zh },
  },
  lng: 'es',
  fallbackLng: 'es',
  supportedLngs: ['es', 'en', 'zh'],
  interpolation: { escapeValue: false },
}).then(() => {
  syncDocumentLanguage(i18n.language)
})

export default i18n
