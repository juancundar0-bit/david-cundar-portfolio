import { Database, Layers, ShieldCheck, Smartphone, Terminal } from 'lucide-react'
import type { Project } from '../../types'

interface ProjectGalleryProps {
  project: Project
  compact?: boolean
}

function ProjectCategoryIcon({
  categories,
  size,
}: {
  categories: Project['categories']
  size: number
}) {
  if (categories.includes('mobile')) return <Smartphone size={size} />
  if (categories.includes('security')) return <ShieldCheck size={size} />
  if (categories.includes('database')) return <Database size={size} />
  return <Terminal size={size} />
}

/**
 * Muestra capturas reales cuando existen en `project.evidence.screenshots`.
 * Si aún no hay capturas publicadas, renderiza una composición gráfica
 * conceptual coherente con la identidad Deep Space y claramente etiquetada.
 */
export function ProjectGallery({ project, compact = false }: ProjectGalleryProps) {
  const { screenshots, conceptualNote } = project.evidence

  if (screenshots.length > 0) {
    return (
      <div className={`project-gallery ${compact ? 'is-compact' : ''}`}>
        {screenshots.map((shot) => (
          <figure key={shot.src} className="project-screenshot-frame">
            <img
              src={shot.src}
              alt={shot.alt}
              loading="lazy"
              decoding="async"
              className="project-screenshot-img"
            />
            <figcaption className="project-screenshot-caption">
              {shot.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    )
  }

  return (
    <div
      className={`project-conceptual-preview ${compact ? 'is-compact' : ''}`}
      style={{ '--project-accent': project.accentColor } as React.CSSProperties}
    >
      <div className="conceptual-grid-bg" aria-hidden="true" />
      <div className="conceptual-glow" aria-hidden="true" />

      <div className="conceptual-topbar">
        <span className="conceptual-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="conceptual-badge">
          <Layers size={12} aria-hidden="true" />
          Representación conceptual
        </span>
      </div>

      <div className="conceptual-stage">
        <div className="conceptual-node-main">
          <div className="conceptual-icon-box" aria-hidden="true">
            <ProjectCategoryIcon
              categories={project.categories}
              size={compact ? 22 : 28}
            />
          </div>
          <div className="conceptual-meta">
            <span className="conceptual-code">PRJ-{project.number}</span>
            <strong className="conceptual-title">{project.title}</strong>
          </div>
        </div>

        <div className="conceptual-layers-strip" aria-hidden="true">
          {project.caseStudy.architecture.layers.slice(0, 3).map((layer) => (
            <div key={layer.layer} className="conceptual-layer-chip">
              <span>{layer.layer}</span>
            </div>
          ))}
        </div>
      </div>

      {!compact && (
        <p className="conceptual-caption">{conceptualNote}</p>
      )}
    </div>
  )
}
