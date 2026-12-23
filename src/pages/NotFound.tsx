import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'

export default function NotFound() {
  const { t } = useI18n()
  return (
    <main className="page notfound">
      <div className="container">
        <h1>404</h1>
        <p>{t('notFound')}</p>
        <Link to="/" className="btn btn--red">{t('goHome')}</Link>
      </div>
    </main>
  )
}
