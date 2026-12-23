import { useState } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import { projects } from '../data/projects'
import Badge from './Badge'
import SplitText from './SplitText'
import Filters, { type FilterValue } from './Filters'
import ProjectGrid from './ProjectGrid'

export default function Works() {
  const { t } = useI18n()
  const [filter, setFilter] = useState<FilterValue>('all')
  const items = filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))
  return (
    <section className="section works" id="projetos">
      <div className="container">
        <header className="section__head section__head--center">
          <Badge>{t('worksEyebrow')}</Badge>
          <SplitText text={t('worksTitle')} key={t('worksTitle')} />
          <Filters value={filter} onChange={setFilter} />
        </header>
        <ProjectGrid items={items} />
      </div>
    </section>
  )
}
