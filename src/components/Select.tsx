import { useEffect, useId, useRef, useState } from 'react'
import { ChevronDown, Check } from './Icons'

/** Dropdown no visual do site (preto, hover vermelho), com teclado e leitor de tela. */
export default function Select({ value, onChange, options, placeholder, name }: {
  value: string; onChange: (v: string) => void; options: string[]; placeholder: string; name: string
}) {
  const [open, setOpen] = useState(false)
  const [hi, setHi] = useState(-1)
  const ref = useRef<HTMLDivElement>(null)
  const listId = useId()

  useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [open])

  useEffect(() => { if (open) setHi(options.indexOf(value)) }, [open]) // eslint-disable-line react-hooks/exhaustive-deps

  const pick = (v: string) => { onChange(v); setOpen(false) }
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { setOpen(false); return }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (!open) { setOpen(true); return }
      setHi((h) => (h < 0 ? (e.key === 'ArrowDown' ? 0 : options.length - 1) : (h + (e.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length))
    }
    if ((e.key === 'Enter' || e.key === ' ') && open && hi >= 0) { e.preventDefault(); pick(options[hi]) }
  }

  return (
    <div className={`select ${open ? 'is-open' : ''} ${value ? 'has-value' : ''}`} ref={ref} onKeyDown={onKey}>
      <button type="button" className="select__btn" name={name} aria-haspopup="listbox" aria-expanded={open} aria-controls={listId} aria-label={placeholder} onClick={() => setOpen((v) => !v)}>
        <span>{value || placeholder}</span>
        <ChevronDown size={15} className="select__chev" />
      </button>
      <ul className="select__menu" id={listId} role="listbox" aria-label={placeholder}>
        {options.map((o, i) => (
          <li key={o} role="option" aria-selected={o === value} className={`${o === value ? 'is-selected' : ''} ${i === hi ? 'is-hi' : ''}`} onMouseEnter={() => setHi(i)} onMouseDown={(e) => e.preventDefault()} onClick={() => pick(o)}>
            <span>{o}</span>{o === value && <Check size={14} />}
          </li>
        ))}
      </ul>
    </div>
  )
}
