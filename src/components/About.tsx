import { useState } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import { jobs, pillars, socials, tools } from '../data/content'
import { asset } from '../lib/asset'
import SplitText from './SplitText'
import Badge from './Badge'
import { ArrowUpRight, Behance, LinkedIn, Medium } from './Icons'

export default function About() {
  const { t, l } = useI18n()
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="section about" id="sobre">
      {/* Foto em metade da tela + texto na outra metade */}
      <div className="abt">
        <figure className="abt__photo" data-reveal="clip">
          <img src={asset('images/about.webp')} alt="Matheus Lima" width={1100} height={1270} loading="lazy" />
        </figure>
        <div className="abt__text">
          <div data-reveal><Badge>{t('aboutEyebrow')}</Badge></div>
          <SplitText className="abt__title" text={t('aboutTitle')} key={t('aboutTitle')} />
          <p className="abt__lead" data-reveal>{t('aboutP1')}</p>
          <p data-reveal>{t('aboutP2')}</p>
          <p data-reveal>{t('aboutP3')}</p>
          <div className="abt__social" data-reveal>
            <a href={socials.linkedin} target="_blank" rel="noreferrer"><LinkedIn /> LinkedIn</a>
            <a href={socials.behance} target="_blank" rel="noreferrer"><Behance size={17} /> Behance</a>
            <a href={socials.medium} target="_blank" rel="noreferrer"><Medium /> Medium</a>
          </div>
        </div>
      </div>

      <div className="container abt__blocks">
        {/* Experiência: largura total */}
        <div className="xp" data-reveal>
          <header className="blk__head">
            <h3>{t('experience')}</h3>
            <a className="blk__link" href={socials.linkedin} target="_blank" rel="noreferrer"><span>{t('expMore')}</span> <ArrowUpRight size={16} /></a>
          </header>
          <ol className="xp__list">
            {jobs.map((j) => (
              <li className="xp__item" key={j.company}>
                <span className="xp__logo"><img src={asset(`logos/${j.logo}`)} alt="" /></span>
                <strong className="xp__company">{j.company}</strong>
                <span className="xp__role">{l(j.role)}</span>
                <span className={`xp__period ${j.current ? 'is-current' : ''}`}>{j.current && <i aria-hidden />}{l(j.period)}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Como eu trabalho: sanfona com + */}
        <div className="hw">
          <header className="hw__head" data-reveal>
            <h3>{t('pillars')}</h3>
          </header>
          <ul className="hw__list" data-reveal>
            {pillars.map((p, i) => {
              const isOpen = open === i
              return (
                <li key={p.title.pt} className={`hw__item ${isOpen ? 'is-open' : ''}`}>
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
                    <span className="hw__title">{l(p.title)}</span>
                    <span className="hw__plus" aria-hidden><i /><i /></span>
                  </button>
                  <div className="hw__body"><div><p>{l(p.text)}</p></div></div>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Ferramentas: grade de ícones */}
        <div className="tl">
          <header className="blk__head" data-reveal>
            <h3>{t('toolsTitle')}</h3>
          </header>
          <ul className="tl__grid">
            {tools.map((tool) => (
              <li key={tool.name} className="tl__item" data-reveal>
                <img src={asset(`tools/${tool.file}`)} alt="" width={56} height={56} loading="lazy" />
                <span>{tool.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
