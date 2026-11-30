import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock,
  GitBranch,
  Lock,
  User,
  Users,
} from 'lucide-react'
import type { Project } from '../../types'
import { ProjectGallery } from './ProjectGallery'

interface ProjectCardProps {
  project: Project
  onOpenCaseStudy: (project: Project) => void
}

export function ProjectCard({ project, onOpenCaseStudy }: ProjectCardProps) {
  const isCollab = project.contribution.scope === 'collaborative'
  const isVerified = project.evidence.verifiedSource

  return (
    <article
      className="project-card"
      aria-labelledby={`project-title-${project.id}`}
    >
      <div className="project-card-visual">
        <ProjectGallery project={project} compact />
      </div>

      <div className="project-card-body">
        <div className="project-card-top">
          <span className="project-number">PRJ-{project.number}</span>
          <span className="project-scope-badge">
            {isCollab ? (
              <Users size={12} aria-hidden="true" />
            ) : (
              <User size={12} aria-hidden="true" />
            )}
            {isCollab ? 'Colaborativo' : 'Individual'}
          </span>
        </div>

        <span className="project-classification">{project.classification}</span>

        <h3 id={`project-title-${project.id}`} className="project-card-title">
          {project.title}
        </h3>

        <p className="project-card-summary">{project.summary}</p>

        <div className="project-status-row">
          <span
            className={`project-status-badge ${isVerified ? 'is-verified' : 'is-pending'}`}
          >
            {isVerified ? (
              <CheckCircle2 size={12} aria-hidden="true" />
            ) : (
              <Clock size={12} aria-hidden="true" />
            )}
            {project.statusLabel}
          </span>
        </div>

        <ul className="project-tech-list" aria-label="Tecnologías utilizadas">
          {project.technologies.slice(0, 4).map((tech) => (
            <li key={tech.name} className="project-tech-tag">
              {tech.name}
            </li>
          ))}
          {project.technologies.length > 4 && (
            <li className="project-tech-tag is-more">
              +{project.technologies.length - 4}
            </li>
          )}
        </ul>
      </div>

      <div className="project-card-footer">
        <button
          type="button"
          className="project-case-btn"
          aria-haspopup="dialog"
          onClick={() => onOpenCaseStudy(project)}
        >
          <BookOpen size={15} aria-hidden="true" />
          Estudio de caso
        </button>

        {project.repository.url ? (
          <a
            href={project.repository.url}
            target="_blank"
            rel="noopener noreferrer"
            className="project-repo-link"
            aria-label={`Ver repositorio de ${project.title} en GitHub`}
          >
            <GitBranch size={14} aria-hidden="true" />
            GitHub
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        ) : (
          <span className="project-repo-pending">
            <Lock size={12} aria-hidden="true" />
            Repo privado / pendiente
          </span>
        )}
      </div>
    </article>
  )
}
