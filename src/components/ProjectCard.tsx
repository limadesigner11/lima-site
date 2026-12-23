import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'
import { categoryLabel, type Project } from '../data/projects'
import { cards } from '../data/gallery'
import { asset } from '../lib/asset'
import { ArrowUpRight, categoryIcon } from './Icons'

export default function ProjectCard({ project }: { project: Project }) {
  const { t, l } = useI18n()
  const media = useRef<HTMLDivElement>(null)
  const [file, w, h] = cards[project.slug]

  // A pílula "Ver projeto" segue o cursor dentro da imagem
  const onMove = (e: React.MouseEvent) => {
    const el = media.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--x', `${e.clientX - r.left}px`)
    el.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  return (
    <Link to={`/projetos/${project.slug}`} className="pcard" data-reveal>
      <div className="pcard__media" ref={media} onMouseMove={onMove}>
        <img src={asset(`projects/${project.slug}/${file}`)} alt={`${project.name} — ${l(project.summary)}`} width={w} height={h} loading="lazy" decoding="async" onLoad={(e) => e.currentTarget.classList.add('is-loaded')} />
        <span className="pcard__pill" aria-hidden>{t('viewProject')} <ArrowUpRight size={15} /></span>
      </div>
      <h3 className="pcard__title"><span>{project.name}</span><ArrowUpRight size={22} className="pcard__arrow" /></h3>
      <p className="pcard__text">{l(project.summary)}</p>
      <ul className="tags">
        {project.categories.map((c) => {
          const Icon = categoryIcon[c]
          return <li key={c}><span className="tags__ico"><Icon /></span>{l(categoryLabel[c])}</li>
        })}
      </ul>
    </Link>
  )
}
