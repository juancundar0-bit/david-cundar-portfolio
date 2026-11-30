import { useEffect, useRef } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Code2,
  GitBranch,
  Lightbulb,
  Lock,
  Target,
  User,
  Users,
  Wrench,
  X,
} from 'lucide-react'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import type { Project } from '../../types'
import { ProjectArchitecture } from './ProjectArchitecture'
import { ProjectGallery } from './ProjectGallery'

interface ProjectDetailsProps {
  project: Project | null
  onClose: () => void
  onSelectSkill?: ((skillId: string) => void) | undefined
}

export function ProjectDetails({
  project,
  onClose,
  onSelectSkill,
}: ProjectDetailsProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!project) return

    openerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    closeButtonRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      openerRef.current?.focus()
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <m.div
          key={project.id}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.2 }}
          className="project-modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose()
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <m.div
            initial={reduce ? false : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: reduce ? 0 : 0.26, ease: 'easeOut' }}
            className="project-modal-content"
          >
            {/* Cabecera del estudio de caso */}
            <div className="project-modal-header">
              <div className="project-modal-title-group">
                <div className="project-modal-badges">
                  <span className="project-number">PRJ-{project.number}</span>
                  <span className="project-classification">
                    {project.classification}
                  </span>
                  <span className="project-scope-badge">
                    {project.contribution.scope === 'collaborative' ? (
                      <Users size={12} aria-hidden="true" />
                    ) : (
                      <User size={12} aria-hidden="true" />
                    )}
                    {project.contribution.scope === 'collaborative'
                      ? 'Colaborativo'
                      : 'Individual'}
                  </span>
                  <span
                    className={`project-status-badge ${project.evidence.verifiedSource ? 'is-verified' : 'is-pending'}`}
                  >
                    {project.statusLabel}
                  </span>
                </div>

                <h3 id="project-modal-title" className="project-modal-name">
                  {project.title}
                </h3>
                <p className="project-modal-subtitle">{project.subtitle}</p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                className="skill-modal-close icon-button"
                aria-label="Cerrar estudio de caso"
                onClick={onClose}
              >
                <X size={18} />
              </button>
            </div>

            {/* Cuerpo scrollable */}
            <div className="project-modal-body">
              {/* Galería / Composición conceptual */}
              <ProjectGallery project={project} />

              {/* Descripción general */}
              <div className="case-section">
                <h4 className="case-heading">
                  <BookOpen size={15} aria-hidden="true" />
                  Descripción general
                </h4>
                <p className="case-text">{project.summary}</p>
              </div>

              {/* Problema, Objetivo y Solución */}
              <div className="case-trio-grid">
                <div className="case-block">
                  <h4 className="case-heading">
                    <AlertCircle size={15} aria-hidden="true" />
                    Problema a resolver
                  </h4>
                  <p className="case-text">{project.caseStudy.problem}</p>
                </div>

                <div className="case-block">
                  <h4 className="case-heading">
                    <Target size={15} aria-hidden="true" />
                    Objetivo
                  </h4>
                  <p className="case-text">{project.caseStudy.objective}</p>
                </div>

                <div className="case-block is-highlight">
                  <h4 className="case-heading">
                    <Wrench size={15} aria-hidden="true" />
                    Solución desarrollada
                  </h4>
                  <p className="case-text">{project.caseStudy.solution}</p>
                </div>
              </div>

              {/* Tecnologías utilizadas */}
              <div className="case-section">
                <h4 className="case-heading">
                  <Code2 size={15} aria-hidden="true" />
                  Tecnologías utilizadas
                </h4>
                <div className="case-tech-grid">
                  {project.technologies.map((tech) => (
                    <div key={tech.name} className="case-tech-item">
                      <div className="case-tech-top">
                        <strong>{tech.name}</strong>
                        {tech.skillId && onSelectSkill && (
                          <button
                            type="button"
                            className="case-skill-jump"
                            onClick={() => {
                              onClose()
                              onSelectSkill(tech.skillId!)
                            }}
                          >
                            Ver habilidad
                          </button>
                        )}
                      </div>
                      <span>{tech.role}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Arquitectura verificada */}
              <div className="case-section">
                <h4 className="case-heading">
                  Arquitectura y estructura
                </h4>
                <ProjectArchitecture
                  architecture={project.caseStudy.architecture}
                />
              </div>

              {/* Funcionalidades y Contribución personal */}
              <div className="case-two-col">
                <div className="case-block">
                  <h4 className="case-heading">
                    <CheckCircle2 size={15} aria-hidden="true" />
                    Funcionalidades implementadas
                  </h4>
                  <ul className="case-list">
                    {project.caseStudy.implementedFeatures.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="case-block is-highlight">
                  <h4 className="case-heading">
                    <User size={15} aria-hidden="true" />
                    Mi contribución personal
                  </h4>
                  <p className="case-role-line">
                    <strong>Rol:</strong> {project.contribution.personalRole}
                  </p>
                  {project.contribution.teamNote && (
                    <p className="case-team-note">
                      {project.contribution.teamNote}
                    </p>
                  )}
                  <ul className="case-list">
                    {project.contribution.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Desafíos y Aprendizajes */}
              <div className="case-two-col">
                <div className="case-block">
                  <h4 className="case-heading">
                    Desafíos técnicos y soluciones
                  </h4>
                  <div className="case-challenges">
                    {project.caseStudy.technicalChallenges.map((c) => (
                      <div key={c.challenge} className="case-challenge-item">
                        <p className="challenge-q">
                          <strong>Desafío:</strong> {c.challenge}
                        </p>
                        <p className="challenge-a">
                          <strong>Solución:</strong> {c.resolution}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="case-block">
                  <h4 className="case-heading">
                    <Lightbulb size={15} aria-hidden="true" />
                    Aprendizajes obtenidos
                  </h4>
                  <ul className="case-list">
                    {project.caseStudy.learnings.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Información pendiente de verificación (transparencia) */}
              {project.caseStudy.pendingOrUnverified &&
                project.caseStudy.pendingOrUnverified.length > 0 && (
                  <div className="case-pending-box">
                    <h4 className="case-heading">
                      Información pendiente de verificación pública
                    </h4>
                    <ul className="case-list">
                      {project.caseStudy.pendingOrUnverified.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
            </div>

            {/* Footer con enlaces reales */}
            <div className="project-modal-footer">
              <div className="project-modal-links">
                {project.repository.url ? (
                  <a
                    href={project.repository.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resource-action primary"
                  >
                    <GitBranch size={16} aria-hidden="true" />
                    Repositorio ({project.repository.label})
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ) : (
                  <span className="project-repo-pending">
                    <Lock size={13} aria-hidden="true" />
                    {project.repository.label}
                  </span>
                )}

                {project.demo.url && (
                  <a
                    href={project.demo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resource-action secondary"
                  >
                    Ver demostración
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>

              <button
                type="button"
                className="skill-modal-btn-close"
                onClick={onClose}
              >
                Cerrar estudio
              </button>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
