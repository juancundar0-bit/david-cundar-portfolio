import type { Interest, ProfileData, SectionLink } from '../types'

export const profile: ProfileData = {
  name: 'David Cundar',
  givenName: 'David',
  surname: 'Cundar',
  fullName: 'Juan David Cundar Cundar',
  role: 'Desarrollador de Software | Estudiante de Ingeniería de Sistemas',
  introduction:
    'Soy estudiante de séptimo semestre de Ingeniería de Sistemas en la Universidad de Nariño. ' +
    'Me enfoco en el desarrollo de aplicaciones web y móviles, bases de datos y ciberseguridad. ' +
    'Disfruto crear soluciones tecnológicas que respondan a necesidades reales. Actualmente estoy disponible para proyectos freelance y colaboraciones remotas.',
  bio: {
    paragraph1:
      'Soy David Cundar, desarrollador de software y estudiante de Ingeniería de Sistemas en la Universidad de Nariño, Colombia. Durante mi formación he trabajado en diferentes proyectos tecnológicos, desde aplicaciones móviles educativas hasta sistemas administrativos empresariales.',
    paragraph2:
      'Me gusta comprender las necesidades de cada proyecto antes de comenzar a programar, buscando soluciones que sean funcionales, intuitivas y fáciles de mantener.',
    paragraph3:
      'Trabajo con tecnologías como React, React Native, Expo, JavaScript, TypeScript, PostgreSQL y Supabase. También tengo interés en la ciberseguridad y el aprendizaje continuo.',
    paragraph4:
      'Actualmente estoy disponible para proyectos freelance y colaboraciones remotas con clientes y equipos internacionales en España, Colombia y Latinoamérica.',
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
  photo: {
    src: '/images/david-cundar-profile.webp',
    alt: 'Fotografía profesional de Juan David Cundar Cundar (David Cundar)',
    width: 900,
    height: 900,
  },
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
  { label: 'Proyectos', destination: '#projects', sprint: 3 },
  { label: 'Habilidades', destination: '#skills', sprint: 2 },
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
