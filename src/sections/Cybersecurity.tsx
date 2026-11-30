import { ArrowUpRight, ShieldCheck } from 'lucide-react'
import { Reveal } from '../components/animations/Reveal'
import { SecurityDomainCard } from '../components/cybersecurity/SecurityDomainCard'
import { SecurityVisualization } from '../components/cybersecurity/SecurityVisualization'
import { SecurityWorkflow } from '../components/cybersecurity/SecurityWorkflow'
import { cybersecurityNarrative } from '../data/cybersecurity'
import { useTranslation } from '../i18n'

interface CybersecurityProps {
  onSelectSkill?: ((skillId: string) => void) | undefined
  onInspectAuditProject?: (() => void) | undefined
}

export function Cybersecurity({
  onSelectSkill,
  onInspectAuditProject,
}: CybersecurityProps) {
  const { t } = useTranslation()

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
            {t.cybersecurity.eyebrow}
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <h2 id="cybersecurity-title" className="section-main-title">
            {t.cybersecurity.titleStart}
            <span>{t.cybersecurity.titleAccent}</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="section-lead">{t.cybersecurity.lead}</p>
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
                {t.cybersecurity.inspectAuditProject}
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
