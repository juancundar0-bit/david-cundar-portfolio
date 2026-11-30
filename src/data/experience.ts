import type {
  ExperienceCategory,
  ExperienceItem,
  TargetRole,
  TransferableWorkExperience,
} from '../types'

export const experienceItems: readonly ExperienceItem[] = [
  {
    id: 'exp-udeN',
    category: 'education',
    categoryLabel: 'Formación universitaria',
    title: 'Ingeniería de Sistemas — Séptimo Semestre',
    context: 'Universidad de Nariño · Nariño, Colombia',
    summary:
      'Formación académica integral en fundamentos de ciencias de la computación, algoritmia, ingeniería de software, bases de datos relacionales, redes, sistemas operativos y seguridad informática.',
    highlights: [
      'Aplicación de estructuras de datos, programación orientada a objetos y modelado relacional en proyectos académicos.',
      'Consolidación de bases teóricas para comprender el ciclo completo de vida del software.',
    ],
    technologies: ['Algoritmos', 'Ingeniería de Software', 'Bases de Datos', 'Redes'],
    iconName: 'GraduationCap',
  },
  {
    id: 'exp-mobile-icfes',
    category: 'development',
    categoryLabel: 'Desarrollo de aplicaciones móviles',
    title: 'Desarrollo móvil multiplataforma — ICFES Prep',
    context: 'Proyecto práctico · Repositorio público verificado',
    summary:
      'Construcción de una aplicación móvil educativa enfocada en la preparación de pruebas Saber 11, integrando flujos de autenticación, simulacros y persistencia local.',
    highlights: [
      'Implementación de pantallas de registro, inicio de sesión y recuperación de contraseña con Supabase.',
      'Desarrollo de motores de simulacro completo y práctica por materia con caché local en AsyncStorage.',
      'Navegación móvil por pestañas y stack, seguimiento de progreso, rachas y escala de resultados 0–500.',
    ],
    technologies: ['React Native', 'Expo', 'JavaScript', 'Supabase', 'AsyncStorage'],
    repositoryUrl: 'https://github.com/ccdavid2004/icfes-',
    projectId: 'icfes-prep',
    iconName: 'Smartphone',
  },
  {
    id: 'exp-web-estetica',
    category: 'development',
    categoryLabel: 'Soluciones de gestión y automatización',
    title: 'Plataforma administrativa web — Centro de Estética',
    context: 'Proyecto práctico · Evidencia de interés en soluciones empresariales',
    summary:
      'Diseño y desarrollo frontend de una aplicación web modular orientada a la administración operativa de citas, clientes, caja, facturación y trabajadores en pequeños negocios.',
    highlights: [
      'Arquitectura organizada por dominios funcionales (agendamiento, clientes, caja, facturación, trabajadores y dashboard).',
      'Integración de calendario interactivo (FullCalendar), métricas visuales (Recharts) y exportación documental (jsPDF, XLSX).',
      'Enfocado en automatizar procesos administrativos cotidianos con código modular y mantenible.',
    ],
    technologies: ['React 19', 'Vite', 'Tailwind CSS', 'Supabase', 'FullCalendar', 'Recharts', 'jsPDF', 'XLSX'],
    repositoryUrl: 'https://github.com/juancundar0-bit/aplicacion-web-estetica',
    projectId: 'aplicacion-web-estetica',
    iconName: 'Building2',
  },
  {
    id: 'exp-collab',
    category: 'collaborative',
    categoryLabel: 'Trabajo colaborativo',
    title: 'Desarrollo en equipo — MediCare y Gamimind',
    context: 'Proyectos académicos colaborativos · Control de versiones',
    summary:
      'Participación en proyectos grupales aplicando flujos de trabajo con Git, organización por ramas e integración modular de funcionalidades junto a otros estudiantes.',
    highlights: [
      'En MediCare: co-desarrollo junto a Edisson Moran mediante rama de entrega dedicada (`emorandcundar`) para administración de usuarios y accesos.',
      'En Gamimind: contribución focalizada en componentes de gráficas y visualización de información dentro de una base de código compartida por el equipo.',
      'Coordinación de entregas evitando conflictos y respetando la separación de módulos entre integrantes.',
    ],
    technologies: ['Git', 'GitHub', 'Trabajo por ramas', 'Visualización de datos', 'Desarrollo modular'],
    iconName: 'Users',
  },
  {
    id: 'exp-labs',
    category: 'labs',
    categoryLabel: 'Laboratorios técnicos',
    title: 'Prácticas de evaluación de seguridad web',
    context: 'Entornos académicos de laboratorio controlado',
    summary:
      'Ejecución de ejercicios formativos de análisis de seguridad sobre aplicaciones web en entornos controlados, documentando observaciones defensivas y medidas de mitigación.',
    highlights: [
      'Inspección de solicitudes y respuestas HTTP/S mediante proxy interceptor (Burp Suite).',
      'Revisión de cabeceras de seguridad y escaneo inicial de configuraciones con Nikto.',
    ],
    technologies: ['Burp Suite', 'Nikto', 'Cabeceras HTTP', 'Linux', 'Bash'],
    projectId: 'security-audit',
    iconName: 'ShieldCheck',
  },
  {
    id: 'exp-learning',
    category: 'learning',
    categoryLabel: 'Aprendizaje independiente',
    title: 'Ingeniería frontend moderna, TypeScript y calidad',
    context: 'Formación autodidacta continua',
    summary:
      'Profundización constante en arquitectura de componentes, tipado estricto en TypeScript, accesibilidad web (WCAG), diseño de interfaces y buenas prácticas de control de versiones.',
    highlights: [
      'Construcción de este portafolio aplicando TypeScript estricto, pruebas automatizadas con Playwright y auditoría Axe-core.',
      'Adopción progresiva de estándares de código limpio, diseño responsivo y documentación técnica.',
    ],
    technologies: ['TypeScript', 'React', 'Accesibilidad WCAG', 'ESLint', 'Git'],
    iconName: 'BookOpen',
  },
]

export const experienceCategories: readonly ExperienceCategory[] = [
  { id: 'all', label: 'Toda la trayectoria', count: experienceItems.length },
  {
    id: 'education',
    label: 'Formación',
    count: experienceItems.filter((i) => i.category === 'education').length,
  },
  {
    id: 'development',
    label: 'Desarrollo',
    count: experienceItems.filter((i) => i.category === 'development').length,
  },
  {
    id: 'collaborative',
    label: 'Colaborativo',
    count: experienceItems.filter((i) => i.category === 'collaborative').length,
  },
  {
    id: 'labs',
    label: 'Laboratorios',
    count: experienceItems.filter((i) => i.category === 'labs').length,
  },
  {
    id: 'learning',
    label: 'Aprendizaje',
    count: experienceItems.filter((i) => i.category === 'learning').length,
  },
]

export const transferableWorkExperience: TransferableWorkExperience = {
  role: 'Barbero',
  workplace: 'Estilo Alfa',
  disclaimer: 'Experiencia laboral no tecnológica · Habilidades transferibles',
  summary:
    'Desempeño laboral paralelo a mis estudios universitarios, enfocado en el servicio directo al cliente, el cumplimiento de horarios y la precisión en el trabajo diario.',
  transferableSkills: [
    'Atención al cliente',
    'Comunicación interpersonal',
    'Responsabilidad',
    'Gestión del tiempo',
    'Adaptación a diferentes necesidades',
    'Resolución de problemas',
    'Autonomía',
    'Atención al detalle',
  ],
  techConnection:
    'El trato cotidiano con personas y la observación directa de la operación diaria en un negocio de servicios fortalecen mi interés por diseñar software claro, útil y adaptado a las necesidades reales de pequeños negocios.',
}

export const targetRoles: readonly TargetRole[] = [
  { title: 'Desarrollador de Software Junior', focus: 'Construcción de aplicaciones limpias y mantenibles' },
  { title: 'Desarrollador Frontend Junior', focus: 'React, TypeScript, CSS moderno y accesibilidad' },
  { title: 'Desarrollador de Aplicaciones Móviles', focus: 'React Native y Expo multiplataforma' },
  { title: 'Desarrollador Full Stack Trainee', focus: 'Integración frontend, APIs y bases de datos' },
  { title: 'Analista de Ciberseguridad Trainee', focus: 'Seguridad web defensiva y análisis en laboratorio' },
  { title: 'Tester QA Junior', focus: 'Verificación funcional, accesibilidad y flujos E2E' },
  { title: 'Colaborador Freelance', focus: 'Soluciones web para necesidades operativas reales' },
]
