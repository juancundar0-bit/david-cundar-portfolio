import { Reveal } from '../components/animations/Reveal'
import { EducationTimeline } from '../components/education/EducationTimeline'

export function Education() {
  return (
    <section
      id="education"
      className="section-container section-alt shell"
      aria-labelledby="education-title"
    >
      <div className="section-header">
        <Reveal>
          <div className="section-eyebrow">
            <i aria-hidden="true" />
            02 // FORMACIÓN UNIVERSITARIA
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <h2 id="education-title" className="section-main-title">
            Formación <span>académica</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="section-lead">
            Bases formales de la Universidad de Nariño en ingeniería de software,
            sistemas distribuidos y ciberseguridad, articuladas con la práctica profesional.
          </p>
        </Reveal>
      </div>

      <EducationTimeline />
    </section>
  )
}
