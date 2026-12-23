type P = { size?: number; className?: string }
const s = (size = 16) => ({ width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true })

export const ArrowUpRight = ({ size, className }: P) => <svg {...s(size)} className={className}><path d="M7 17 17 7M8 7h9v9" /></svg>
export const ArrowRight = ({ size, className }: P) => <svg {...s(size)} className={className}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
export const ArrowLeft = ({ size, className }: P) => <svg {...s(size)} className={className}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
export const ArrowUp = ({ size, className }: P) => <svg {...s(size)} className={className}><path d="M12 19V5M6 11l6-6 6 6" /></svg>
export const ChevronDown = ({ size, className }: P) => <svg {...s(size)} className={className}><path d="m6 9 6 6 6-6" /></svg>
export const ChevronsDown = ({ size, className }: P) => <svg {...s(size)} className={className}><path d="m7 7 5 5 5-5M7 13l5 5 5-5" /></svg>
export const Globe = ({ size, className }: P) => <svg {...s(size)} className={className}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>
export const Menu = ({ size, className }: P) => <svg {...s(size)} className={className}><path d="M4 8h16M4 16h16" /></svg>
export const Close = ({ size, className }: P) => <svg {...s(size)} className={className}><path d="M6 6l12 12M18 6 6 18" /></svg>
export const Search = ({ size, className }: P) => <svg {...s(size)} className={className}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
export const Check = ({ size, className }: P) => <svg {...s(size)} className={className}><path d="m5 12 5 5 9-10" /></svg>
export const Mail = ({ size, className }: P) => <svg {...s(size)} className={className}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>

export const IconWebsite = ({ size = 14 }: P) => <svg {...s(size)}><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M3 9h18M7 6.5h.01M10 6.5h.01" /></svg>
export const IconApp = ({ size = 14 }: P) => <svg {...s(size)}><rect x="6.5" y="2.5" width="11" height="19" rx="2.5" /><path d="M11 18.5h2" /></svg>
export const IconBranding = ({ size = 14 }: P) => <svg {...s(size)}><path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 2-2 0-1.6-1.8-1.6-1.8-3.2 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4C21 6.4 17 3 12 3Z" /><circle cx="7.5" cy="11" r="1" /><circle cx="10" cy="7" r="1" /><circle cx="14.5" cy="7" r="1" /></svg>

const f = (size = 16) => ({ width: size, height: size, viewBox: '0 0 20 20', fill: 'currentColor', 'aria-hidden': true })
export const LinkedIn = ({ size }: P) => <svg {...f(size)}><circle cx="4.6" cy="4.8" r="1.6" /><rect x="3.3" y="7.6" width="2.6" height="8.6" rx=".3" /><path d="M8.3 7.6h2.5v1.2c.5-.8 1.4-1.4 2.7-1.4 2.4 0 3 1.6 3 3.7v5.1h-2.6v-4.5c0-1.1-.1-2-1.3-2-1.3 0-1.7.9-1.7 2v4.5H8.3z" /></svg>
export const Medium = ({ size }: P) => <svg {...f(size)}><ellipse cx="5.6" cy="10" rx="4" ry="4.6" /><ellipse cx="13.2" cy="10" rx="2.2" ry="4.4" /><rect x="17.2" y="5.6" width="1.5" height="8.8" rx=".75" /></svg>
/** Ícone oficial do Behance (Simple Icons) */
export const Behance = ({ size = 16 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M16.969 16.927a2.561 2.561 0 0 0 1.901.677 2.501 2.501 0 0 0 1.531-.475c.362-.235.636-.584.779-.99h2.585a5.091 5.091 0 0 1-1.9 2.896 5.292 5.292 0 0 1-3.091.88 5.839 5.839 0 0 1-2.284-.433 4.871 4.871 0 0 1-1.723-1.211 5.657 5.657 0 0 1-1.08-1.874 7.057 7.057 0 0 1-.383-2.393c-.005-.8.129-1.595.396-2.349a5.313 5.313 0 0 1 5.088-3.604 4.87 4.87 0 0 1 2.376.563c.661.362 1.231.87 1.668 1.485a6.2 6.2 0 0 1 .943 2.133c.194.821.263 1.666.205 2.508h-7.699c-.063.79.184 1.574.688 2.187ZM6.947 4.084a8.065 8.065 0 0 1 1.928.198 4.29 4.29 0 0 1 1.49.638c.418.303.748.711.958 1.182.241.579.357 1.203.341 1.83a3.506 3.506 0 0 1-.506 1.961 3.726 3.726 0 0 1-1.503 1.287 3.588 3.588 0 0 1 2.027 1.437c.464.747.697 1.615.67 2.494a4.593 4.593 0 0 1-.423 2.032 3.945 3.945 0 0 1-1.163 1.413 5.114 5.114 0 0 1-1.683.807 7.135 7.135 0 0 1-1.928.259H0V4.084h6.947Zm-.235 12.9c.308.004.616-.029.916-.099a2.18 2.18 0 0 0 .766-.332c.228-.158.411-.371.534-.619.142-.317.208-.663.191-1.009a2.08 2.08 0 0 0-.642-1.715 2.618 2.618 0 0 0-1.696-.505h-3.54v4.279h3.471Zm13.635-5.967a2.13 2.13 0 0 0-1.654-.619 2.336 2.336 0 0 0-1.163.259 2.474 2.474 0 0 0-.738.62 2.359 2.359 0 0 0-.396.792c-.074.239-.12.485-.137.734h4.769a3.239 3.239 0 0 0-.679-1.785l-.002-.001Zm-13.813-.648a2.254 2.254 0 0 0 1.423-.433c.399-.355.607-.88.56-1.413a1.916 1.916 0 0 0-.178-.891 1.298 1.298 0 0 0-.495-.533 1.851 1.851 0 0 0-.711-.274 3.966 3.966 0 0 0-.835-.073H3.241v3.631h3.293v-.014ZM21.62 5.122h-5.976v1.527h5.976V5.122Z" /></svg>
)
export const WhatsApp = ({ size }: P) => <svg {...f(size)}><path d="M10 1.8a8.1 8.1 0 0 0-7 12.2L1.8 18.2l4.3-1.1A8.1 8.1 0 1 0 10 1.8Zm0 14.8c-1.3 0-2.5-.3-3.5-1l-.3-.1-2.5.7.7-2.4-.2-.3A6.7 6.7 0 1 1 10 16.6Zm3.7-5c-.2-.1-1.2-.6-1.4-.7-.2-.1-.3-.1-.5.1l-.6.8c-.1.1-.2.2-.4.1a5.5 5.5 0 0 1-2.7-2.4c-.2-.4.2-.3.6-1.1.1-.1 0-.3 0-.4l-.6-1.5c-.2-.4-.3-.3-.5-.3h-.4c-.1 0-.4 0-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.1 1.6 2.5 4 3.5 1.5.6 2.1.7 2.8.6.5-.1 1.2-.5 1.4-1 .2-.5.2-.9.1-1l-.3-.2Z" /></svg>

export const categoryIcon = { website: IconWebsite, app: IconApp, branding: IconBranding }
