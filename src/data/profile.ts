import type { Interest, ProfileData, SectionLink } from '../types'

export const profile: ProfileData = {
  name: 'David Cundar',
  givenName: 'David',
  surname: 'Cundar',
  fullName: 'Juan David Cundar Cundar',
  role: 'Desarrollador de Software | Estudiante de Ingeniería de Sistemas',
  introduction:
    'Estudiante de séptimo semestre de Ingeniería de Sistemas en la Universidad de Nariño, enfocado en el desarrollo de aplicaciones web, móviles y ciberseguridad. ' +
    'Construyo soluciones digitales funcionales, eficientes y seguras utilizando tecnologías modernas. Disponible para proyectos freelance y trabajo remoto.',
  bio: {
    paragraph1:
      'Soy David Cundar, estudiante de séptimo semestre de Ingeniería de Sistemas en la Universidad de Nariño, apasionado por la ingeniería de software y el diseño de soluciones tecnológicas enfocadas en resolver necesidades operativas reales.',
    paragraph2:
      'A lo largo de mi formación académica y proyectos prácticos he explorado el ecosistema web moderno, aplicaciones móviles, bases de datos relacionales y análisis de ciberseguridad, consolidando bases analíticas sólidas en programación estructurada, algoritmia y trabajo colaborativo.',
    paragraph3:
      'Me distingo por mi curiosidad técnica, rigor metodológico y compromiso con la mejora continua del código. Concibo cada desafío técnico como una oportunidad para profundizar en la arquitectura de software y adoptar estándares de calidad vigentes en la industria.',
    paragraph4:
      'Estoy disponible para proyectos freelance y trabajo remoto en Colombia y el mercado internacional, donde pueda integrarme a equipos dinámicos, aportar valor tangible desde el primer día y acelerar mi crecimiento profesional.',
  },
  location: 'Nariño, Colombia',
  timezone: 'UTC-5 (America/Bogota)',
  degree: 'Ingeniería de Sistemas',
  university: 'Universidad de Nariño',
  semester: 'Séptimo semestre',
  opportunities: 'Freelance · Remoto · Junior',
  targetModalities: [
    'Trabajo remoto',
    'Proyectos Freelance',
    'Cargos Junior',
    'Cargos Trainee',
    'Prácticas profesionales',
    'Colaboraciones internacionales',
  ],
  languages: [
    { name: 'Español', nameEn: 'Spanish', level: 'Nativo', levelEn: 'Native' },
    { name: 'Inglés', nameEn: 'English', level: 'Básico (A1-A2)', levelEn: 'Basic (A1-A2)' },
  ],
  // Activar únicamente con materiales y destinos confirmados por David.
  photo: null,
  cv: '/documents/David-Cundar-CV-ES.pdf',
  cvEn: '/documents/David-Cundar-CV-EN.pdf',
  github: 'https://github.com/juancundar0-bit',
  secondaryGithub: 'https://github.com/ccdavid2004',
  linkedin: null,
  email: 'davidcundar294@gmail.com',
  whatsapp: '+573187829660',
}

/** Navegación principal. Un `destination: null` indica sección pendiente. */
export const navigation: SectionLink[] = [
  { label: 'Inicio', destination: '#inicio', sprint: 1 },
  { label: 'Sobre mí', destination: '#about', sprint: 2 },
  { label: 'Habilidades', destination: '#skills', sprint: 2 },
  { label: 'Proyectos', destination: '#projects', sprint: 3 },
  { label: 'Experiencia', destination: '#experience', sprint: 4 },
  { label: 'Ciberseguridad', destination: '#cybersecurity', sprint: 4 },
  { label: 'Contacto', destination: '#contact', sprint: 6 },
]

export const interests: readonly Interest[] = [
  { label: 'Desarrollo Web', code: 'WEB', color: '#ab9bff' },
  { label: 'Aplicaciones Móviles', code: 'MÓVIL', color: '#7ccaff' },
  { label: 'Bases de Datos', code: 'BD', color: '#6ee7b7' },
  { label: 'Ciberseguridad', code: 'SEGURIDAD', color: '#9cbdff' },
]
