import { useEffect, useRef, useState } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import { categoryLabel, projects, type Category } from '../data/projects'
import { categoryIcon } from './Icons'

export type FilterValue = 'all' | Category
const order: Category[] = ['website', 'app', 'branding']

export default function Filters({ value, onChange }: { value: FilterValue; onChange: (v: FilterValue) => void }) {
  const { t, l } = useI18n()
  const bar = useRef<HTMLDivElement>(null)
  const [more, setMore] = useState(false)
  const check = () => { const b = bar.current; if (b) setMore(b.scrollLeft + b.clientWidth < b.scrollWidth - 4) }
  useEffect(() => { check(); window.addEventListener('resize', check); return () => window.removeEventListener('resize', check) }, [])
  // No celular as abas rolam de lado: centraliza a que foi tocada
  const pick = (c: FilterValue, el: HTMLButtonElement) => {
    onChange(c)
    const box = bar.current
    if (box && box.scrollWidth > box.clientWidth) {
      box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' })
    }
  }
  const count = (c: FilterValue) => (c === 'all' ? projects.length : projects.filter((p) => p.categories.includes(c)).length)
  return (
    <div className={`filters ${more ? 'has-more' : ''}`} role="tablist" aria-label="Filtrar projetos" ref={bar} onScroll={check}>
      {(['all', ...order] as FilterValue[]).map((c) => {
        const Icon = c === 'all' ? null : categoryIcon[c]
        return (
          <button key={c} type="button" role="tab" aria-selected={value === c} className={value === c ? 'is-active' : ''} onClick={(e) => pick(c, e.currentTarget)} onPointerEnter={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--fx', `${((e.clientX - r.left) / r.width) * 100}%`) }}>
            {Icon && <span className="filters__ico"><Icon /></span>}
            <span className="filters__label">{c === 'all' ? t('filterAll') : l(categoryLabel[c])}</span>
            <sup>{count(c)}</sup>
          </button>
        )
      })}
    </div>
  )
}
