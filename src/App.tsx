import { ArrowDown } from 'lucide-react'
import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { AmbientBackground } from './components/animations/AmbientBackground'
import { Header } from './components/layout/Header'
import { ScrollIndicator } from './components/ui/ScrollIndicator'
import { Hero } from './sections/Hero'
import { ProfileStrip } from './sections/ProfileStrip'
import { About } from './sections/About'
import { Education } from './sections/Education'
import { Skills } from './sections/Skills'

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#contenido" className="skip-link">
          Saltar al contenido
        </a>

        <AmbientBackground />

        <div id="inicio">
          <Header />

          <main id="contenido" tabIndex={-1}>
            <Hero />

            <div className="hero-baseline shell">
              <a href="#datos" className="scroll-link">
                <ArrowDown aria-hidden="true" size={14} />
                Desplázate
              </a>
              <span className="baseline-rule" aria-hidden="true" />
              <span className="folio-mark" aria-hidden="true">
                DC<span>/</span>PORTFOLIO
              </span>
            </div>

            <ProfileStrip />

            {/* Sprint 2: Presentación personal, formación y habilidades */}
            <About />
            <Education />
            <Skills />

            {/* Sprints posteriores: Proyectos (3), Experiencia (4), etc. */}
          </main>

          <ScrollIndicator />
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}
