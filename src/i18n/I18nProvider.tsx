import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Lang, Localized } from './types'
import { strings, type StringKey } from './strings'

interface I18nValue {
  lang: Lang
  setLang: (l: Lang) => void
  /** Texto fixo da interface */
  t: (key: StringKey) => string
  /** Texto vindo dos dados (projetos, serviços…) */
  l: (value: Localized) => string
}

const I18nContext = createContext<I18nValue | null>(null)
const KEY = 'lima-lang'

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'pt' || saved === 'en') return saved
  } catch { /* storage indisponível */ }
  return 'pt' // português é o idioma principal
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try { localStorage.setItem(KEY, l) } catch { /* ignore */ }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
  }, [lang])

  const value = useMemo<I18nValue>(() => ({
    lang,
    setLang,
    t: (key) => strings[key][lang],
    l: (v) => v[lang],
  }), [lang, setLang])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n precisa estar dentro de <I18nProvider>')
  return ctx
}
