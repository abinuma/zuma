import { useEffect, useState } from 'react'
import type { Language } from '../features/catalog/types'

const LANGUAGE_STORAGE_KEY = 'zuma-language'

function readStoredLanguage(): Language {
  if (typeof window === 'undefined') return 'en'
  return window.localStorage.getItem(LANGUAGE_STORAGE_KEY) === 'am' ? 'am' : 'en'
}

export function useLanguage() {
  const [language, setLanguageState] = useState<Language>(readStoredLanguage)

  const setLanguage = (nextLanguage: Language) => {
    setLanguageState(nextLanguage)
    document.documentElement.lang = nextLanguage
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage)
  }

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  return [language, setLanguage] as const
}
