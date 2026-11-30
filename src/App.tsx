import { ArrowDown } from 'lucide-react'
import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { AmbientBackground } from './components/animations/AmbientBackground'
import { Header } from './components/layout/Header'
import { ScrollIndicator } from './components/ui/ScrollIndicator'
import { Hero } from './sections/Hero'
import { ProfileStrip } from './sections/ProfileStrip'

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

            {/* Secciones futuras — Sprints 2 a 6 */}
          </main>

          <ScrollIndicator />
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}
