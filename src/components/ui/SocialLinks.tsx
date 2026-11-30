import { Mail } from 'lucide-react'
import { profile } from '../../data/profile'
import { useTranslation } from '../../i18n'

function BrandIcon({ brand }: { brand: 'GitHub' | 'LinkedIn' | 'Email' }) {
  if (brand === 'Email') return <Mail aria-hidden="true" size={17} />

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="17"
      height="17"
      fill="currentColor"
    >
      {brand === 'LinkedIn' ? (
        <path d="M4 3.2a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM2.4 9h3.4v12H2.4zm6 0h3.3v1.7h.1c.7-1.2 1.9-2 3.7-2 4 0 4.7 2.5 4.7 5.8V21h-3.5v-5.8c0-1.5 0-3.4-2.1-3.4s-2.6 1.6-2.6 3.3V21H8.4z" />
      ) : (
        <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.3-3.76-1.3-.5-1.29-1.23-1.63-1.23-1.63-1-.7.08-.68.08-.68 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.58 1.19 3.21.91.1-.7.38-1.18.7-1.45-2.48-.28-5.09-1.24-5.09-5.49 0-1.22.44-2.21 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.14a10.6 10.6 0 0 1 5.57 0c2.12-1.44 3.05-1.14 3.05-1.14.62 1.54.24 2.68.12 2.96.72.79 1.15 1.78 1.15 3 0 4.26-2.62 5.2-5.11 5.48.4.35.76 1.03.76 2.08v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
      )}
    </svg>
  )
}

export function SocialLinks() {
  const { language } = useTranslation()
  const emailLabel = language === 'en' ? 'Email' : 'Correo'

  const items = [
    profile.github
      ? {
          key: 'github',
          brand: 'GitHub' as const,
          label: 'GitHub',
          href: profile.github,
          external: true,
        }
      : null,
    profile.linkedin
      ? {
          key: 'linkedin',
          brand: 'LinkedIn' as const,
          label: 'LinkedIn',
          href: profile.linkedin,
          external: true,
        }
      : null,
    profile.email
      ? {
          key: 'email',
          brand: 'Email' as const,
          label: emailLabel,
          href: `mailto:${profile.email}`,
          external: false,
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null)

  return (
    <ul
      className="socials"
      aria-label={language === 'en' ? 'Profiles and email' : 'Perfiles y correo'}
    >
      {items.map(({ key, brand, label, href, external }) => (
        <li key={key}>
          <a
            href={href}
            {...(external
              ? { target: '_blank', rel: 'noopener noreferrer' }
              : {})}
          >
            <BrandIcon brand={brand} />
            {label}
          </a>
        </li>
      ))}
    </ul>
  )
}
