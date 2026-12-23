import { useEffect, useRef } from 'react'

/** Anel que segue o cursor e cresce sobre links e botões (só em mouse). */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = ref.current!
    let x = -100, y = -100, cx = x, cy = y, id = 0
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY
      const t = e.target as HTMLElement
      el.classList.toggle('is-link', !!t.closest('a, button, [role="option"], input, textarea, select'))
      el.classList.toggle('is-hidden', !!t.closest('.pcard__media'))
      el.classList.add('is-on')
    }
    const out = () => el.classList.remove('is-on')
    const loop = () => { cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`; id = requestAnimationFrame(loop) }
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', out)
    id = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(id); window.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', out) }
  }, [])
  return <div className="cursor" ref={ref} aria-hidden><span /></div>
}
