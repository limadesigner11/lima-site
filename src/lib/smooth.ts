import Lenis from 'lenis'

/** Rolagem suave (Lenis). Fica desligada para quem prefere menos movimento. */
let lenis: Lenis | null = null

export function startSmoothScroll() {
  if (lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true })
  let id = 0
  const raf = (time: number) => { lenis?.raf(time); id = requestAnimationFrame(raf) }
  id = requestAnimationFrame(raf)
  return () => { cancelAnimationFrame(id); lenis?.destroy(); lenis = null }
}

export const NAV_OFFSET = -88

/** Rola até um elemento (usa o Lenis quando ativo; ele já desconta a altura do menu pelo scroll-padding). */
export function scrollToEl(el: HTMLElement | null, offset = NAV_OFFSET) {
  if (!el) return
  if (lenis) { lenis.start(); lenis.resize(); lenis.scrollTo(el, { duration: 1.4, force: true }) }
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: 'smooth' })
}

export function scrollToTop(immediate = false) {
  if (lenis) { lenis.start(); lenis.scrollTo(0, { immediate, duration: 1.4, force: true }) }
  else window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' })
}

export function pauseScroll(paused: boolean) {
  if (!lenis) return
  if (paused) lenis.stop()
  else lenis.start()
}
