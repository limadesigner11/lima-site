import { useI18n } from '../i18n/I18nProvider'
import { scrollToEl } from '../lib/smooth'
import { asset } from '../lib/asset'
import { flame } from '../data/flame'
import Badge from '../components/Badge'
import SplitText from '../components/SplitText'
import Magnetic from '../components/Magnetic'
import FlameLogo from '../components/FlameLogo'
import FlameDemo from '../components/FlameDemo'
import { flameArt } from '../components/FlameArt'
import Contact from '../components/Contact'
import { useReveal } from '../lib/useReveal'
import { ArrowUpRight, ChevronsDown } from '../components/Icons'

export default function FlamePage() {
  const { l, lang } = useI18n()
  const toContact = () => scrollToEl(document.getElementById('contato'))
  useReveal([lang])

  return (
    <main className="flame">
      {/* Abertura */}
      <section className="flh">
        <img className="flh__bg" src={asset('images/flame-hero.webp')} alt="" aria-hidden />
        <div className="flh__shade" aria-hidden />
        <div className="container flh__inner" key={lang}>
          <div className="enter" style={{ animationDelay: '.15s' }}><Badge><span>Flame<sup className="flh__sup">DS</sup></span></Badge></div>
          <SplitText as="h1" className="flh__title" text={l(flame.title)} immediate delay={0.25} />
          <p className="flh__lead enter" style={{ animationDelay: '.6s' }}>{l(flame.lead)}</p>
          <div className="flh__ctas enter" style={{ animationDelay: '.75s' }}>
            <Magnetic><button type="button" className="btn btn--red btn--lg" onClick={() => scrollToEl(document.getElementById('teste'))}><span className="roll"><span className="roll__in" data-text={l(flame.ctaTry)}>{l(flame.ctaTry)}</span></span> <ChevronsDown size={16} className="btn__bounce" /></button></Magnetic>
            <Magnetic><button type="button" className="btn btn--ghost btn--lg" onClick={toContact}><span className="roll"><span className="roll__in" data-text={l(flame.ctaTalk)}>{l(flame.ctaTalk)}</span></span> <ArrowUpRight size={16} className="btn__arrow" /></button></Magnetic>
          </div>
        </div>
      </section>

      {/* Números */}
      <section className="container fls">
        {flame.stats.map((s) => (
          <div className="fls__item" key={s.n} data-reveal>
            <strong>{s.n}</strong>
            <span>{l(s.label)}</span>
          </div>
        ))}
      </section>

      {/* Demo interativa */}
      <section className="section container" id="teste">
        <header className="flsec__head">
          <div data-reveal><Badge>{l(flame.demoEyebrow)}</Badge></div>
          <SplitText text={l(flame.demoTitle)} key={`d-${lang}`} />
          <p data-reveal>{l(flame.demoText)}</p>
        </header>
        <FlameDemo />
      </section>

      {/* Arquitetura */}
      <section className="section container">
        <header className="flsec__head">
          <div data-reveal><Badge>{l(flame.layersEyebrow)}</Badge></div>
          <SplitText text={l(flame.layersTitle)} key={`a-${lang}`} />
        </header>
        <ol className="fll">
          {flame.layers.map((layer, i) => (
            <li className="fll__item" key={layer.name} data-reveal>
              <div className="fll__art" aria-hidden>{(() => { const Art = flameArt[i]; return <Art /> })()}</div>
              <strong>{layer.name}</strong>
              <p>{l(layer.text)}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* IA */}
      <section className="section container">
        <div className="flai">
          <header className="flsec__head flsec__head--left">
            <div data-reveal><Badge>{l(flame.aiEyebrow)}</Badge></div>
            <SplitText text={l(flame.aiTitle)} key={`i-${lang}`} />
            <p data-reveal>{l(flame.aiText)}</p>
            <ul className="flai__roles" data-reveal>
              {flame.roles.map((r) => <li key={r}>{r}</li>)}
            </ul>
          </header>
          <div className="flai__cards">
            {flame.aiCards.map((c) => (
              <article className="flai__card" key={c.name} data-reveal>
                <span className="flai__glow" aria-hidden />
                <strong>{c.name}</strong>
                <p>{l(c.text)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Princípios */}
      <section className="section container">
        <header className="flsec__head">
          <div data-reveal><Badge>{l(flame.rulesEyebrow)}</Badge></div>
          <SplitText text={l(flame.rulesTitle)} key={`r-${lang}`} />
        </header>
        <div className="flr">
          {flame.rules.map((r) => (
            <article className="flr__item" key={r.title.pt} data-reveal>
              <strong>{l(r.title)}</strong>
              <p>{l(r.text)}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Chamada */}
      <section className="section container">
        <div className="flcta" data-reveal>
          <span className="flcta__beam" aria-hidden />
          <span className="flcta__arc flcta__arc--l" aria-hidden />
          <span className="flcta__arc flcta__arc--r" aria-hidden />
          <FlameLogo className="flcta__logo" />
          <h2>{l(flame.ctaTitle)}</h2>
          <p>{l(flame.ctaText)}</p>
          <button type="button" className="btn btn--flame btn--lg" onClick={toContact}><span className="roll"><span className="roll__in" data-text={l(flame.ctaBtn)}>{l(flame.ctaBtn)}</span></span> <ArrowUpRight size={16} className="btn__arrow" /></button>
        </div>
      </section>

      <Contact />
    </main>
  )
}
