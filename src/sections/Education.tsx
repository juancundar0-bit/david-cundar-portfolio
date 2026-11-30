import { Reveal } from '../components/animations/Reveal'
import { EducationTimeline } from '../components/education/EducationTimeline'
import { useTranslation } from '../i18n'

export function Education() {
  const { t } = useTranslation()

  return (
    <section
      id="education"
      className="section-container section-alt shell"
      aria-labelledby="education-title"
    >
      <div className="section-header">
        <Reveal>
          <div className="section-eyebrow">
            <i aria-hidden="true" />
            {t.education.eyebrow}
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <h2 id="education-title" className="section-main-title">
            {t.education.titleStart}
            <span>{t.education.titleAccent}</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="section-lead">{t.education.lead}</p>
        </Reveal>
      </div>

      <EducationTimeline />
    </section>
  )
}
