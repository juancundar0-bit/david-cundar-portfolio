import { BriefcaseBusiness, GraduationCap, MapPin } from 'lucide-react'
import { Reveal } from '../components/animations/Reveal'
import { profile } from '../data/profile'

interface Fact {
  icon: typeof MapPin
  label: string
  value: string
  detail?: string
}

const facts: Fact[] = [
  { icon: MapPin, label: 'Ubicación', value: profile.location },
  {
    icon: GraduationCap,
    label: 'Formación',
    value: profile.degree,
    detail: profile.semester,
  },
  {
    icon: BriefcaseBusiness,
    label: 'Oportunidades',
    value: profile.opportunities,
  },
]

export function ProfileStrip() {
  return (
    <section
      id="datos"
      tabIndex={-1}
      aria-label="Datos de perfil"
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
