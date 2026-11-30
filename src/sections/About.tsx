import { Reveal } from '../components/animations/Reveal'
import { AboutBento } from '../components/about/AboutBento'
import { useTranslation } from '../i18n'

export function About() {
  const { t } = useTranslation()

  return (
    <section id="about" className="section-container shell" aria-labelledby="about-title">
      <div className="section-header">
        <Reveal>
          <div className="section-eyebrow">
            <i aria-hidden="true" />
            {t.about.eyebrow}
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <h2 id="about-title" className="section-main-title">
            {t.about.titleStart}
            <span>{t.about.titleAccent}</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="section-lead">{t.about.lead}</p>
        </Reveal>
      </div>

      <AboutBento />
    </section>
  )
}
