import { BriefcaseBusiness, GraduationCap, MapPin } from 'lucide-react'
import { Reveal } from '../components/animations/Reveal'
import { profile } from '../data/profile'
import { useTranslation } from '../i18n'

interface Fact {
  icon: typeof MapPin
  label: string
  value: string
  detail?: string
}

export function ProfileStrip() {
  const { t } = useTranslation()

  const facts: Fact[] = [
    {
      icon: MapPin,
      label: t.profileStrip.locationLabel,
      value: profile.location,
    },
    {
      icon: GraduationCap,
      label: t.profileStrip.educationLabel,
      value: t.education.programValue,
      detail: t.profileStrip.semester,
    },
    {
      icon: BriefcaseBusiness,
      label: t.profileStrip.opportunitiesLabel,
      value: t.profileStrip.opportunitiesValue,
    },
  ]

  return (
    <section
      id="datos"
      tabIndex={-1}
      aria-label={t.profileStrip.ariaLabel}
      className="profile-strip"
    >
      <Reveal delay={0.05}>
        <dl className="shell facts">
          {facts.map(({ icon: Icon, label, value, detail }) => (
            <div key={label} className="fact">
              <dt>
                <Icon aria-hidden="true" size={17} />
                {label}
              </dt>
              <dd>
                {value}
                {detail && (
                  <span className="fact-detail"> · {detail}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  )
}
