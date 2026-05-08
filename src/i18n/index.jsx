import { createContext, useContext, useState, useCallback } from 'react'
import ko from './ko'
import en from './en'

const translations = { ko, en }
const I18nContext = createContext()

export function I18nProvider({ children }) {
  const [lang, setLang] = useState('ko')
  const t = useCallback((path) => {
    const keys = path.split('.')
    let val = translations[lang]
    for (const k of keys) {
      val = val?.[k]
    }
    return val ?? path
  }, [lang])
  const toggleLang = useCallback(() => setLang(l => l === 'ko' ? 'en' : 'ko'), [])
  return (
    <I18nContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  return useContext(I18nContext)
}
