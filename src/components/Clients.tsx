import { useI18n } from '../i18n/I18nProvider'
import { clients } from '../data/content'
import { asset } from '../lib/asset'

export default function Clients() {
  const { t } = useI18n()
  const row = (hidden: boolean) => (
    <ul className="marquee__row" aria-hidden={hidden}>
      {clients.map((c) => (
        <li key={c.name}><img src={asset(`logos/${c.file}`)} alt={hidden ? '' : c.name} style={{ height: c.h }} loading="lazy" /></li>
      ))}
    </ul>
  )
  return (
    <section className="clients" aria-label={t('clientsTitle')}>
      <p className="clients__title" data-reveal>{t('clientsTitle')}</p>
      <div className="marquee">
        <div className="marquee__track">{row(false)}{row(true)}</div>
      </div>
    </section>
  )
}
