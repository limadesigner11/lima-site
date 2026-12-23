/** Marca Lima (o "L" em dois paralelogramos), igual à do site atual. */
export default function LimaLogo({ size = 34, accent = false }: { size?: number; accent?: boolean }) {
  return (
    <svg width={size} height={(size * 92) / 108} viewBox="0 0 108 92" fill="none" aria-hidden>
      <path d="M34 3H75L45 65H3Z" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
      <path d="M42 60H104L90 88H28Z" fill={accent ? 'var(--red)' : 'currentColor'} stroke={accent ? 'var(--red)' : 'currentColor'} strokeWidth="5" strokeLinejoin="round" />
    </svg>
  )
}
