import { useEffect, useRef } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import { useSectionNav } from '../lib/useSectionNav'
import { asset } from '../lib/asset'
import SplitText from './SplitText'
import Magnetic from './Magnetic'
import { ArrowUpRight, ChevronsDown } from './Icons'

export default function Hero() {
  const { t, lang } = useI18n()
  const go = useSectionNav()
  const media = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // leve parallax da imagem ao rolar
    const onScroll = () => {
      const y = Math.min(window.scrollY, window.innerHeight)
      if (media.current) media.current.style.transform = `translate3d(0, ${y * 0.25}px, 0) scale(${1 + y / 6000})`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section className="hero" id="inicio">
      <div className="hero__media" ref={media} aria-hidden>
        <img src={asset('images/hero.webp')} alt="" width={1536} height={1024} fetchPriority="high" />
      </div>
      <div className="hero__shade" aria-hidden />
      <div className="container hero__content" key={lang}>
        <SplitText as="h1" text={t('heroTitle')} immediate delay={0.25} />
        <div className="hero__bottom">
          <p className="enter" style={{ animationDelay: '.7s' }}>{t('heroText')}</p>
          <div className="hero__ctas enter" style={{ animationDelay: '.85s' }}>
            <Magnetic><button type="button" className="btn btn--red btn--lg" onClick={() => go('contato')}><span className="roll"><span className="roll__in" data-text={t('heroCta')}>{t('heroCta')}</span></span> <ArrowUpRight size={18} className="btn__arrow" /></button></Magnetic>
            <Magnetic><button type="button" className="btn btn--ghost btn--lg" onClick={() => go('projetos')}><span className="roll"><span className="roll__in" data-text={t('heroExplore')}>{t('heroExplore')}</span></span> <ChevronsDown size={16} className="btn__bounce" /></button></Magnetic>
          </div>
        </div>
      </div>
    </section>
  )
}
