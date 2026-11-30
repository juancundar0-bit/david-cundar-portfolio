import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  GitBranch,
  Sparkles,
  User,
  Users,
} from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import type { Project } from '../../types'
import { ProjectGallery } from './ProjectGallery'

interface FeaturedProjectProps {
  project: Project
  onOpenCaseStudy: (project: Project) => void
}

export function FeaturedProject({
  project,
  onOpenCaseStudy,
}: FeaturedProjectProps) {
  const reduce = useReducedMotion()
  const isCollab = project.contribution.scope === 'collaborative'

  return (
    <m.article
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0 : 0.4, ease: 'easeOut' }}
      className="featured-project-card"
      aria-labelledby={`featured-title-${project.id}`}
    >
      <div className="featured-project-content">
        <div className="featured-project-meta">
          <span className="featured-badge">
            <Sparkles size={13} aria-hidden="true" />
            Proyecto destacado · {project.number}
          </span>
          <span className="project-scope-badge">
            {isCollab ? (
              <Users size={13} aria-hidden="true" />
            ) : (
              <User size={13} aria-hidden="true" />
            )}
            {isCollab ? 'Colaborativo' : 'Individual'}
          </span>
          <span className="project-status-badge is-verified">
            <CheckCircle2 size={13} aria-hidden="true" />
            {project.statusLabel}
          </span>
        </div>

        <div className="featured-project-heading">
          <span className="project-classification">{project.classification}</span>
          <h3 id={`featured-title-${project.id}`} className="featured-project-title">
            {project.title}
          </h3>
          <p className="featured-project-subtitle">{project.subtitle}</p>
        </div>

        <p className="featured-project-summary">{project.summary}</p>

        <ul
          className="featured-highlights"
          aria-label="Funcionalidades verificadas en el repositorio"
        >
          {project.caseStudy.implementedFeatures.slice(0, 3).map((feat) => (
            <li key={feat}>
              <CheckCircle2 size={14} aria-hidden="true" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        <ul className="project-tech-list" aria-label="Tecnologías principales">
          {project.technologies.map((tech) => (
            <li key={tech.name} className="project-tech-tag">
              {tech.name}
            </li>
          ))}
        </ul>

        <div className="project-actions">
          <button
            type="button"
            className="resource-action primary"
            aria-haspopup="dialog"
            onClick={() => onOpenCaseStudy(project)}
          >
            <BookOpen size={16} aria-hidden="true" />
            Ver estudio de caso
          </button>

          {project.repository.url && (
            <a
              href={project.repository.url}
              target="_blank"
              rel="noopener noreferrer"
              className="resource-action secondary"
            >
              <GitBranch size={16} aria-hidden="true" />
              Código en GitHub
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}

          {project.demo.url && (
            <a
              href={project.demo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="resource-action secondary"
            >
              Demo en vivo
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <div className="featured-project-visual">
        <ProjectGallery project={project} />
      </div>
    </m.article>
  )
}
