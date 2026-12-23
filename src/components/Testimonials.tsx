import { useCallback, useEffect, useRef, useState } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import { testimonials } from '../data/content'
import { asset } from '../lib/asset'
import Badge from './Badge'
import SplitText from './SplitText'
import { ArrowLeft, ArrowRight } from './Icons'

type Phase = 'idle' | 'out' | 'in'

/** Um depoimento por vez. Ao trocar, as palavras saem borrando e as novas entram em sequência. */
export default function Testimonials() {
  const { t, l } = useI18n()
  const [index, setIndex] = useState(0)
  const [phase, setPhase] = useState<Phase>('in')
  const [dir, setDir] = useState<1 | -1>(1)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const busy = useRef(false)
  const touch = useRef<number | null>(null)
  const total = testimonials.length
  const q = testimonials[index]
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const go = useCallback((d: 1 | -1, to?: number) => {
    if (busy.current) return
    const next = to ?? (index + d + total) % total
    if (next === index) return
    setDir(d)
    if (reduce) { setIndex(next); return }
    busy.current = true
    setPhase('out')
    setTimeout(() => {
      setIndex(next)
      setPhase('in')
      setTimeout(() => { busy.current = false }, 650)
    }, 380)
  }, [index, total, reduce])

  // só roda sozinho quando o carrossel está na tela
  useEffect(() => {
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // troca sozinho a cada 8s (pausa com o mouse em cima)
  const running = visible && !paused
  useEffect(() => {
    if (!running || reduce) return
    const id = setTimeout(() => go(1), 8000)
    return () => clearTimeout(id)
  }, [index, running, go, reduce])

  const words = l(q.quote).split(' ')

  return (
    <section className="section testimonials" aria-roledescription="carousel" aria-label={t('testimonialsEyebrow')}>
      <div className="container">
        <header className="section__head section__head--center">
          <Badge>{t('testimonialsEyebrow')}</Badge>
          <SplitText text={t('testimonialsTitle')} key={t('testimonialsTitle')} />
        </header>

        <div
          ref={box}
          className={`tslider is-${phase}`}
          style={{ ['--dir' as string]: dir }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }}
          onTouchStart={(e) => { touch.current = e.touches[0].clientX }}
          onTouchEnd={(e) => { if (touch.current === null) return; const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); touch.current = null }}
          data-reveal
        >
          <button type="button" className="tslider__nav tslider__nav--prev" onClick={() => go(-1)} aria-label={t('prev')}><ArrowLeft size={20} /></button>

          <figure className="tslider__stage" aria-live="polite" key={`${index}-${l(q.quote).slice(0, 6)}`}>
            <blockquote className="tslider__quote">
              <span className="tslider__mark" aria-hidden>“</span>
              {words.map((w, i) => (
                <span className="tw" key={i} style={{ ['--i' as string]: i }}>{w}{i < words.length - 1 ? ' ' : ''}</span>
              ))}
              <span className="tslider__mark" aria-hidden>”</span>
            </blockquote>
            <figcaption className="tslider__author">
              <img src={asset(q.photo)} alt="" width={56} height={56} />
              <span><strong>{q.name}</strong><small>{l(q.role)}</small></span>
            </figcaption>
          </figure>

          <button type="button" className="tslider__nav tslider__nav--next" onClick={() => go(1)} aria-label={t('next')}><ArrowRight size={20} /></button>
        </div>

        <div className="tslider__dots" role="tablist">
          {testimonials.map((x, i) => (
            <button key={x.name} type="button" role="tab" aria-selected={i === index} aria-label={x.name} className={i === index ? 'is-active' : ''} onClick={() => go(i > index ? 1 : -1, i)}>
              <span key={running && !reduce ? 'run' : 'stop'} className={running && !reduce ? 'is-running' : ''} />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
