import { useId, useState, type FormEvent } from 'react'
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react'
import { profile } from '../../data/profile'
import { useTranslation } from '../../i18n'
import type {
  ContactEndpointConfig,
  ContactFormValues,
  ContactReasonId,
} from '../../types'

interface ContactFormProps {
  readonly config: ContactEndpointConfig
  readonly onSubmitCustom?: (values: ContactFormValues) => Promise<void>
}

type FormErrors = Partial<Record<keyof ContactFormValues, string>>
type SubmissionState = 'idle' | 'submitting' | 'success' | 'error'

const initialValues: ContactFormValues = {
  name: '',
  email: '',
  company: '',
  reason: 'job-opportunity',
  message: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function ContactForm({ config, onSubmitCustom }: ContactFormProps) {
  const { t } = useTranslation()
  const formId = useId()
  const [values, setValues] = useState<ContactFormValues>(initialValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<SubmissionState>('idle')
  const [copiedDraft, setCopiedDraft] = useState(false)

  const hasDeliveryChannel = Boolean(config.endpoint || onSubmitCustom)
  const reasonKeys: readonly ContactReasonId[] = [
    'job-opportunity',
    'internship',
    'freelance',
    'collaboration',
    'inquiry',
  ]

  function validate(current: ContactFormValues): FormErrors {
    const nextErrors: FormErrors = {}
    const trimmedName = current.name.trim()
    const trimmedEmail = current.email.trim()
    const trimmedMessage = current.message.trim()

    if (!trimmedName) {
      nextErrors.name = t.contact.form.validation.nameRequired
    } else if (trimmedName.length < 2) {
      nextErrors.name = t.contact.form.validation.nameMin
    }

    if (!trimmedEmail) {
      nextErrors.email = t.contact.form.validation.emailRequired
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = t.contact.form.validation.emailInvalid
    }

    if (!trimmedMessage) {
      nextErrors.message = t.contact.form.validation.messageRequired
    } else if (trimmedMessage.length < 20) {
      nextErrors.message = t.contact.form.validation.messageMin
    }

    return nextErrors
  }

  function updateField<K extends keyof ContactFormValues>(
    field: K,
    value: ContactFormValues[K],
  ) {
    setValues((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev }
        delete copy[field]
        return copy
      })
    }
    if (status === 'success' || status === 'error') {
      setStatus('idle')
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const validationErrors = validate(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    if (!hasDeliveryChannel) {
      return
    }

    setStatus('submitting')
    try {
      if (onSubmitCustom) {
        await onSubmitCustom(values)
      } else if (config.endpoint) {
        const response = await fetch(config.endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(values),
        })
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }
      }
      setStatus('success')
      setValues(initialValues)
    } catch {
      setStatus('error')
    }
  }

  function buildPreparedMessage(): { subject: string; body: string } | null {
    const validationErrors = validate(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      return null
    }

    const reasonText = t.contact.form.reasons[values.reason]
    const companyLine = values.company.trim()
      ? `\n${t.contact.form.companyLabel}: ${values.company.trim()}`
      : ''
    const body = [
      `${t.contact.form.nameLabel}: ${values.name.trim()}`,
      `${t.contact.form.emailLabel}: ${values.email.trim()}${companyLine}`,
      `${t.contact.form.reasonLabel}: ${reasonText}`,
      '',
      values.message.trim(),
    ].join('\n')

    const subject = `${reasonText} — ${values.name.trim()}`
    return { subject, body }
  }

  function handleOpenEmail() {
    const prepared = buildPreparedMessage()
    if (!prepared || !profile.email) return
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(prepared.subject)}&body=${encodeURIComponent(prepared.body)}`
    window.location.href = mailtoUrl
  }

  function handleOpenWhatsapp() {
    const prepared = buildPreparedMessage()
    if (!prepared || !profile.whatsapp) return
    const digits = profile.whatsapp.replace(/\D/g, '')
    const whatsappUrl = `https://wa.me/${digits}?text=${encodeURIComponent(prepared.body)}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  async function handleCopyDraft() {
    const prepared = buildPreparedMessage()
    if (!prepared) return

    try {
      await navigator.clipboard.writeText(prepared.body)
      setCopiedDraft(true)
      window.setTimeout(() => setCopiedDraft(false), 2600)
    } catch {
      setCopiedDraft(false)
    }
  }

  return (
    <form
      className="contact-form-card"
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={`${formId}-title`}
    >
      <div className="contact-form-header">
        <h3 id={`${formId}-title`}>{t.contact.form.title}</h3>
        <p>{t.contact.form.subtitle}</p>
      </div>

      {!hasDeliveryChannel && (
        <div
          className="contact-form-notice"
          role="note"
          aria-labelledby={`${formId}-notice-title`}
        >
          <Info size={18} aria-hidden="true" />
          <div>
            <strong id={`${formId}-notice-title`}>
              {t.contact.form.pendingTitle}
            </strong>
            <p>{t.contact.form.pendingDescription}</p>
          </div>
        </div>
      )}

      <div className="contact-form-grid">
        <div className="contact-field">
          <label htmlFor={`${formId}-name`}>
            {t.contact.form.nameLabel} <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${formId}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder={t.contact.form.namePlaceholder}
            value={values.name}
            onChange={(e) => updateField('name', e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${formId}-name-error` : undefined}
          />
          {errors.name && (
            <span id={`${formId}-name-error`} className="field-error" role="alert">
              {errors.name}
            </span>
          )}
        </div>

        <div className="contact-field">
          <label htmlFor={`${formId}-email`}>
            {t.contact.form.emailLabel} <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder={t.contact.form.emailPlaceholder}
            value={values.email}
            onChange={(e) => updateField('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${formId}-email-error` : undefined}
          />
          {errors.email && (
            <span id={`${formId}-email-error`} className="field-error" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        <div className="contact-field">
          <label htmlFor={`${formId}-company`}>
            {t.contact.form.companyLabel}{' '}
            <span className="field-optional">{t.contact.form.companyOptional}</span>
          </label>
          <input
            id={`${formId}-company`}
            name="company"
            type="text"
            autoComplete="organization"
            placeholder={t.contact.form.companyPlaceholder}
            value={values.company}
            onChange={(e) => updateField('company', e.target.value)}
          />
        </div>

        <div className="contact-field">
          <label htmlFor={`${formId}-reason`}>{t.contact.form.reasonLabel}</label>
          <select
            id={`${formId}-reason`}
            name="reason"
            value={values.reason}
            onChange={(e) =>
              updateField('reason', e.target.value as ContactReasonId)
            }
          >
            {reasonKeys.map((key) => (
              <option key={key} value={key}>
                {t.contact.form.reasons[key]}
              </option>
            ))}
          </select>
        </div>

        <div className="contact-field contact-field-full">
          <div className="field-label-row">
            <label htmlFor={`${formId}-message`}>
              {t.contact.form.messageLabel} <span aria-hidden="true">*</span>
            </label>
            <span className="field-char-count">
              {values.message.trim().length} {t.contact.form.charactersSuffix}
            </span>
          </div>
          <textarea
            id={`${formId}-message`}
            name="message"
            rows={5}
            required
            placeholder={t.contact.form.messagePlaceholder}
            value={values.message}
            onChange={(e) => updateField('message', e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? `${formId}-message-error` : undefined
            }
          />
          {errors.message && (
            <span
              id={`${formId}-message-error`}
              className="field-error"
              role="alert"
            >
              {errors.message}
            </span>
          )}
        </div>
      </div>

      {status === 'success' && (
        <div className="contact-feedback success" role="status" aria-live="polite">
          <CheckCircle2 size={18} aria-hidden="true" />
          <div>
            <strong>{t.contact.form.successTitle}</strong>
            <p>{t.contact.form.successBody}</p>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div className="contact-feedback error" role="alert">
          <AlertCircle size={18} aria-hidden="true" />
          <div>
            <strong>{t.contact.form.errorTitle}</strong>
            <p>{t.contact.form.errorBody}</p>
          </div>
        </div>
      )}

      <div className="contact-form-actions">
        {hasDeliveryChannel ? (
          <>
            <button
              type="submit"
              className="resource-action primary"
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 size={16} className="spin" aria-hidden="true" />
                  {t.contact.form.submittingLabel}
                </>
              ) : (
                <>
                  {t.contact.form.submitLabel}
                  <Send size={16} aria-hidden="true" />
                </>
              )}
            </button>
            <button
              type="button"
              className="resource-action secondary"
              onClick={handleCopyDraft}
            >
              {copiedDraft ? (
                <>
                  <Check size={16} aria-hidden="true" />
                  {t.contact.form.draftCopiedLabel}
                </>
              ) : (
                <>
                  <Copy size={16} aria-hidden="true" />
                  {t.contact.form.copyDraftLabel}
                </>
              )}
            </button>
          </>
        ) : (
          <>
            {profile.email && (
              <button
                type="button"
                className="resource-action primary"
                onClick={handleOpenEmail}
              >
                <Mail size={16} aria-hidden="true" />
                {t.contact.form.sendEmailLabel}
              </button>
            )}
            {profile.whatsapp && (
              <button
                type="button"
                className="resource-action secondary"
                onClick={handleOpenWhatsapp}
              >
                <MessageCircle size={16} aria-hidden="true" />
                {t.contact.form.sendWhatsappLabel}
              </button>
            )}
            <button
              type="button"
              className="resource-action secondary"
              onClick={handleCopyDraft}
            >
              {copiedDraft ? (
                <>
                  <Check size={16} aria-hidden="true" />
                  {t.contact.form.draftCopiedLabel}
                </>
              ) : (
                <>
                  <Copy size={16} aria-hidden="true" />
                  {t.contact.form.copyDraftLabel}
                </>
              )}
            </button>
          </>
        )}
      </div>
    </form>
  )
}
