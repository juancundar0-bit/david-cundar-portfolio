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
  readonly bio: {
    readonly paragraph1: string
    readonly paragraph2: string
    readonly paragraph3: string
    readonly paragraph4: string
  }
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

/** Pilar formativo académico de la carrera. */
export interface AcademicPillar {
  readonly title: string
  readonly area: string
  readonly description: string
  readonly practicalApplication: string
  readonly iconName: string
}

/** Información de formación académica. */
export interface EducationInfo {
  readonly institution: string
  readonly program: string
  readonly status: string
  readonly currentSemester: string
  readonly focus: string
  readonly pillars: readonly AcademicPillar[]
}

/** Categorías de la matriz de habilidades técnicas. */
export type SkillCategoryId =
  | 'all'
  | 'languages'
  | 'frontend'
  | 'mobile'
  | 'backend'
  | 'tools'
  | 'security'

export interface SkillCategory {
  readonly id: SkillCategoryId
  readonly label: string
  readonly count: number
}

/** Definición de una habilidad técnica. */
export interface Skill {
  readonly id: string
  readonly name: string
  readonly category: Exclude<SkillCategoryId, 'all'>
  readonly shortDescription: string
  readonly purpose: string
  readonly application: string
  readonly context: string
  readonly iconName: string
  readonly tag?: string
}
