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
  readonly width?: number
  readonly height?: number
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
  readonly timezone: string
  readonly degree: string
  readonly university: string
  readonly semester: string
  readonly opportunities: string
  readonly targetModalities: readonly string[]
  readonly languages: readonly {
    readonly name: string
    readonly nameEn: string
    readonly level: string
    readonly levelEn: string
  }[]
  readonly photo: ProfilePhoto | null
  readonly cv: string | null
  readonly cvEn: string | null
  readonly github: string | null
  readonly secondaryGithub: string | null
  readonly linkedin: string | null
  readonly email: string | null
  readonly whatsapp: string | null
}

/** Motivos estructurados del formulario de contacto. */
export type ContactReasonId =
  | 'job-opportunity'
  | 'internship'
  | 'freelance'
  | 'collaboration'
  | 'inquiry'

export interface ContactFormValues {
  name: string
  email: string
  company: string
  reason: ContactReasonId
  message: string
}

export interface ContactEndpointConfig {
  readonly endpoint: string | null
  readonly directEmail: string | null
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

/** Categorías interactivas del portafolio de proyectos. */
export type ProjectCategoryId =
  | 'all'
  | 'web'
  | 'mobile'
  | 'database'
  | 'security'
  | 'collaborative'

export interface ProjectCategory {
  readonly id: ProjectCategoryId
  readonly label: string
  readonly count: number
}

/** Estado verificable del proyecto. */
export type ProjectStatus =
  | 'completed'
  | 'in-progress'
  | 'academic'
  | 'documented'

/** Modalidad de desarrollo del proyecto. */
export type ProjectScope = 'individual' | 'collaborative'

export interface ProjectTechnology {
  readonly name: string
  readonly role: string
  readonly skillId?: string
}

export interface ProjectRepository {
  readonly url: string | null
  readonly label: string
  readonly branch?: string
  readonly account: 'personal' | 'academic' | 'private'
  readonly note?: string
}

export interface ProjectDemo {
  readonly url: string | null
  readonly label: string
}

export interface ProjectContribution {
  readonly scope: ProjectScope
  readonly teamNote?: string
  readonly personalRole: string
  readonly items: readonly string[]
}

export interface ProjectEvidence {
  readonly verifiedSource: boolean
  readonly sourceSummary: string
  readonly screenshots: readonly {
    readonly src: string
    readonly alt: string
    readonly caption: string
  }[]
  readonly conceptualNote: string
}

export interface ProjectArchitectureLayer {
  readonly layer: string
  readonly detail: string
  readonly modules: readonly string[]
}

export interface ProjectArchitecture {
  readonly verifiedFromCode: boolean
  readonly summary: string
  readonly layers: readonly ProjectArchitectureLayer[]
}

export interface ProjectCaseStudy {
  readonly problem: string
  readonly objective: string
  readonly solution: string
  readonly architecture: ProjectArchitecture
  readonly implementedFeatures: readonly string[]
  readonly pendingOrUnverified?: readonly string[]
  readonly technicalChallenges: readonly {
    readonly challenge: string
    readonly resolution: string
  }[]
  readonly learnings: readonly string[]
}

export interface Project {
  readonly id: string
  readonly number: string
  readonly visible?: boolean
  readonly title: string
  readonly subtitle: string
  readonly classification: string
  readonly categories: readonly Exclude<ProjectCategoryId, 'all'>[]
  readonly featured?: boolean
  readonly secondaryFeatured?: boolean
  readonly status: ProjectStatus
  readonly statusLabel: string
  readonly summary: string
  readonly technologies: readonly ProjectTechnology[]
  readonly repository: ProjectRepository
  readonly demo: ProjectDemo
  readonly contribution: ProjectContribution
  readonly evidence: ProjectEvidence
  readonly caseStudy: ProjectCaseStudy
  readonly accentColor: string
}

/** Categorías de trayectoria y experiencia (Sprint 4). */
export type ExperienceCategoryId =
  | 'all'
  | 'education'
  | 'development'
  | 'collaborative'
  | 'labs'
  | 'learning'

export interface ExperienceCategory {
  readonly id: ExperienceCategoryId
  readonly label: string
  readonly count: number
}

export interface ExperienceItem {
  readonly id: string
  readonly category: Exclude<ExperienceCategoryId, 'all'>
  readonly categoryLabel: string
  readonly title: string
  readonly context: string
  readonly summary: string
  readonly highlights: readonly string[]
  readonly technologies: readonly string[]
  readonly repositoryUrl?: string
  readonly projectId?: string
  readonly iconName: string
}

export interface TransferableWorkExperience {
  readonly role: string
  readonly workplace: string
  readonly disclaimer: string
  readonly summary: string
  readonly transferableSkills: readonly string[]
  readonly techConnection: string
}

export interface TargetRole {
  readonly title: string
  readonly focus: string
}

/** Dominios y metodología de ciberseguridad (Sprint 4). */
export type SecurityDomainId =
  | 'web-security'
  | 'ethical-hacking'
  | 'secure-dev'
  | 'tools'

export interface SecurityToolInfo {
  readonly id: string
  readonly name: string
  readonly category: string
  readonly purpose: string
  readonly context: string
  readonly skillId?: string
}

export interface SecurityDomain {
  readonly id: SecurityDomainId
  readonly title: string
  readonly subtitle: string
  readonly badge: string
  readonly description: string
  readonly points: readonly string[]
  readonly relatedSkillIds: readonly string[]
  readonly iconName: string
}

export interface AuditStage {
  readonly stepNumber: string
  readonly id: string
  readonly title: string
  readonly shortLabel: string
  readonly description: string
  readonly deliverables: readonly string[]
  readonly iconName: string
}
