import { Reveal } from '../components/animations/Reveal'
import { AboutBento } from '../components/about/AboutBento'

export function About() {
  return (
    <section id="about" className="section-container shell" aria-labelledby="about-title">
      <div className="section-header">
        <Reveal>
          <div className="section-eyebrow">
            <i aria-hidden="true" />
            01 // IDENTIDAD & TRAYECTORIA
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <h2 id="about-title" className="section-main-title">
            Sobre <span>mí</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="section-lead">
            Estudiante de Ingeniería de Sistemas con enfoque analítico en el desarrollo
            de software moderno, arquitecturas limpias y ciberseguridad.
          </p>
        </Reveal>
      </div>

      <AboutBento />
    </section>
  )
}
