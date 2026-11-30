import {
  ArrowDownToLine,
  ArrowUpRight,
  CodeXml,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import { Reveal } from '../components/animations/Reveal'
import { MagneticButton } from '../components/animations/MagneticButton'
import { TextReveal } from '../components/animations/TextReveal'
import { OrbitalExplorer } from '../components/orbit/OrbitalExplorer'
import { ResourceAction } from '../components/ui/ResourceAction'
import { SocialLinks } from '../components/ui/SocialLinks'
import { interests, navigation, profile } from '../data/profile'

const interestIcons = [CodeXml, Smartphone, ShieldCheck] as const

export function Hero() {
  const projectsLink =
    navigation.find((item) => item.label === 'Proyectos')?.destination ?? null

  return (
    <section className="hero shell" aria-labelledby="hero-name">
      <div className="hero-copy">
        <Reveal>
          <div className="eyebrow">
            <i aria-hidden="true" />
            Portafolio personal
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <p className="greeting">Hola, soy</p>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 id="hero-name">
            <TextReveal text={profile.givenName} delay={0.15} />{' '}
            <span>
              <TextReveal text={profile.surname} delay={0.35} />
            </span>
            <b aria-hidden="true">.</b>
          </h1>
        </Reveal>

        <Reveal delay={0.18}>
          <p className="role">
            <span className="role-main">Desarrollador de Software</span>
            <span className="role-divider" aria-hidden="true"> | </span>
            <span className="role-sub">Estudiante de Ingeniería de Sistemas</span>
          </p>
          <p className="intro">{profile.introduction}</p>
        </Reveal>

        <Reveal delay={0.24}>
          <ul className="specialties" aria-label="Áreas de interés">
            {interests.map((item, index) => {
              const Icon = interestIcons[index] ?? CodeXml
              return (
                <li key={item.code}>
                  <Icon size={15} aria-hidden="true" />
                  {item.label}
                </li>
              )
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="actions">
            <MagneticButton>
              <ResourceAction
                primary
                label="Explorar proyectos"
                href={projectsLink}
                icon={ArrowUpRight}
              />
            </MagneticButton>
            <ResourceAction
              download
              label="Descargar CV"
              href={profile.cv}
              icon={ArrowDownToLine}
            />
          </div>
          {(!projectsLink || !profile.cv) && (
            <p id="resource-status" className="resource-status">
              {!projectsLink && !profile.cv
                ? 'Proyectos y CV en preparación'
                : !projectsLink
                  ? 'Proyectos en preparación'
                  : 'CV en preparación'}
            </p>
          )}
        </Reveal>

        <Reveal delay={0.36}>
          <SocialLinks />
        </Reveal>
      </div>

      <Reveal delay={0.14} className="hero-visual" direction="right">
        <OrbitalExplorer />
      </Reveal>
    </section>
  )
}
