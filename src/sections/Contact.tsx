import { useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Globe2,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react'
import { Reveal } from '../components/animations/Reveal'
import { ContactForm } from '../components/contact/ContactForm'
import { ResumeCenter } from '../components/contact/ResumeCenter'
import { profile } from '../data/profile'
import { useTranslation } from '../i18n'
import type { ContactEndpointConfig } from '../types'

function GitHubMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.3-3.76-1.3-.5-1.29-1.23-1.63-1.23-1.63-1-.7.08-.68.08-.68 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.58 1.19 3.21.91.1-.7.38-1.18.7-1.45-2.48-.28-5.09-1.24-5.09-5.49 0-1.22.44-2.21 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.14a10.6 10.6 0 0 1 5.57 0c2.12-1.44 3.05-1.14 3.05-1.14.62 1.54.24 2.68.12 2.96.72.79 1.15 1.78 1.15 3 0 4.26-2.62 5.2-5.11 5.48.4.35.76 1.03.76 2.08v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  )
}

function LinkedInMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M4 3.2a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM2.4 9h3.4v12H2.4zm6 0h3.3v1.7h.1c.7-1.2 1.9-2 3.7-2 4 0 4.7 2.5 4.7 5.8V21h-3.5v-5.8c0-1.5 0-3.4-2.1-3.4s-2.6 1.6-2.6 3.3V21H8.4z" />
    </svg>
  )
}

const contactConfig: ContactEndpointConfig = {
  endpoint: null,
  directEmail: profile.email,
}

export function Contact() {
  const { t, language } = useTranslation()

  const whatsappUrl =
    language === 'en'
      ? 'https://wa.me/573187829660?text=Hi%20David%2C%20I%20visited%20your%20professional%20portfolio%20and%20would%20like%20to%20discuss%20a%20job%20opportunity%20or%20software%20development%20project%20with%20you.'
      : 'https://wa.me/573187829660?text=Hola%2C%20David.%20He%20visitado%20tu%20portafolio%20profesional%20y%20me%20gustar%C3%ADa%20conversar%20contigo%20sobre%20una%20oportunidad%20laboral%20o%20proyecto%20de%20desarrollo%20de%20software.'
  const [emailCopied, setEmailCopied] = useState(false)

  async function handleCopyEmail() {
    if (!profile.email) return
    try {
      await navigator.clipboard.writeText(profile.email)
      setEmailCopied(true)
      window.setTimeout(() => setEmailCopied(false), 2400)
    } catch {
      setEmailCopied(false)
    }
  }

  return (
    <section
      id="contact"
      className="section-container section-alt shell"
      aria-labelledby="contact-title"
    >
      <div className="section-header">
        <Reveal>
          <div className="section-eyebrow">
            <i aria-hidden="true" />
            {t.contact.eyebrow}
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <h2 id="contact-title" className="section-main-title">
            {t.contact.titleStart}
            <span>{t.contact.titleAccent}</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="section-lead">{t.contact.lead}</p>
        </Reveal>
      </div>

      <div className="contact-layout">
        <div className="contact-info-column">
          <Reveal delay={0.08}>
            <div className="contact-availability-card">
              <div className="contact-status-pill">
                <span className="status-dot" aria-hidden="true" />
                {t.contact.availabilityBadge}
              </div>

              <p className="contact-availability-detail">
                {t.contact.availabilityDetail}
              </p>

              <dl className="contact-meta-grid">
                <div className="contact-meta-item">
                  <dt>
                    <MapPin size={15} aria-hidden="true" />
                    {t.contact.locationLabel}
                  </dt>
                  <dd>{profile.location}</dd>
                </div>

                <div className="contact-meta-item">
                  <dt>
                    <Clock size={15} aria-hidden="true" />
                    {t.contact.timezoneLabel}
                  </dt>
                  <dd>{profile.timezone}</dd>
                </div>
              </dl>

              <div className="contact-modalities">
                <span className="contact-modalities-label">
                  <Globe2 size={14} aria-hidden="true" />
                  {t.contact.modalitiesLabel}
                </span>
                <ul className="contact-modality-list">
                  {t.contact.modalities.map((modality) => (
                    <li key={modality}>{modality}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="contact-channels-card">
              <h3 className="contact-card-heading">{t.contact.channelsTitle}</h3>

              <ul className="contact-channel-list">
                {profile.github && (
                  <li>
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-channel-link"
                    >
                      <span className="channel-icon">
                        <GitHubMark />
                      </span>
                      <span className="channel-copy">
                        <strong>{t.contact.githubPersonalLabel}</strong>
                        <small>{t.contact.githubPersonalDesc}</small>
                      </span>
                      <ArrowUpRight size={16} className="channel-arrow" aria-hidden="true" />
                    </a>
                  </li>
                )}

                {profile.secondaryGithub && (
                  <li>
                    <a
                      href={profile.secondaryGithub}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-channel-link"
                    >
                      <span className="channel-icon">
                        <GitHubMark />
                      </span>
                      <span className="channel-copy">
                        <strong>{t.contact.githubAcademicLabel}</strong>
                        <small>{t.contact.githubAcademicDesc}</small>
                      </span>
                      <ArrowUpRight size={16} className="channel-arrow" aria-hidden="true" />
                    </a>
                  </li>
                )}

                {profile.linkedin && (
                  <li>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-channel-link"
                    >
                      <span className="channel-icon">
                        <LinkedInMark />
                      </span>
                      <span className="channel-copy">
                        <strong>{t.contact.linkedinLabel}</strong>
                        <small>LinkedIn</small>
                      </span>
                      <ArrowUpRight size={16} className="channel-arrow" aria-hidden="true" />
                    </a>
                  </li>
                )}

                <li>
                  {profile.email ? (
                    <div className="contact-channel-link is-email-active">
                      <a
                        href={`mailto:${profile.email}`}
                        className="channel-email-main"
                      >
                        <span className="channel-icon">
                          <Mail size={18} aria-hidden="true" />
                        </span>
                        <span className="channel-copy">
                          <strong>{t.contact.emailLabel}</strong>
                          <small>{profile.email}</small>
                        </span>
                      </a>
                      <button
                        type="button"
                        className="channel-copy-btn"
                        onClick={handleCopyEmail}
                        aria-label={t.contact.copyEmail}
                        title={emailCopied ? t.contact.emailCopied : t.contact.copyEmail}
                      >
                        {emailCopied ? <Check size={15} /> : <Copy size={15} />}
                      </button>
                    </div>
                  ) : (
                    <div
                      className="contact-channel-link is-pending"
                      role="link"
                      aria-disabled="true"
                      title={`${t.contact.emailLabel} — ${t.contact.pendingLabel}`}
                    >
                      <span className="channel-icon">
                        <Mail size={18} aria-hidden="true" />
                      </span>
                      <span className="channel-copy">
                        <strong>{t.contact.emailLabel}</strong>
                        <small>{t.contact.pendingLabel}</small>
                      </span>
                    </div>
                  )}
                </li>

                {profile.whatsapp && (
                  <li>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-channel-link"
                    >
                      <span className="channel-icon">
                        <MessageCircle size={18} aria-hidden="true" />
                      </span>
                      <span className="channel-copy">
                        <strong>{t.contact.whatsappLabel}</strong>
                        <small>{t.contact.whatsappDesc}</small>
                      </span>
                      <ArrowUpRight size={16} className="channel-arrow" aria-hidden="true" />
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <ResumeCenter />
          </Reveal>
        </div>

        <div className="contact-form-column">
          <Reveal delay={0.12}>
            <ContactForm config={contactConfig} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
