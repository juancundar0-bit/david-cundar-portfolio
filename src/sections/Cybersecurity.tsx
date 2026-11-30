import { ArrowUpRight, ShieldCheck } from 'lucide-react'
import { Reveal } from '../components/animations/Reveal'
import { SecurityDomainCard } from '../components/cybersecurity/SecurityDomainCard'
import { SecurityVisualization } from '../components/cybersecurity/SecurityVisualization'
import { SecurityWorkflow } from '../components/cybersecurity/SecurityWorkflow'
import { cybersecurityNarrative } from '../data/cybersecurity'

interface CybersecurityProps {
  onSelectSkill?: ((skillId: string) => void) | undefined
  onInspectAuditProject?: (() => void) | undefined
}

export function Cybersecurity({
  onSelectSkill,
  onInspectAuditProject,
}: CybersecurityProps) {
  return (
    <section
      id="cybersecurity"
      className="section-container shell"
      aria-labelledby="cybersecurity-title"
    >
      <div className="section-header">
        <Reveal>
          <div className="section-eyebrow">
            <i aria-hidden="true" />
            {cybersecurityNarrative.eyebrow}
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <h2 id="cybersecurity-title" className="section-main-title">
            {cybersecurityNarrative.titleStart}
            <span>{cybersecurityNarrative.titleAccent}</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="section-lead">{cybersecurityNarrative.lead}</p>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="sec-intro-bar">
            <span className="sec-disclaimer-pill">
              <ShieldCheck size={14} aria-hidden="true" />
              {cybersecurityNarrative.disclaimer}
            </span>

            {onInspectAuditProject && (
              <button
                type="button"
                className="sec-project-bridge"
                onClick={onInspectAuditProject}
              >
                Ver proyecto: Auditoría de Ciberseguridad Web
                <ArrowUpRight size={14} aria-hidden="true" />
              </button>
            )}
          </div>
        </Reveal>
      </div>

      {/* Áreas de ciberseguridad + Elemento visual distintivo */}
      <Reveal delay={0.16}>
        <div className="sec-main-grid">
          <SecurityDomainCard onSelectSkill={onSelectSkill} />
          <SecurityVisualization />
        </div>
      </Reveal>

      {/* Metodología visual de 7 etapas */}
      <Reveal delay={0.2}>
        <SecurityWorkflow />
      </Reveal>
    </section>
  )
}
