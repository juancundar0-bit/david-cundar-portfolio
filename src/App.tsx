import { useState } from 'react'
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
import { Projects } from './sections/Projects'
import { Experience } from './sections/Experience'
import { Cybersecurity } from './sections/Cybersecurity'

export default function App() {
  const [externalSkillId, setExternalSkillId] = useState<string | null>(null)
  const [externalProjectId, setExternalProjectId] = useState<string | null>(null)

  function handleNavigateToSkill(skillId: string) {
    const skillsSection = document.getElementById('skills')
    skillsSection?.scrollIntoView({ behavior: 'smooth' })
    setExternalSkillId(skillId)
  }

  function handleInspectProject(projectId: string) {
    const projectsSection = document.getElementById('projects')
    projectsSection?.scrollIntoView({ behavior: 'smooth' })
    setExternalProjectId(projectId)
  }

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

            <About />
            <Education />
            <Skills
              selectedSkillId={externalSkillId}
              onClearExternalSkill={() => setExternalSkillId(null)}
            />
            <Projects
              onNavigateToSkill={handleNavigateToSkill}
              externalProjectId={externalProjectId}
              onClearExternalProject={() => setExternalProjectId(null)}
            />
            <Experience onInspectProject={handleInspectProject} />
            <Cybersecurity
              onSelectSkill={handleNavigateToSkill}
              onInspectAuditProject={() =>
                handleInspectProject('security-audit')
              }
            />
          </main>

          <ScrollIndicator />
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}
