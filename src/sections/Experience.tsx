import { Compass } from 'lucide-react'
import { Reveal } from '../components/animations/Reveal'
import { ExperienceTimeline } from '../components/experience/ExperienceTimeline'
import { targetRoles } from '../data/experience'
import { useTranslation } from '../i18n'

interface ExperienceProps {
  onInspectProject?: ((projectId: string) => void) | undefined
}

export function Experience({ onInspectProject }: ExperienceProps) {
  const { t } = useTranslation()

  return (
    <section
      id="experience"
      className="section-container shell"
      aria-labelledby="experience-title"
    >
      <div className="section-header">
        <Reveal>
          <div className="section-eyebrow">
            <i aria-hidden="true" />
            {t.experience.eyebrow}
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <h2 id="experience-title" className="section-main-title">
            {t.experience.titleStart}
            <span>{t.experience.titleAccent}</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="section-lead">{t.experience.lead}</p>
        </Reveal>
      </div>

      <Reveal delay={0.14}>
        <ExperienceTimeline onInspectProject={onInspectProject} />
      </Reveal>

      {/* Roles objetivo remotos (claramente identificados como metas profesionales) */}
      <Reveal delay={0.18}>
        <div className="exp-secondary-grid">
          <aside
            className="target-roles-card"
            aria-labelledby="target-roles-title"
          >
            <div className="transferable-header">
              <div className="transferable-icon is-blue" aria-hidden="true">
                <Compass size={18} />
              </div>
              <div>
                <span className="transferable-disclaimer">
                  Proyección profesional · Modalidad remota (UTC-5)
                </span>
                <h3 id="target-roles-title" className="transferable-title">
                  Oportunidades objetivo
                </h3>
              </div>
            </div>

            <p className="transferable-summary">
              Perfiles en los que busco aportar mis conocimientos académicos y
              prácticos en equipos de Colombia, España y mercados
              internacionales:
            </p>

            <ul className="target-roles-list">
              {targetRoles.map((role) => (
                <li key={role.title} className="target-role-item">
                  <strong>{role.title}</strong>
                  <span>{role.focus}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Reveal>
    </section>
  )
}
