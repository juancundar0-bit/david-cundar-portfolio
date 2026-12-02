import { lazy, Suspense, useState } from 'react'
import { ArrowDown } from 'lucide-react'
import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { AmbientBackground } from './components/animations/AmbientBackground'
import { Header } from './components/layout/Header'
import { ScrollIndicator } from './components/ui/ScrollIndicator'
import { LanguageProvider, useTranslation } from './i18n'
import { Hero } from './sections/Hero'
import { ProfileStrip } from './sections/ProfileStrip'

const About = lazy(() =>
  import('./sections/About').then((m) => ({ default: m.About })),
)
const Projects = lazy(() =>
  import('./sections/Projects').then((m) => ({ default: m.Projects })),
)
const Skills = lazy(() =>
  import('./sections/Skills').then((m) => ({ default: m.Skills })),
)
const Education = lazy(() =>
  import('./sections/Education').then((m) => ({ default: m.Education })),
)
const Experience = lazy(() =>
  import('./sections/Experience').then((m) => ({ default: m.Experience })),
)
const Cybersecurity = lazy(() =>
  import('./sections/Cybersecurity').then((m) => ({ default: m.Cybersecurity })),
)
const Contact = lazy(() =>
  import('./sections/Contact').then((m) => ({ default: m.Contact })),
)
const Footer = lazy(() =>
  import('./components/layout/Footer').then((m) => ({ default: m.Footer })),
)

function PortfolioContent() {
  const { t } = useTranslation()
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
          {t.header.skipLink}
        </a>

        <AmbientBackground />

        <div id="inicio">
          <Header />

          <main id="contenido" tabIndex={-1}>
            <Hero />

            <div className="hero-baseline shell">
              <a href="#datos" className="scroll-link">
                <ArrowDown aria-hidden="true" size={14} />
                {t.hero.scrollDown}
              </a>
              <span className="baseline-rule" aria-hidden="true" />
              <span className="folio-mark" aria-hidden="true">
                DC<span>/</span>PORTFOLIO
              </span>
            </div>

            <ProfileStrip />

            <Suspense fallback={<div className="section-container shell" aria-hidden="true" />}>
              <About />
              <Projects
                onNavigateToSkill={handleNavigateToSkill}
                externalProjectId={externalProjectId}
                onClearExternalProject={() => setExternalProjectId(null)}
              />
              <Skills
                selectedSkillId={externalSkillId}
                onClearExternalSkill={() => setExternalSkillId(null)}
              />
              <Education />
              <Experience onInspectProject={handleInspectProject} />
              <Cybersecurity
                onSelectSkill={handleNavigateToSkill}
                onInspectAuditProject={() =>
                  handleInspectProject('security-audit')
                }
              />
              <Contact />
            </Suspense>
          </main>

          <Suspense fallback={null}>
            <Footer />
          </Suspense>
          <ScrollIndicator />
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <PortfolioContent />
    </LanguageProvider>
  )
}
