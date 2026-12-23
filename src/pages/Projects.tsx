import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'
import { projects } from '../data/projects'
import Filters, { type FilterValue } from '../components/Filters'
import ProjectGrid from '../components/ProjectGrid'
import Contact from '../components/Contact'
import SplitText from '../components/SplitText'
import { ArrowRight, Close, Search } from '../components/Icons'
import { scrollToEl } from '../lib/smooth'

const valid: FilterValue[] = ['all', 'website', 'app', 'branding']
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export default function Projects() {
  const { t, l, lang } = useI18n()
  const [params, setParams] = useSearchParams()
  const cat = (valid.includes(params.get('categoria') as FilterValue) ? params.get('categoria') : 'all') as FilterValue
  const [query, setQuery] = useState(params.get('busca') ?? '')

  useEffect(() => { document.title = `${t('allProjects')} — Matheus Lima` }, [t])

  const update = (c: FilterValue, q: string) => {
    const next = new URLSearchParams()
    if (c !== 'all') next.set('categoria', c)
    if (q) next.set('busca', q)
    setParams(next, { replace: true })
  }

  const items = useMemo(() => projects.filter((p) => {
    if (cat !== 'all' && !p.categories.includes(cat)) return false
    if (!query.trim()) return true
    const hay = norm([p.name, p.client, l(p.summary), l(p.industry)].join(' '))
    return hay.includes(norm(query.trim()))
  }), [cat, query, lang]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <main className="page">
      <section className="section section--page">
        <div className="container">
          <header className="plist__head">
            <SplitText as="h1" text={t('allProjects')} immediate key={t('allProjects')} />
            <p>{t('allProjectsText')}</p>
              <form className="search" role="search" onSubmit={(e) => { e.preventDefault(); (document.activeElement as HTMLElement | null)?.blur(); scrollToEl(document.querySelector('.plist__filters')) }}>
                <Search size={18} className="search__ico" />
                <input type="search" value={query} placeholder={t('searchPlaceholder')} aria-label={t('searchPlaceholder')} onChange={(e) => { setQuery(e.target.value); update(cat, e.target.value) }} />
                {query && <button type="button" className="search__clear" aria-label={t('clearSearch')} onClick={() => { setQuery(''); update(cat, '') }}><Close size={15} /></button>}
                <button type="submit" className="search__go" aria-label={t('searchPlaceholder')}><ArrowRight size={17} /></button>
              </form>
          </header>
          <div className="plist__filters">
            <Filters value={cat} onChange={(c) => update(c, query)} />
          </div>
          {items.length ? <ProjectGrid items={items} /> : <p className="plist__empty">{t('noResults')}</p>}
        </div>
      </section>
      <Contact />
    </main>
  )
}
