import type { ContactReasonId } from '../types'

export type Language = 'es' | 'en'

export interface TranslationDictionary {
  readonly meta: {
    readonly title: string
    readonly description: string
  }
  readonly header: {
    readonly skipLink: string
    readonly navLabel: string
    readonly navItems: {
      readonly inicio: string
      readonly about: string
      readonly skills: string
      readonly projects: string
      readonly experience: string
      readonly cybersecurity: string
      readonly contact: string
    }
    readonly comingSoon: string
    readonly availability: string
    readonly openMenu: string
    readonly closeMenu: string
    readonly languageGroupLabel: string
  }
  readonly hero: {
    readonly eyebrow: string
    readonly greeting: string
    readonly roleMain: string
    readonly roleSub: string
    readonly introduction: string
    readonly interestsLabel: string
    readonly interests: readonly {
      readonly code: string
      readonly label: string
    }[]
    readonly exploreProjects: string
    readonly downloadCv: string
    readonly resourceStatusBoth: string
    readonly resourceStatusProjects: string
    readonly resourceStatusCv: string
    readonly scrollDown: string
    readonly orbitBadge: string
    readonly orbitReset: string
  }
  readonly profileStrip: {
    readonly ariaLabel: string
    readonly locationLabel: string
    readonly educationLabel: string
    readonly semester: string
    readonly opportunitiesLabel: string
    readonly opportunitiesValue: string
  }
  readonly about: {
    readonly eyebrow: string
    readonly titleStart: string
    readonly titleAccent: string
    readonly lead: string
    readonly photoPendingTitle: string
    readonly photoPendingSubtitle: string
    readonly bio: {
      readonly paragraph1: string
      readonly paragraph2: string
      readonly paragraph3: string
      readonly paragraph4: string
    }
    readonly focusCardTitle: string
    readonly focusCardItems: readonly string[]
    readonly academicCardTitle: string
    readonly academicInstitution: string
    readonly academicProgram: string
    readonly academicSemester: string
    readonly targetCardTitle: string
    readonly targetCardBody: string
    readonly manifestoQuote: string
  }
  readonly education: {
    readonly eyebrow: string
    readonly titleStart: string
    readonly titleAccent: string
    readonly lead: string
    readonly institutionLabel: string
    readonly programValue: string
    readonly statusValue: string
    readonly semesterValue: string
    readonly focusValue: string
  }
  readonly skills: {
    readonly eyebrow: string
    readonly titleStart: string
    readonly titleAccent: string
    readonly lead: string
    readonly filterLabel: string
    readonly categories: {
      readonly all: string
      readonly languages: string
      readonly frontend: string
      readonly mobile: string
      readonly backend: string
      readonly tools: string
      readonly security: string
    }
    readonly constellationTitle: string
    readonly constellationLead: string
    readonly constellationHint: string
    readonly closeDetails: string
  }
  readonly projects: {
    readonly eyebrow: string
    readonly titleStart: string
    readonly titleAccent: string
    readonly lead: string
    readonly filterLabel: string
    readonly categories: {
      readonly all: string
      readonly web: string
      readonly mobile: string
      readonly database: string
      readonly security: string
      readonly collaborative: string
    }
    readonly featuredBadge: string
    readonly viewCaseStudy: string
    readonly viewRepository: string
    readonly privateRepoNote: string
    readonly demoPending: string
    readonly closeModal: string
  }
  readonly experience: {
    readonly eyebrow: string
    readonly titleStart: string
    readonly titleAccent: string
    readonly lead: string
    readonly filterLabel: string
    readonly categories: {
      readonly all: string
      readonly education: string
      readonly development: string
      readonly collaborative: string
      readonly labs: string
      readonly learning: string
    }
    readonly inspectProject: string
    readonly transferableTitle: string
    readonly targetRolesTitle: string
  }
  readonly cybersecurity: {
    readonly eyebrow: string
    readonly titleStart: string
    readonly titleAccent: string
    readonly lead: string
    readonly disclaimer: string
    readonly inspectAuditProject: string
    readonly workflowTitle: string
    readonly visualizationTitle: string
  }
  readonly contact: {
    readonly eyebrow: string
    readonly titleStart: string
    readonly titleAccent: string
    readonly lead: string
    readonly availabilityBadge: string
    readonly availabilityDetail: string
    readonly locationLabel: string
    readonly timezoneLabel: string
    readonly modalitiesLabel: string
    readonly modalities: readonly string[]
    readonly channelsTitle: string
    readonly githubPersonalLabel: string
    readonly githubPersonalDesc: string
    readonly githubAcademicLabel: string
    readonly githubAcademicDesc: string
    readonly linkedinLabel: string
    readonly emailLabel: string
    readonly whatsappLabel: string
    readonly whatsappDesc: string
    readonly pendingLabel: string
    readonly copyEmail: string
    readonly emailCopied: string
    readonly cvTitle: string
    readonly cvLead: string
    readonly cvEsLabel: string
    readonly cvEnLabel: string
    readonly cvPendingStatus: string
    readonly cvAvailableStatus: string
    readonly form: {
      readonly title: string
      readonly subtitle: string
      readonly nameLabel: string
      readonly namePlaceholder: string
      readonly emailLabel: string
      readonly emailPlaceholder: string
      readonly companyLabel: string
      readonly companyOptional: string
      readonly companyPlaceholder: string
      readonly reasonLabel: string
      readonly reasons: Readonly<Record<ContactReasonId, string>>
      readonly messageLabel: string
      readonly messagePlaceholder: string
      readonly charactersSuffix: string
      readonly submitLabel: string
      readonly submittingLabel: string
      readonly sendEmailLabel: string
      readonly sendWhatsappLabel: string
      readonly copyDraftLabel: string
      readonly draftCopiedLabel: string
      readonly pendingTitle: string
      readonly pendingDescription: string
      readonly successTitle: string
      readonly successBody: string
      readonly errorTitle: string
      readonly errorBody: string
      readonly validation: {
        readonly nameRequired: string
        readonly nameMin: string
        readonly emailRequired: string
        readonly emailInvalid: string
        readonly messageRequired: string
        readonly messageMin: string
      }
    }
  }
  readonly footer: {
    readonly tagline: string
    readonly navigationTitle: string
    readonly channelsTitle: string
    readonly availabilityTitle: string
    readonly availabilityText: string
    readonly locationLine: string
    readonly copyright: string
    readonly builtWith: string
    readonly backToTop: string
  }
}
