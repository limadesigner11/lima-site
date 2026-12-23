import type { Project } from '../data/projects'
import { useReveal } from '../lib/useReveal'
import ProjectCard from './ProjectCard'

/** Grid uniforme: todos os cards com imagem do mesmo tamanho, alinhados por linha. */
export default function ProjectGrid({ items }: { items: Project[] }) {
  useReveal([items])
  return (
    <div className="pgrid">
      {items.map((p) => <ProjectCard key={p.slug} project={p} />)}
    </div>
  )
}
