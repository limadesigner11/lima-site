/* Ilustrações das camadas do Flame: mini interfaces em HTML/CSS, no clima da marca. */

const Tokens = () => (
  <div className="art art--tokens">
    <div className="art__swatches">{['#ffe4d5', '#ffb48a', '#ff7a3d', '#F54A00', '#b83600', '#5c1b00'].map((c) => <i key={c} style={{ background: c }} />)}</div>
    <div className="art__spacing">{[8, 14, 22, 32, 44].map((w) => <span key={w} style={{ width: w }} />)}</div>
    <div className="art__type"><b>Aa</b><span /><span /></div>
  </div>
)

const Brands = () => (
  <div className="art art--brands">
    <div className="art__brand art__brand--a"><i /><span /><em>Aa</em></div>
    <div className="art__arrow">→</div>
    <div className="art__brand art__brand--b"><i /><span /><em>Aa</em></div>
  </div>
)

const Components = () => (
  <div className="art art--comps">
    <div className="art__row"><span className="art__btn">Button</span><span className="art__btn art__btn--ghost">Ghost</span></div>
    <div className="art__input"><span /><i /></div>
    <div className="art__row"><span className="art__toggle"><i /></span><span className="art__check">✓</span><span className="art__chip" /></div>
  </div>
)

const Blocks = () => (
  <div className="art art--blocks">
    <div className="art__hero"><span /><span /><i /></div>
    <div className="art__cols"><span /><span /><span /></div>
    <div className="art__foot" />
  </div>
)

const Icons = () => {
  const paths = [
    'M4 12l5 5L20 6', 'M12 5v14M5 12h14', 'M21 21l-4.3-4.3M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14Z', 'M3 12h18M3 6h18M3 18h12',
    'M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10Z', 'M4 7h16v12H4zM8 7V5h8v2', 'M12 3l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.2-5.4 3.2 1.3-6L3.3 9.2l6.1-.6Z', 'M5 12h14M13 6l6 6-6 6',
  ]
  return (
    <div className="art art--icons">
      {paths.map((d, i) => <span key={i} className={i === 6 ? 'is-hi' : ''}><svg viewBox="0 0 24 24"><path d={d} /></svg></span>)}
    </div>
  )
}

const Specs = () => (
  <div className="art art--specs">
    <div className="art__doc"><b /><span /><span /><span className="short" /></div>
    <div className="art__measure"><span className="art__box" /><em>16</em></div>
  </div>
)

const Brand = () => (
  <div className="art art--brandkit">
    <span className="art__tile art__tile--dark"><svg viewBox="0 0 70 102"><path d="M50 0C62.8 8.7 67.4 27.6 56.3 39.6C46.4 50.2 33.6 45.5 22.2 52.9C12.8 58.9 8.9 66.3 6.5 76.8C2 77.4 0 70.4 0 63.2C.1 48 9.7 34.6 23.4 28.4C37 22 50 18 50 0Z" /><path d="M66 47C66 60 58 70 45 70H30C24 70 20 74 20 80V102C10 98 8 88 8 80C8 60 22 48 40 48H56C60 48 64 48 66 47Z" /></svg></span>
    <span className="art__tile art__tile--orange"><svg viewBox="0 0 70 102"><path d="M50 0C62.8 8.7 67.4 27.6 56.3 39.6C46.4 50.2 33.6 45.5 22.2 52.9C12.8 58.9 8.9 66.3 6.5 76.8C2 77.4 0 70.4 0 63.2C.1 48 9.7 34.6 23.4 28.4C37 22 50 18 50 0Z" /><path d="M66 47C66 60 58 70 45 70H30C24 70 20 74 20 80V102C10 98 8 88 8 80C8 60 22 48 40 48H56C60 48 64 48 66 47Z" /></svg></span>
    <span className="art__tile art__tile--light"><b>Aa</b></span>
    <span className="art__palette"><i /><i /><i /></span>
  </div>
)

const Code = () => (
  <div className="art art--code">
    <div className="art__win"><i /><i /><i /></div>
    <code><em>&lt;button</em> <b>class</b>=<s>"fl-button"</s><em>&gt;</em></code>
    <code><b>@use</b> <s>'flame/tokens'</s>;</code>
    <code><b>color</b>: <s>var(--brand-600)</s>;</code>
  </div>
)

export const flameArt = [Tokens, Brands, Components, Blocks, Icons, Specs, Brand, Code]
