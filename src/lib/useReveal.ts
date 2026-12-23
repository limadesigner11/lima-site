import { useEffect } from 'react'

/**
 * Anima elementos com [data-reveal] quando entram na tela.
 * Variantes (valor do atributo): "" (sobe com blur), "clip" (imagem abre como cortina), "fade".
 * Irmãos entram em sequência (atraso automático).
 */
export function useReveal(deps: unknown[] = []) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)'))
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.classList.add('is-in')); return
    }
    els.forEach((el) => {
      if (el.style.getPropertyValue('--d')) return
      const sibs = Array.from(el.parentElement?.children ?? []).filter((c) => c.hasAttribute('data-reveal'))
      el.style.setProperty('--d', `${Math.min(sibs.indexOf(el), 6) * 0.08}s`)
    })
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
