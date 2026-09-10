import { createContext, useContext, useMemo, useState, useEffect, type ReactNode } from 'react'
import { translations, type Lang, type Content } from './translations'

interface LanguageContextValue {
  lang: Lang
  t: Content
  setLang: (lang: Lang) => void
  toggleLang: () => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function detectInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem('am-portfolio-lang')
    if (saved === 'en' || saved === 'fr') return saved
  } catch {
    // localStorage unavailable — fall through to browser detection
  }
  if (typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('fr')) {
    return 'fr'
  }
  return 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => detectInitialLang())

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      window.localStorage.setItem('am-portfolio-lang', lang)
    } catch {
      // ignore persistence failures (private browsing, etc.)
    }
  }, [lang])

  const setLang = (next: Lang) => setLangState(next)
  const toggleLang = () => setLangState((prev) => (prev === 'en' ? 'fr' : 'en'))

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, t: translations[lang], setLang, toggleLang }),
    [lang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider')
  return ctx
}
