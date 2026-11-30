import {
  Camera,
  Compass,
  GraduationCap,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { Reveal } from '../animations/Reveal'
import { profile } from '../../data/profile'
import { useTranslation } from '../../i18n'

export function AboutBento() {
  const { language, t } = useTranslation()
  const isEn = language === 'en'

  return (
    <div className="about-bento-grid">
      {/* 1. Tarjeta principal: Narrativa profesional */}
      <Reveal className="bento-card bento-bio" delay={0.05}>
        <div className="bento-card-header">
          <span className="bento-tag">
            <Sparkles size={13} aria-hidden="true" />
            {isEn ? 'Professional Profile' : 'Perfil Profesional'}
          </span>
          <span className="bento-serial">
            {isEn ? '01 // BACKGROUND' : '01 // TRAYECTORIA'}
          </span>
        </div>
        <h3 className="bento-title">
          {isEn
            ? 'Building functional, secure software focused on delivering real value.'
            : 'Construyendo software funcional, seguro y enfocado en aportar valor real.'}
        </h3>
        <div className="bento-bio-content">
          <p>{t.about.bio.paragraph1}</p>
          <p>{t.about.bio.paragraph2}</p>
          <p>{t.about.bio.paragraph3}</p>
        </div>
      </Reveal>

      {/* 2. Tarjeta de identidad / Fotografía profesional */}
      <Reveal className="bento-card bento-identity" delay={0.1}>
        <div className="bento-card-header">
          <span className="bento-tag">
            <Camera size={13} aria-hidden="true" />
            {t.about.photoPendingTitle}
          </span>
          <span className="bento-serial">{isEn ? 'PROFILE' : 'PERFIL'}</span>
        </div>
        <div className="identity-photo-frame">
          {profile.photo ? (
            <img
              src={profile.photo.src}
              alt={profile.photo.alt}
              className="identity-real-photo"
            />
          ) : (
            <div
              className="identity-monogram"
              aria-label={
                isEn
                  ? 'Space for professional portrait — David Cundar Monogram'
                  : 'Espacio para fotografía profesional — Monograma David Cundar'
              }
            >
              <span className="monogram-text">DC</span>
              <div className="monogram-glow" aria-hidden="true" />
              <div className="monogram-scanline" aria-hidden="true" />
              <span className="photo-placeholder-hint">
                {t.about.photoPendingSubtitle}
              </span>
            </div>
          )}
        </div>
        <div className="identity-info">
          <h3 className="identity-name">{profile.fullName}</h3>
          <p className="identity-role">
            {t.hero.roleMain} | {t.hero.roleSub}
          </p>
          <div className="identity-badge">
            <span className="identity-badge-dot" />
            {profile.university}
          </div>
        </div>
      </Reveal>

      {/* 3. Tarjeta de Perfil Académico */}
      <Reveal className="bento-card bento-academic" delay={0.15}>
        <div className="bento-card-header">
          <span className="bento-tag">
            <GraduationCap size={13} aria-hidden="true" />
            {isEn ? 'University' : 'Universidad'}
          </span>
          <span className="bento-serial">
            {isEn ? '02 // ACADEMICS' : '02 // ACADEMIA'}
          </span>
        </div>
        <h3 className="bento-card-heading">{t.about.academicProgram}</h3>
        <p className="bento-institution">{t.about.academicInstitution}</p>
        <p className="bento-semester-badge">{t.education.semesterValue}</p>
        <p className="bento-card-desc">
          {isEn
            ? 'Rigorous training focused on software engineering, systems architecture, data structures, and cybersecurity.'
            : 'Formación rigurosa orientada a la ingeniería de software, arquitectura de sistemas, estructuras de datos y seguridad informática.'}
        </p>
      </Reveal>

      {/* 4. Tarjeta de Objetivos y Modalidad Remota */}
      <Reveal className="bento-card bento-career" delay={0.2}>
        <div className="bento-card-header">
          <span className="bento-tag">
            <Compass size={13} aria-hidden="true" />
            {t.about.targetCardTitle}
          </span>
          <span className="bento-serial">
            {isEn ? '03 // GOALS' : '03 // METAS'}
          </span>
        </div>
        <h3 className="bento-card-heading">
          {isEn ? 'Remote Opportunities' : 'Oportunidades Remotas'}
        </h3>
        <p className="bento-card-desc">{t.about.bio.paragraph4}</p>
        <div className="bento-tags-list">
          <span className="bento-chip">{isEn ? 'Junior Roles' : 'Cargos Junior'}</span>
          <span className="bento-chip">Trainee</span>
          <span className="bento-chip">
            {isEn ? 'International Freelance' : 'Freelance Internacional'}
          </span>
          <span className="bento-chip">{isEn ? 'Spain & LatAm' : 'España & LatAm'}</span>
        </div>
      </Reveal>

      {/* 5. Tarjeta de Ubicación & Zona Horaria */}
      <Reveal className="bento-card bento-location" delay={0.25}>
        <div className="bento-card-header">
          <span className="bento-tag">
            <MapPin size={13} aria-hidden="true" />
            {t.profileStrip.locationLabel}
          </span>
          <span className="bento-serial">{isEn ? '04 // BASE' : '04 // BASE'}</span>
        </div>
        <div className="location-content">
          <h3 className="location-city">{profile.location}</h3>
          <span className="location-tz">
            {t.contact.timezoneLabel}: UTC-5 (COT)
          </span>
          <p className="location-desc">
            {isEn
              ? 'Time zone aligned with teams across the Americas and adaptable for collaboration with companies in Spain and Europe.'
              : 'Disponibilidad horaria sincronizada para equipos de América y adaptable para jornadas de trabajo con empresas de España y Europa.'}
          </p>
        </div>
      </Reveal>

      {/* 6. Tarjeta de Filosofía de Código / Terminal Snippet */}
      <Reveal className="bento-card bento-code" delay={0.3}>
        <div className="bento-card-header">
          <span className="bento-tag">
            <Terminal size={13} aria-hidden="true" />
            {isEn ? 'Code Philosophy' : 'Filosofía de Código'}
          </span>
          <span className="bento-serial">
            {isEn ? '05 // MANIFESTO' : '05 // MANIFIESTO'}
          </span>
        </div>
        <div className="code-snippet-box">
          <div className="code-snippet-top">
            <span className="dot red" />
            <span className="dot yellow" />
            <span className="dot green" />
            <span className="filename">engineer.config.ts</span>
          </div>
          <pre className="code-snippet-content">
            <code>
              <span className="kwd">const</span> <span className="var">developer</span>: <span className="type">DeveloperProfile</span> = &#123;{'\n'}
              {'  '}<span className="prop">mindset</span>: <span className="str">'Curiosidad técnica & mejora continua'</span>,{'\n'}
              {'  '}<span className="prop">principles</span>: [{'\n'}
              {'    '}<span className="str">'Clean Code & SOLID'</span>,{'\n'}
              {'    '}<span className="str">'Security by Design'</span>,{'\n'}
              {'    '}<span className="str">'Mantenibilidad rigurosa'</span>,{'\n'}
              {'  '}],{'\n'}
              {'  '}<span className="prop">remoteReady</span>: <span className="bool">true</span>,{'\n'}
              &#125;
            </code>
          </pre>
        </div>
      </Reveal>
    </div>
  )
}
