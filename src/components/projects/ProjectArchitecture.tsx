import { CheckCircle2, Clock, Layers } from 'lucide-react'
import type { ProjectArchitecture as ProjectArchitectureType } from '../../types'

interface ProjectArchitectureProps {
  architecture: ProjectArchitectureType
}

export function ProjectArchitecture({
  architecture,
}: ProjectArchitectureProps) {
  return (
    <div className="project-architecture">
      <div className="project-arch-status">
        {architecture.verifiedFromCode ? (
          <span className="arch-badge is-verified">
            <CheckCircle2 size={13} aria-hidden="true" />
            Arquitectura verificada en código fuente
          </span>
        ) : (
          <span className="arch-badge is-conceptual">
            <Clock size={13} aria-hidden="true" />
            Esquema conceptual (código pendiente de repositorio público)
          </span>
        )}
      </div>

      <p className="project-arch-summary">{architecture.summary}</p>

      <div className="project-arch-layers">
        {architecture.layers.map((layer, index) => (
          <div key={layer.layer} className="project-arch-node">
            <div className="arch-node-index" aria-hidden="true">
              <Layers size={14} />
              <span>0{index + 1}</span>
            </div>
            <div className="arch-node-body">
              <h5 className="arch-node-title">{layer.layer}</h5>
              <p className="arch-node-detail">{layer.detail}</p>
              <div className="arch-node-modules">
                {layer.modules.map((mod) => (
                  <code key={mod} className="arch-module-pill">
                    {mod}
                  </code>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
