import { createElement, Fragment, type ElementType } from 'react'

/**
 * Título que entra palavra por palavra, subindo de dentro de uma "máscara".
 * Anima quando o elemento ganha a classe .is-in (via useReveal) ou já nasce com ela (hero).
 */
export default function SplitText({ text, as = 'h2', className = '', immediate = false, delay = 0 }: { text: string; as?: ElementType; className?: string; immediate?: boolean; delay?: number }) {
  const words = text.split(' ')
  return createElement(
    as,
    { className: `split ${immediate ? 'is-in' : ''} ${className}`, 'data-reveal': immediate ? undefined : 'split', 'aria-label': text },
    words.map((w, i) => (
      <Fragment key={`${w}-${i}`}>
        <span className="split__w" aria-hidden>
          <span style={{ transitionDelay: `${delay + i * 0.045}s` }}>{w}</span>
        </span>{i < words.length - 1 ? ' ' : ''}
      </Fragment>
    )),
  )
}
