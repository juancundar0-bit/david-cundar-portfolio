import { Briefcase, Compass, Sparkles } from 'lucide-react'
import { Reveal } from '../components/animations/Reveal'
import { ExperienceTimeline } from '../components/experience/ExperienceTimeline'
import {
  targetRoles,
  transferableWorkExperience,
} from '../data/experience'

interface ExperienceProps {
  onInspectProject?: ((projectId: string) => void) | undefined
}

export function Experience({ onInspectProject }: ExperienceProps) {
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
            05 // EXPERIENCIA Y TRAYECTORIA
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <h2 id="experience-title" className="section-main-title">
            Aprendizaje constante. <span>Experiencia aplicada.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="section-lead">
            Recorrido académico, proyectos prácticos de desarrollo, trabajo
            colaborativo y habilidades profesionales construidas con disciplina y
            enfoque en soluciones reales.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.14}>
        <ExperienceTimeline onInspectProject={onInspectProject} />
      </Reveal>

      {/* Bloque separado: Experiencia laboral no tecnológica y habilidades transferibles */}
      <Reveal delay={0.18}>
        <div className="exp-secondary-grid">
          <aside
            className="transferable-work-card"
            aria-labelledby="transferable-work-title"
          >
            <div className="transferable-header">
              <div className="transferable-icon" aria-hidden="true">
                <Briefcase size={18} />
              </div>
              <div>
                <span className="transferable-disclaimer">
                  {transferableWorkExperience.disclaimer}
                </span>
                <h3
                  id="transferable-work-title"
                  className="transferable-title"
                >
                  {transferableWorkExperience.role} ·{' '}
                  <span>{transferableWorkExperience.workplace}</span>
                </h3>
              </div>
            </div>

            <p className="transferable-summary">
              {transferableWorkExperience.summary}
            </p>

            <ul
              className="transferable-skills-list"
              aria-label="Habilidades transferibles"
            >
              {transferableWorkExperience.transferableSkills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>

            <p className="transferable-connection">
              <Sparkles size={14} aria-hidden="true" />
              <span>{transferableWorkExperience.techConnection}</span>
            </p>
          </aside>

          {/* Roles objetivo remotos (claramente identificados como metas profesionales) */}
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
