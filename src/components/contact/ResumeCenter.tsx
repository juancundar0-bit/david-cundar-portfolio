import { useId } from 'react'
import { ArrowDownToLine, FileText } from 'lucide-react'
import { profile } from '../../data/profile'
import { useTranslation } from '../../i18n'

export function ResumeCenter() {
  const { t } = useTranslation()
  const statusId = useId()

  const cvItems = [
    {
      id: 'cv-es',
      label: t.contact.cvEsLabel,
      href: profile.cv,
      langTag: 'ES · PDF',
    },
    {
      id: 'cv-en',
      label: t.contact.cvEnLabel,
      href: profile.cvEn,
      langTag: 'EN · PDF',
    },
  ] as const

  const anyPending = !profile.cv || !profile.cvEn

  return (
    <div className="resume-center-card">
      <div className="resume-center-head">
        <div className="resume-icon-wrap" aria-hidden="true">
          <FileText size={20} />
        </div>
        <div>
          <h3>{t.contact.cvTitle}</h3>
          <p>{t.contact.cvLead}</p>
        </div>
      </div>

      <div className="resume-actions-grid">
        {cvItems.map((item) =>
          item.href ? (
            <a
              key={item.id}
              href={item.href}
              download
              className="resume-download-btn"
            >
              <span className="resume-lang-tag">{item.langTag}</span>
              <span className="resume-btn-label">{item.label}</span>
              <ArrowDownToLine size={16} aria-hidden="true" />
            </a>
          ) : (
            <button
              key={item.id}
              type="button"
              disabled
              className="resume-download-btn is-pending"
              aria-describedby={statusId}
              title={`${item.label} — ${t.contact.cvPendingStatus}`}
            >
              <span className="resume-lang-tag">{item.langTag}</span>
              <span className="resume-btn-label">{item.label}</span>
              <ArrowDownToLine size={16} aria-hidden="true" />
            </button>
          ),
        )}
      </div>

      <p id={statusId} className="resume-status-note">
        {anyPending ? t.contact.cvPendingStatus : t.contact.cvAvailableStatus}
      </p>
    </div>
  )
}
