import { useEffect, useId, useRef, useState } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import type { Lang } from '../i18n/types'
import { FlagBR, FlagUS } from './Flags'
import { ChevronDown, Check } from './Icons'

const options: { code: Lang; short: string; label: string; Flag: typeof FlagBR }[] = [
  { code: 'pt', short: 'PT', label: 'Português (Brasil)', Flag: FlagBR },
  { code: 'en', short: 'EN', label: 'English', Flag: FlagUS },
]

/** Seletor de idioma com bandeiras. `up` abre o menu para cima (usado no rodapé). */
export default function LangSwitch({ up = false, full = false }: { up?: boolean; full?: boolean }) {
  const { lang, setLang, t } = useI18n()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const id = useId()
  const current = options.find((o) => o.code === lang)!

  useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey) }
  }, [open])

  return (
    <div className={`lang ${up ? 'lang--up' : ''} ${full ? 'lang--full' : ''}`} ref={ref}>
      <button type="button" className="lang__btn" aria-haspopup="listbox" aria-expanded={open} aria-controls={id} aria-label={t('language')} onClick={() => setOpen((v) => !v)}>
        <current.Flag size={20} />
        <span>{current.short}</span>
        <ChevronDown size={14} className={`lang__chev ${open ? 'is-open' : ''}`} />
      </button>
      <ul id={id} role="listbox" className={`lang__menu ${open ? 'is-open' : ''}`} aria-label={t('language')}>
        {options.map((o) => (
          <li key={o.code} role="option" aria-selected={o.code === lang}>
            <button type="button" onClick={() => { setLang(o.code); setOpen(false) }} className={o.code === lang ? 'is-active' : ''} tabIndex={open ? 0 : -1}>
              <o.Flag size={22} />
              <span>{o.label}</span>
              {o.code === lang && <Check size={15} />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
