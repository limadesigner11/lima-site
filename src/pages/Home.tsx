import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/Hero'
import Clients from '../components/Clients'
import Works from '../components/Works'
import About from '../components/About'
import Services from '../components/Services'
import Testimonials from '../components/Testimonials'
import Contact from '../components/Contact'
import { useReveal } from '../lib/useReveal'
import { useI18n } from '../i18n/I18nProvider'
import { scrollToEl } from '../lib/smooth'

export default function Home() {
  const { state } = useLocation() as { state: { scrollTo?: string } | null }
  const { lang } = useI18n()
  useReveal([lang])

  useEffect(() => {
    document.title = 'Matheus Lima — Product Designer | ' + (lang === 'pt' ? 'Design com propósito' : 'Purposeful design')
  }, [lang])

  useEffect(() => {
    if (state?.scrollTo) {
      const id = state.scrollTo
      // Vindo de outra página: espera a home montar, rola e confere de novo
      // (imagens carregando podem mudar a altura da página no caminho)
      const t1 = setTimeout(() => scrollToEl(document.getElementById(id)), 120)
      const t2 = setTimeout(() => {
        const el = document.getElementById(id)
        if (el && Math.abs(el.getBoundingClientRect().top - 88) > 12) scrollToEl(el)
      }, 1700)
      return () => { clearTimeout(t1); clearTimeout(t2) }
    }
  }, [state])

  return (
    <main>
      <Hero />
      <Clients />
      <Works />
      <About />
      <Services />
      <Testimonials />
      <Contact />
    </main>
  )
}
