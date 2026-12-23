import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'
import { categoryLabel, getProject } from '../data/projects'
import { covers, gallery } from '../data/gallery'
import { asset } from '../lib/asset'
import { useReveal } from '../lib/useReveal'
import Badge from '../components/Badge'
import Contact from '../components/Contact'
import SplitText from '../components/SplitText'
import NotFound from './NotFound'
import { ArrowLeft } from '../components/Icons'

export default function ProjectPage() {
  const { slug = '' } = useParams()
  const { t, l, lang } = useI18n()
  const project = getProject(slug)
  useReveal([slug, lang])

  useEffect(() => {
    if (project) document.title = `${project.name} — ${l(project.summary)} | Matheus Lima`
  }, [project, l])

  if (!project) return <NotFound />

  const [coverFile, cw, ch] = covers[project.slug]
  const images = gallery[project.slug] ?? []

  return (
    <main className="page case">
      <section className="container case__head">
        <Link to="/projetos" className="case__back"><ArrowLeft size={16} /> {t('backToProjects')}</Link>
        <div className="case__title">
          <div>
            <div className="case__badges">
              {project.categories.map((c) => <Badge key={c}>{l(categoryLabel[c])}</Badge>)}
            </div>
            <SplitText as="h1" text={project.name} immediate key={project.slug} />
          </div>
          <p>{l(project.summary)}</p>
        </div>
        <dl className="case__meta">
          <div><dt>{t('client')}</dt><dd>{project.client}</dd></div>
          <div><dt>{t('services')}</dt><dd>{project.categories.map((c) => l(categoryLabel[c])).join(' · ')}</dd></div>
          <div><dt>{t('industry')}</dt><dd>{l(project.industry)}</dd></div>
          <div><dt>{t('period')}</dt><dd>{l(project.period)}</dd></div>
        </dl>
      </section>

      <figure className="case__hero" data-reveal="clip">
        <img src={asset(`projects/${project.slug}/${coverFile}`)} alt={project.name} width={cw} height={ch} />
      </figure>

      <section className="container case__body">
        {project.sections.map((s, i) => (
          <article className="case__section" key={s.title.pt} data-reveal>
            <span className="case__index">( 0{i + 1} )</span>
            <div>
              <h2>{l(s.title)}</h2>
              {s.paragraphs[lang].map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
          </article>
        ))}
      </section>

      {/* Galeria estilo post do Behance: imagens em sequência, sem espaço entre elas */}
      <section className="case__gallery" aria-label={`${project.name} — galeria`}>
        {images.map(([file, w, h]) => (
          <img key={file} src={asset(`projects/${project.slug}/${file}`)} alt="" width={w} height={h} loading="lazy" decoding="async" />
        ))}
      </section>


      <Contact />
    </main>
  )
}
