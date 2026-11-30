import {
  ArrowUpRight,
  BookOpen,
  Building2,
  GitBranch,
  GraduationCap,
  ShieldCheck,
  Smartphone,
  Users,
} from 'lucide-react'
import type { ExperienceItem } from '../../types'

function ExperienceIcon({ iconName }: { iconName: string }) {
  switch (iconName) {
    case 'GraduationCap':
      return <GraduationCap size={18} />
    case 'Smartphone':
      return <Smartphone size={18} />
    case 'Building2':
      return <Building2 size={18} />
    case 'Users':
      return <Users size={18} />
    case 'ShieldCheck':
      return <ShieldCheck size={18} />
    default:
      return <BookOpen size={18} />
  }
}

interface ExperienceCardProps {
  item: ExperienceItem
  index: number
  onInspectProject?: ((projectId: string) => void) | undefined
}

export function ExperienceCard({
  item,
  index,
  onInspectProject,
}: ExperienceCardProps) {
  return (
    <article
      className="exp-timeline-item"
      aria-labelledby={`exp-title-${item.id}`}
    >
      <div className="exp-timeline-marker" aria-hidden="true">
        <span className="exp-marker-dot">
          <ExperienceIcon iconName={item.iconName} />
        </span>
        <span className="exp-marker-step">0{index + 1}</span>
      </div>

      <div className="exp-card">
        <div className="exp-card-header">
          <span className={`exp-category-badge is-${item.category}`}>
            {item.categoryLabel}
          </span>
          <span className="exp-context">{item.context}</span>
        </div>

        <h3 id={`exp-title-${item.id}`} className="exp-card-title">
          {item.title}
        </h3>

        <p className="exp-card-summary">{item.summary}</p>

        <ul className="exp-highlights">
          {item.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        <div className="exp-card-footer">
          <ul className="project-tech-list" aria-label="Tecnologías y conceptos">
            {item.technologies.map((tech) => (
              <li key={tech} className="project-tech-tag">
                {tech}
              </li>
            ))}
          </ul>

          <div className="exp-card-actions">
            {item.projectId && onInspectProject && (
              <button
                type="button"
                className="exp-action-link"
                onClick={() => onInspectProject(item.projectId!)}
              >
                Ver caso en proyectos
              </button>
            )}
            {item.repositoryUrl && (
              <a
                href={item.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-repo-link"
              >
                <GitBranch size={13} aria-hidden="true" />
                Repositorio
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
