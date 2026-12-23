import { useEffect, useRef } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import { services } from '../data/content'
import { asset } from '../lib/asset'
import { useSectionNav } from '../lib/useSectionNav'
import Badge from './Badge'
import SplitText from './SplitText'
import { ArrowUpRight } from './Icons'
import { Link } from 'react-router-dom'
import { flame } from '../data/flame'

export default function Services() {
  const { t, l } = useI18n()
  const go = useSectionNav()
  const stack = useRef<HTMLDivElement>(null)

  // Ao empilhar, o card de trás diminui e escurece um pouco
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let id = 0
    const update = () => {
      const cards = Array.from(stack.current?.querySelectorAll<HTMLElement>('.scard') ?? [])
      cards.forEach((card, i) => {
        const next = cards[i + 1]
        if (!next) return
        const r = card.getBoundingClientRect(), n = next.getBoundingClientRect()
        const p = Math.min(1, Math.max(0, 1 - (n.top - r.top) / r.height))
        card.style.setProperty('--p', p.toFixed(3))
      })
      id = 0
    }
    const onScroll = () => { if (!id) id = requestAnimationFrame(update) }
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(id) }
  }, [])

  return (
    <section className="section services" id="servicos">
      <div className="container">
        <header className="section__head section__head--center">
          <Badge>{t('servicesEyebrow')}</Badge>
          <SplitText text={t('servicesTitle')} key={t('servicesTitle')} />
        </header>
        <div className="stack" ref={stack}>
          {services.map((s, i) => (
            <article className="scard" key={s.eyebrow.pt} style={{ top: `calc(var(--nav-h) + ${16 + i * 18}px)` }}>
              <img className="scard__bg" style={s.image.includes('flame') ? { objectPosition: '88% 45%' } : undefined} src={asset(s.image)} alt="" loading="lazy" />
              <div className="scard__shade" aria-hidden />
              <div className="scard__body">
                <Badge>{l(s.eyebrow)}</Badge>
                <h3>{l(s.title)}</h3>
                <p>{l(s.text)}</p>
                <div className="scard__actions">
                  <button type="button" className="btn btn--light" onClick={() => go('contato')}><span className="roll"><span className="roll__in" data-text={t('heroCta')}>{t('heroCta')}</span></span> <ArrowUpRight size={16} className="btn__arrow" /></button>
                  {s.image.includes('flame') && (
                    <Link to="/flame" className="btn btn--ghost"><span className="roll"><span className="roll__in" data-text={l(flame.knowFlame)}>{l(flame.knowFlame)}</span></span> <ArrowUpRight size={16} className="btn__arrow" /></Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
