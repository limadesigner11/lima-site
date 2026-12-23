/* Bandeiras em SVG (emojis de bandeira não aparecem no Windows). */
export const FlagBR = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={(size * 14) / 20} viewBox="0 0 20 14" aria-hidden className="flag">
    <rect width="20" height="14" rx="2" fill="#009C3B" />
    <path d="M10 1.8 18 7l-8 5.2L2 7z" fill="#FFDF00" />
    <circle cx="10" cy="7" r="3.1" fill="#002776" />
    <path d="M7.05 6.2c1.9-.3 4.2.1 5.9 1.1" stroke="#fff" strokeWidth=".6" fill="none" />
  </svg>
)

export const FlagUS = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={(size * 14) / 20} viewBox="0 0 20 14" aria-hidden className="flag">
    <defs><clipPath id="us-r"><rect width="20" height="14" rx="2" /></clipPath></defs>
    <g clipPath="url(#us-r)">
      <rect width="20" height="14" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((y) => <rect key={y} y={y * 1.0769} width="20" height="1.0769" fill="#B22234" />)}
      <rect width="8.6" height="7.54" fill="#3C3B6E" />
      {[1.2, 3.1, 5, 6.9].map((x) => [1.3, 3.1, 4.9, 6.5].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r=".42" fill="#fff" />))}
    </g>
  </svg>
)
