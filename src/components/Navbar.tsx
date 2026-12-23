import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'
import { useSectionNav } from '../lib/useSectionNav'
import { asset } from '../lib/asset'
import { socials } from '../data/content'
import LangSwitch from './LangSwitch'
import Magnetic from './Magnetic'
import { pauseScroll, scrollToTop } from '../lib/smooth'
import { Behance, Close, Menu } from './Icons'

export default function Navbar() {
  const { t } = useI18n()
  const go = useSectionNav()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  // "Projetos" leva para a página com todos os projetos
  const openProjects = () => (pathname === '/projetos' ? scrollToTop() : navigate('/projetos'))
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    pauseScroll(open)
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const links = [
    { label: t('navWorks'), action: openProjects, active: pathname.startsWith('/projetos') },
    { label: t('navAbout'), action: () => go('sobre') },
    { label: t('navServices'), action: () => go('servicos') },
    { label: t('navDS'), action: () => (pathname === '/flame' ? scrollToTop() : navigate('/flame')), active: pathname === '/flame' },
  ]
  // Fecha o menu e só depois rola: com o menu aberto a rolagem fica travada,
  // então destrava na hora e espera o próximo quadro para medir a seção.
  const click = (fn: () => void) => () => {
    setOpen(false)
    document.body.style.overflow = ''
    pauseScroll(false)
    requestAnimationFrame(() => requestAnimationFrame(fn))
  }

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="nav__bar">
        <Link to="/" className="nav__brand" aria-label="Matheus Lima — início">
          <img src={asset('images/portrait.webp')} alt="" width={40} height={40} />
          <span><strong>Matheus Lima</strong><small>{t('role')}</small></span>
        </Link>

        <nav className="nav__links" aria-label="Principal">
          {links.map((l) => <button key={l.label} type="button" className={l.active ? 'is-active' : ''} onClick={l.action}>{l.label}</button>)}
          <a href={socials.medium} target="_blank" rel="noreferrer">{t('navArticles')}</a>
        </nav>

        <div className="nav__actions">
          <LangSwitch />
          <a className="btn btn--ghost btn--sm" href={socials.behance} target="_blank" rel="noreferrer"><Behance size={17} /> {t('navBehance')}</a>
          <Magnetic><button type="button" className="btn btn--red btn--sm" onClick={() => go('contato')}><span className="roll"><span className="roll__in" data-text={t('navCta')}>{t('navCta')}</span></span></button></Magnetic>
        </div>

        <button type="button" className="nav__toggle" aria-label={open ? t('closeMenu') : t('openMenu')} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? <Close size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <div className="nav__sheet" aria-hidden={!open}>
        <nav className="nav__sheet-links">
          {links.map((l) => <button key={l.label} type="button" onClick={click(l.action)} tabIndex={open ? 0 : -1}>{l.label}</button>)}
          <a href={socials.medium} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>{t('navArticles')}</a>
        </nav>
        <div className="nav__sheet-foot">
          <LangSwitch up full />
          <a className="btn btn--ghost" href={socials.behance} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}><Behance size={17} /> {t('navBehance')}</a>
          <button type="button" className="btn btn--red" onClick={click(() => go('contato'))} tabIndex={open ? 0 : -1}>{t('navCta')}</button>
        </div>
      </div>
    </header>
  )
}
