import { useMemo, useState } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import { flame } from '../data/flame'
import { Check, Search, ArrowRight } from './Icons'
import '@fontsource/poppins/latin-400.css'
import '@fontsource/poppins/latin-500.css'
import '@fontsource/poppins/latin-600.css'

/* Demonstração interativa: peças desenhadas para este site (não é o pacote do Flame).
   Cada peça só lê variáveis (--p-*, --fx-radius, --fx-font), como um design system de verdade. */

const PRESETS = [
  { name: 'Flame', hex: '#F54A00' },
  { name: 'Lima', hex: '#C8160C' },
  { name: 'Ocean', hex: '#2563EB' },
  { name: 'Forest', hex: '#059669' },
  { name: 'Violet', hex: '#7C3AED' },
]
const FONTS = [
  { id: 'poppins', label: 'Poppins', css: '"Poppins", system-ui, sans-serif' },
  { id: 'outfit', label: 'Outfit', css: '"Outfit Variable", "Outfit", system-ui, sans-serif' },
  { id: 'system', label: 'System', css: 'system-ui, -apple-system, "Segoe UI", sans-serif' },
]

function toHsl(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16) / 255, g = parseInt(hex.slice(3, 5), 16) / 255, b = parseInt(hex.slice(5, 7), 16) / 255
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2
  let h = 0, s = 0
  if (mx !== mn) {
    const d = mx - mn
    s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn)
    h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4
    h *= 60
  }
  return { h, s: s * 100, l: l * 100 }
}

/** Gera a escala 50–900 a partir de uma cor (a 600 é a própria cor). */
function scale(hex: string) {
  const { h, s, l } = toHsl(hex)
  const base = Math.min(Math.max(l, 32), 52)
  const steps: Record<string, string> = {
    50: `hsl(${h} ${s}% 97%)`, 100: `hsl(${h} ${s}% 93%)`, 200: `hsl(${h} ${s}% 86%)`,
    300: `hsl(${h} ${s}% 76%)`, 500: `hsl(${h} ${s}% ${base + 8}%)`, 600: hex,
    700: `hsl(${h} ${s}% ${base - 8}%)`, 900: `hsl(${h} ${Math.min(s, 80)}% 18%)`,
  }
  return Object.fromEntries(Object.entries(steps).map(([k, v]) => [`--p-${k}`, v]))
}

export default function FlameDemo() {
  const { l } = useI18n()
  const [hex, setHex] = useState(PRESETS[0].hex)
  const [font, setFont] = useState(FONTS[0].id)
  const [radius, setRadius] = useState(1)
  const [tab, setTab] = useState(0)
  const [notify, setNotify] = useState(true)
  const [chips, setChips] = useState([true, false, true])

  const vars = useMemo(() => ({
    ...scale(hex),
    '--fx-radius': String(radius),
    '--fx-font': FONTS.find((f) => f.id === font)!.css,
  }) as React.CSSProperties, [hex, font, radius])

  const custom = !PRESETS.some((p) => p.hex.toLowerCase() === hex.toLowerCase())

  return (
    <div className="fx">
      {/* Controles */}
      <div className="fx__controls" data-reveal>
        <div className="fx__ctl">
          <span className="fx__label">{l(flame.demoColor)}</span>
          <div className="fx__swatches">
            {PRESETS.map((p) => (
              <button key={p.name} type="button" className={`fx__swatch ${hex === p.hex ? 'is-on' : ''}`} style={{ ['--c' as string]: p.hex }} onClick={() => setHex(p.hex)} aria-pressed={hex === p.hex}>
                <i /> {p.name}
              </button>
            ))}
            <label className={`fx__swatch fx__swatch--custom ${custom ? 'is-on' : ''}`} style={{ ['--c' as string]: hex }}>
              <i /> {l(flame.demoCustom)}
              <input type="color" value={hex} onChange={(e) => setHex(e.target.value)} aria-label={l(flame.demoCustom)} />
            </label>
          </div>
        </div>
        <div className="fx__ctl">
          <span className="fx__label">{l(flame.demoFont)}</span>
          <div className="fx__seg" role="radiogroup" aria-label={l(flame.demoFont)}>
            {FONTS.map((f) => (
              <button key={f.id} type="button" role="radio" aria-checked={font === f.id} className={font === f.id ? 'is-on' : ''} style={{ fontFamily: f.css }} onClick={() => setFont(f.id)}>{f.label}</button>
            ))}
          </div>
        </div>
        <div className="fx__ctl">
          <span className="fx__label">{l(flame.demoRadius)}</span>
          <div className="fx__range">
            <small>{l(flame.demoSquare)}</small>
            <input type="range" min={0} max={2} step={0.1} value={radius} onChange={(e) => setRadius(Number(e.target.value))} aria-label={l(flame.demoRadius)} />
            <small>{l(flame.demoRound)}</small>
          </div>
        </div>
      </div>

      {/* Peças */}
      <div className="fx__stage" style={vars} data-reveal>
        <div className="fx__bar">
          <span className="fx__brand"><span className="fx__dot" />Flame</span>
          <div className="fx__search"><Search size={15} /><span>Buscar projetos, pessoas…</span><kbd>⌘K</kbd></div>
          <span className="fx__avatar">ML</span>
        </div>

        <div className="fx__grid">
          <section className="fx__card fx__card--stat">
            <span className="fx__muted">Receita do mês</span>
            <strong className="fx__big">R$ 48,2 mil</strong>
            <span className="fx__trend">↑ 12,4% <small>vs. mês anterior</small></span>
            <svg className="fx__spark" viewBox="0 0 200 48" preserveAspectRatio="none" aria-hidden><path d="M0 40 C 25 38, 35 22, 60 26 S 100 36, 120 20 S 165 8, 200 6" /><path className="fx__spark-fill" d="M0 40 C 25 38, 35 22, 60 26 S 100 36, 120 20 S 165 8, 200 6 L200 48 L0 48 Z" /></svg>
          </section>

          <section className="fx__card fx__card--form">
            <div className="fx__tabs" role="tablist">
              {['Detalhes', 'Equipe', 'Arquivos'].map((t, i) => (
                <button key={t} type="button" role="tab" aria-selected={tab === i} className={tab === i ? 'is-on' : ''} onClick={() => setTab(i)}>{t}</button>
              ))}
            </div>
            <label className="fx__field"><span>Nome do projeto</span><input defaultValue="Novo app de vendas" /></label>
            <div className="fx__chips">
              {['Mobile', 'Web', 'Design system'].map((c, i) => (
                <button key={c} type="button" className={chips[i] ? 'is-on' : ''} onClick={() => setChips((s) => s.map((v, j) => (j === i ? !v : v)))}>{chips[i] && <Check size={12} />} {c}</button>
              ))}
            </div>
            <label className="fx__switch"><input type="checkbox" checked={notify} onChange={(e) => setNotify(e.target.checked)} /><span /> Avisar o time por e-mail</label>
            <div className="fx__actions">
              <button type="button" className="fx__btn fx__btn--primary">Criar projeto <ArrowRight size={15} /></button>
              <button type="button" className="fx__btn fx__btn--outline">Salvar rascunho</button>
            </div>
          </section>

          <section className="fx__card fx__card--chat">
            <div className="fx__msg fx__msg--in">Monta uma tela de checkout com o Flame?</div>
            <div className="fx__msg fx__msg--out">Pronto! Usei Stepper, Input e Button. Faltou um componente de cupom: vou sinalizar em vez de inventar.</div>
            <div className="fx__composer"><span>Peça ao assistente…</span><button type="button" aria-label="Enviar"><ArrowRight size={14} /></button></div>
          </section>

          <section className="fx__card fx__card--progress">
            <div className="fx__row"><strong>Lançamento v2</strong><span className="fx__badge">Em andamento</span></div>
            <div className="fx__steps"><span className="is-done">Pesquisa</span><span className="is-done">Design</span><span className="is-on">Dev</span><span>Lançamento</span></div>
            <div className="fx__progress"><i style={{ width: '64%' }} /></div>
            <div className="fx__row"><span className="fx__avatars"><i>AL</i><i>BR</i><i>CS</i><i>+4</i></span><span className="fx__muted">64% concluído</span></div>
          </section>

          <section className="fx__card fx__card--alert">
            <span className="fx__alert-ico"><Check size={14} /></span>
            <div><strong>Tokens atualizados</strong><p>A cor da marca foi aplicada em 92 componentes.</p></div>
          </section>
        </div>
      </div>
      <p className="fx__note">{l(flame.demoNote)}</p>
    </div>
  )
}
