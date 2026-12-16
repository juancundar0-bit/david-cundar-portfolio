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
import { useTranslation } from '../i18n'

const interestIcons = [CodeXml, Smartphone, ShieldCheck] as const

export function Hero() {
  const { t, language } = useTranslation()
  const projectsLink =
    navigation.find((item) => item.destination === '#projects')?.destination ?? null
  const activeCv = language === 'en' ? (profile.cvEn ?? profile.cv) : profile.cv

  return (
    <section className="hero shell" aria-labelledby="hero-name">
      <div className="hero-copy">
        <Reveal>
          <div className="eyebrow">
            <i aria-hidden="true" />
            {t.hero.eyebrow}
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <p className="greeting">{t.hero.greeting}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 id="hero-name" aria-label={`${profile.givenName} ${profile.surname}`}>
            <TextReveal text={profile.givenName} delay={0.15} />{' '}
            <span>
              <TextReveal text={profile.surname} delay={0.35} />
            </span>
            <b aria-hidden="true">.</b>
          </h1>
        </Reveal>

        <Reveal delay={0.18}>
          <p className="role">
            <span className="role-main">{t.hero.roleMain}</span>
            <span className="role-divider" aria-hidden="true"> | </span>
            <span className="role-sub">{t.hero.roleSub}</span>
          </p>
          <p className="intro">{t.hero.introduction}</p>
        </Reveal>

        <Reveal delay={0.24}>
          <ul className="specialties" aria-label={t.hero.interestsLabel}>
            {interests.map((item, index) => {
              const Icon = interestIcons[index] ?? CodeXml
              const localizedInterest = t.hero.interests[index]
              return (
                <li key={item.code}>
                  <Icon size={15} aria-hidden="true" />
                  {localizedInterest ? localizedInterest.label : item.label}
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
                label={t.hero.exploreProjects}
                href={projectsLink}
                icon={ArrowUpRight}
              />
            </MagneticButton>
            <ResourceAction
              download
              label={t.hero.downloadCv}
              href={activeCv}
              icon={ArrowDownToLine}
            />
          </div>
          {(!projectsLink || !activeCv) && (
            <p id="resource-status" className="resource-status">
              {!projectsLink && !activeCv
                ? t.hero.resourceStatusBoth
                : !projectsLink
                  ? t.hero.resourceStatusProjects
                  : t.hero.resourceStatusCv}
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
