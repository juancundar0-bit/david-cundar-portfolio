import { ArrowUp, ArrowUpRight, MapPin } from 'lucide-react'
import { navigation, profile } from '../../data/profile'
import { useTranslation } from '../../i18n'

type NavKey =
  | 'inicio'
  | 'about'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'cybersecurity'
  | 'contact'

function resolveNavKey(destination: string | null): NavKey {
  const id = destination?.replace('#', '') ?? ''
  if (
    id === 'inicio' ||
    id === 'about' ||
    id === 'skills' ||
    id === 'projects' ||
    id === 'experience' ||
    id === 'cybersecurity' ||
    id === 'contact'
  ) {
    return id
  }
  return 'inicio'
}

export function Footer() {
  const { t, language } = useTranslation()
  const currentYear = new Date().getFullYear()
  const whatsappUrl =
    language === 'en'
      ? 'https://wa.me/573187829660?text=Hi%20David%2C%20I%20visited%20your%20professional%20portfolio%20and%20would%20like%20to%20discuss%20a%20job%20opportunity%20or%20software%20development%20project%20with%20you.'
      : 'https://wa.me/573187829660?text=Hola%2C%20David.%20He%20visitado%20tu%20portafolio%20profesional%20y%20me%20gustar%C3%ADa%20conversar%20contigo%20sobre%20una%20oportunidad%20laboral%20o%20proyecto%20de%20desarrollo%20de%20software.'

  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <a href="#inicio" className="brand inline-flex items-center">
              <img src="/dc.svg" width="36" height="36" alt="" />
              <span>{profile.name}</span>
            </a>
            <p className="footer-tagline">{t.footer.tagline}</p>
            <p className="footer-location">
              <MapPin size={14} aria-hidden="true" />
              {t.footer.locationLine}
            </p>
          </div>

          <div className="footer-col">
            <h3>{t.footer.navigationTitle}</h3>
            <ul className="footer-links">
              {navigation.map((item) => {
                const label = t.header.navItems[resolveNavKey(item.destination)]
                return (
                  <li key={item.label}>
                    {item.destination ? (
                      <a href={item.destination}>{label}</a>
                    ) : (
                      <span>{label}</span>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="footer-col">
            <h3>{t.footer.channelsTitle}</h3>
            <ul className="footer-links">
              {profile.github && (
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-external-link"
                  >
                    {t.contact.githubPersonalLabel}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
              )}
              {profile.secondaryGithub && (
                <li>
                  <a
                    href={profile.secondaryGithub}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-external-link"
                  >
                    {t.contact.githubAcademicLabel}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
              )}
              {profile.linkedin && (
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-external-link"
                  >
                    {t.contact.linkedinLabel}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
              )}
              {profile.email && (
                <li>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </li>
              )}
              {profile.whatsapp && (
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-external-link"
                  >
                    {t.contact.whatsappLabel}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="footer-col">
            <h3>{t.footer.availabilityTitle}</h3>
            <p className="footer-availability-text">
              {t.footer.availabilityText}
            </p>
            <a href="#inicio" className="footer-top-btn">
              <ArrowUp size={14} aria-hidden="true" />
              {t.footer.backToTop}
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} {t.footer.copyright}
          </p>
          <p className="footer-built">{t.footer.builtWith}</p>
        </div>
      </div>
    </footer>
  )
}
