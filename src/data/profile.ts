import type { Interest, ProfileData, SectionLink } from '../types'

export const profile: ProfileData = {
  name: 'David Cundar',
  givenName: 'David',
  surname: 'Cundar',
  fullName: 'Juan David Cundar Cundar',
  role: 'Desarrollador de Software en Formación',
  introduction:
    'Estudio Ingeniería de Sistemas en la Universidad de Nariño. ' +
    'Me apasiona construir soluciones digitales funcionales, eficientes y seguras ' +
    'aplicando buenas prácticas de ingeniería de software y tecnologías modernas.',
  location: 'Nariño, Colombia',
  degree: 'Ingeniería de Sistemas',
  university: 'Universidad de Nariño',
  semester: 'Sexto semestre',
  opportunities: 'Junior · Trainee · Freelance',
  // Activar únicamente con materiales y destinos confirmados por David.
  photo: null,
  cv: null,
  github: null,
  linkedin: null,
  email: null,
}

/** Navegación principal. Un `destination: null` indica sección pendiente. */
export const navigation: SectionLink[] = [
  { label: 'Inicio', destination: '#inicio', sprint: 1 },
  { label: 'Sobre mí', destination: null, sprint: 2 },
  { label: 'Habilidades', destination: null, sprint: 2 },
  { label: 'Proyectos', destination: null, sprint: 3 },
  { label: 'Experiencia', destination: null, sprint: 4 },
  { label: 'Contacto', destination: null, sprint: 6 },
]

export const interests: readonly Interest[] = [
  { label: 'Desarrollo Web', code: 'WEB', color: '#ab9bff' },
  { label: 'Aplicaciones Móviles', code: 'MÓVIL', color: '#7ccaff' },
  { label: 'Ciberseguridad', code: 'SEGURIDAD', color: '#9cbdff' },
]
