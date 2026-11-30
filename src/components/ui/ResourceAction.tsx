import type { LucideIcon } from 'lucide-react'

interface Props {
  label: string
  href: string | null
  icon: LucideIcon
  primary?: boolean
  download?: boolean
}

/**
 * Botón de acción principal o secundario. Si `href` es `null`,
 * renderiza un botón deshabilitado con `aria-describedby` apuntando
 * al estado de recurso pendiente.
 */
export function ResourceAction({
  label,
  href,
  icon: Icon,
  primary,
  download,
}: Props) {
  const className = 'resource-action ' + (primary ? 'primary' : 'secondary')

  const content = (
    <>
      {!primary && <Icon aria-hidden="true" size={16} />}
      {label}
      {primary && <Icon aria-hidden="true" size={17} />}
    </>
  )

  return href ? (
    <a className={className} href={href} download={download}>
      {content}
    </a>
  ) : (
    <button
      className={className}
      type="button"
      disabled
      aria-describedby="resource-status"
    >
      {content}
    </button>
  )
}
