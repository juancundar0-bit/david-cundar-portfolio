/** Enlace de navegación del portafolio. */
export interface SectionLink {
  readonly label: string
  readonly destination: string | null
  /** Sprint en el que se implementará esta sección. */
  readonly sprint: number
}

/** Área de interés profesional. */
export interface Interest {
  readonly label: string
  readonly code: string
  readonly color: string
}

/** Fotografía profesional (activar solo con imagen real). */
export interface ProfilePhoto {
  readonly src: string
  readonly alt: string
}

/** Datos centralizados del perfil profesional. */
export interface ProfileData {
  readonly name: string
  readonly givenName: string
  readonly surname: string
  readonly fullName: string
  readonly role: string
  readonly introduction: string
  readonly location: string
  readonly degree: string
  readonly university: string
  readonly semester: string
  readonly opportunities: string
  readonly photo: ProfilePhoto | null
  readonly cv: string | null
  readonly github: string | null
  readonly linkedin: string | null
  readonly email: string | null
}
