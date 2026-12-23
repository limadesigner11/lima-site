import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'
import { footerWords } from '../i18n/strings'
import { contact, socials } from '../data/content'
import { useSectionNav } from '../lib/useSectionNav'
import { asset } from '../lib/asset'
import { scrollToEl, scrollToTop } from '../lib/smooth'
import LangSwitch from './LangSwitch'
import { ArrowUp, Behance, LinkedIn, Medium } from './Icons'

/** Rodapé do site atual (palavra que gira + "Matheus Lima" gigante), no novo visual. */
export default function Footer() {
  const { t, l } = useI18n()
  const go = useSectionNav()
  const [word, setWord] = useState(0)
  const mark = useRef<HTMLDivElement>(null)

  // "Matheus Lima" sobe conforme o rodapé aparece
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let id = 0
    const update = () => {
      const el = mark.current; id = 0
      if (!el) return
      const r = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (r.height + 160)))
      el.style.setProperty('--p', p.toFixed(3))
    }
    const onScroll = () => { if (!id) id = requestAnimationFrame(update) }
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(id) }
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setWord((w) => (w + 1) % footerWords.length), 2600)
    return () => clearInterval(id)
  }, [])

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <p className="footer__lead" data-reveal>
            <span className="footer__with">{t('footerWith')}{' '}
              <span className="footer__words" aria-live="polite">
                {footerWords.map((w, i) => <span key={w.pt} className={i === word ? 'is-on' : ''} aria-hidden={i !== word}>{l(w)}</span>)}
              </span>
            </span>
            <span className="footer__red">{t('footerLine')}</span>
          </p>
          <button type="button" className="footer__top-btn" onClick={() => scrollToTop()} aria-label={t('backToTop')}><ArrowUp size={18} /></button>
        </div>

        <div className="footer__cols" data-reveal>
          <div>
            <small>{t('footerEmail')}</small>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
          <div>
            <small>{t('footerContact')}</small>
            <a href="#contato" onClick={(e) => { e.preventDefault(); const el = document.getElementById('contato'); if (el) scrollToEl(el); else go('contato') }}>{t('footerContactLink')}</a>
          </div>
          <div>
            <small>{t('footerSocial')}</small>
            <div className="footer__social">
              <a href={socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedIn /></a>
              <a href={socials.behance} target="_blank" rel="noreferrer" aria-label="Behance"><Behance size={17} /></a>
              <a href={socials.medium} target="_blank" rel="noreferrer" aria-label="Medium"><Medium /></a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <div>
            <small>{t('footerMenu')}</small>
            <nav className="footer__menu">
              <Link to="/projetos">{t('navWorks')}</Link>
              <button type="button" onClick={() => go('servicos')}>{t('footerFullServices')}</button>
              <button type="button" onClick={() => go('contato')}>{t('footerContact')}</button>
              <a href={socials.medium} target="_blank" rel="noreferrer">{t('navArticles')}</a>
            </nav>
          </div>
          <div className="footer__meta">
            <LangSwitch up />
            <span>© {new Date().getFullYear()} Matheus Lima</span>
          </div>
        </div>
      </div>
      <div className="footer__wordmark" aria-hidden ref={mark}>
        <img src={asset('logos/matheus-lima-wordmark.svg')} alt="" />
      </div>
    </footer>
  )
}
