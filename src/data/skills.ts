import type { Skill, SkillCategory } from '../types'

export const skillCategories: readonly SkillCategory[] = [
  { id: 'all', label: 'Todas', count: 25 },
  { id: 'languages', label: 'Lenguajes', count: 5 },
  { id: 'frontend', label: 'Frontend', count: 5 },
  { id: 'mobile', label: 'Móvil', count: 2 },
  { id: 'backend', label: 'Backend & BD', count: 3 },
  { id: 'tools', label: 'Herramientas', count: 5 },
  { id: 'security', label: 'Ciberseguridad', count: 5 },
]

export const skillsData: readonly Skill[] = [
  // --- Lenguajes de programación ---
  {
    id: 'javascript',
    name: 'JavaScript (ES6+)',
    category: 'languages',
    shortDescription: 'Lenguaje base de la web moderna y desarrollo full stack.',
    purpose:
      'Manipulación dinámica del DOM, programación asíncrona mediante Promises/Async-Await y lógica reactiva en aplicaciones cliente.',
    application:
      'Desarrollo de módulos e interacciones en el navegador, integración de APIs y algoritmos de procesamiento de datos en cliente.',
    context: 'Competencia central en proyectos web académicos y personales.',
    iconName: 'FileCode',
    tag: 'ES2022+',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'languages',
    shortDescription: 'Tipado estricto y seguridad en tiempo de compilación.',
    purpose:
      'Detección temprana de errores de tipo, contratos de interfaz claros e inferencia estricta para proyectos escalables.',
    application:
      'Configurado en modo estricto en este portafolio y en aplicaciones React, asegurando mantenibilidad y autocompletado fiable.',
    context: 'Estándar de desarrollo adoptado para código robusto y mantenible.',
    iconName: 'Code',
    tag: 'Strict Mode',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'languages',
    shortDescription: 'Scripting, algoritmia y automatización de procesos.',
    purpose:
      'Procesamiento estructurado de datos, pruebas de concepto rápidas y scripts para ciberseguridad y automatización de tareas.',
    application:
      'Implementación de algoritmos académicos, análisis de datos y creación de herramientas personalizadas de red y seguridad.',
    context: 'Utilizado en asignaturas de programación y laboratorios de pruebas.',
    iconName: 'Terminal',
    tag: 'Automatización',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'languages',
    shortDescription: 'Consultas relacionales, modelado y manipulación de datos.',
    purpose:
      'Definición (DDL) y manipulación (DML) de esquemas de datos relacionales, uniones complejas (JOIN), subconsultas y transacciones.',
    application:
      'Consultas estructuradas en PostgreSQL y gestión de integridad referencial en sistemas de información.',
    context: 'Formación profunda en teoría de bases de datos relacionales y álgebra relacional.',
    iconName: 'Database',
    tag: 'Relacional',
  },
  {
    id: 'bash',
    name: 'Bash Scripting',
    category: 'languages',
    shortDescription: 'Automatización en terminal y administración de entornos Linux.',
    purpose:
      'Creación de scripts para automatizar tareas repetitivas, administración de procesos y manipulación de archivos en entornos POSIX.',
    application:
      'Automatización de tareas de compilación, backups de bases de datos y ejecución de suites de utilidades en Linux.',
    context: 'Práctica continua en entornos Linux para desarrollo y auditorías de seguridad.',
    iconName: 'SquareTerminal',
    tag: 'Shell POSIX',
  },

  // --- Desarrollo Frontend ---
  {
    id: 'html5',
    name: 'HTML5 Semántico',
    category: 'frontend',
    shortDescription: 'Estructura web accesible, semántica y estándares W3C.',
    purpose:
      'Proveer significado estructural claro al contenido web, optimizando la accesibilidad (a11y) y la compatibilidad con motores de búsqueda.',
    application:
      'Uso riguroso de etiquetas semánticas (`<main>`, `<article>`, `<section>`, `<nav>`) y atributos ARIA en todos los componentes.',
    context: 'Buenas prácticas aplicadas de forma estricta en cada interfaz creada.',
    iconName: 'Layout',
    tag: 'Accesibilidad',
  },
  {
    id: 'css3',
    name: 'CSS3 / CSS Moderno',
    category: 'frontend',
    shortDescription: 'Diseño visual avanzado, Flexbox, Grid y custom properties.',
    purpose:
      'Creación de layouts adaptables, animaciones declarativas, microinteracciones fluidas y sistemas de variables CSS reutilizables.',
    application:
      'Implementación del sistema de diseño oscuro (Deep Space), gradientes sutiles y maquetación responsive en múltiples breakpoints.',
    context: 'Dominio de maquetación avanzada sin depender de plantillas prediseñadas.',
    iconName: 'Palette',
    tag: 'Diseño UI',
  },
  {
    id: 'react',
    name: 'React 19',
    category: 'frontend',
    shortDescription: 'Librería de interfaces declarativas basadas en componentes.',
    purpose:
      'Construcción de interfaces de usuario reactivas mediante composición funcional, custom hooks y gestión predecible del estado.',
    application:
      'Arquitectura de componentes del portafolio actual con renderizado optimizado y separación de responsabilidades.',
    context: 'Tecnología principal de especialización en desarrollo frontend.',
    iconName: 'Atom',
    tag: 'Core UI',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS v4',
    category: 'frontend',
    shortDescription: 'Framework de estilos utility-first de última generación.',
    purpose:
      'Desarrollo ágil de interfaces manteniendo consistencia visual a través de tokens de diseño configurados con directivas `@theme`.',
    application:
      'Composición de clases atómicas combinadas con CSS personalizado para componentes interactivos de alta complejidad visual.',
    context: 'Utilizado para estructurar el sistema de diseño de este proyecto.',
    iconName: 'Wand2',
    tag: 'Tokens',
  },
  {
    id: 'vite',
    name: 'Vite 8',
    category: 'frontend',
    shortDescription: 'Bundler y entorno de desarrollo frontend ultrarrápido.',
    purpose:
      'Compilación instantánea en desarrollo mediante ESM nativo y empaquetado optimizado con Rolldown para producción.',
    application:
      'Configuración del entorno de construcción con plugins de React, compresión de assets e integración de fuentes tipográficas.',
    context: 'Herramienta de compilación estándar en el flujo de trabajo moderno.',
    iconName: 'Zap',
    tag: 'Tooling',
  },

  // --- Aplicaciones Móviles ---
  {
    id: 'react-native',
    name: 'React Native',
    category: 'mobile',
    shortDescription: 'Desarrollo de aplicaciones móviles multiplataforma nativas.',
    purpose:
      'Creación de experiencias móviles para Android e iOS aprovechando conocimientos en React y la capa nativa de cada plataforma.',
    application:
      'Prototipado y desarrollo de interfaces móviles con navegación fluida, componentes adaptados a pantallas táctiles y consumo de APIs.',
    context: 'Área de interés activo y proyectos prácticos en desarrollo móvil.',
    iconName: 'Smartphone',
    tag: 'Multiplataforma',
  },
  {
    id: 'expo',
    name: 'Expo',
    category: 'mobile',
    shortDescription: 'Framework y ecosistema ágil para desarrollo en React Native.',
    purpose:
      'Aceleración del ciclo de vida móvil mediante gestión simplificada de dependencias nativas, Expo Go para pruebas y EAS Build.',
    application:
      'Configuración rápida de entornos móviles, acceso a sensores y emulación de vistas para dispositivos Android e iOS.',
    context: 'Herramienta de elección para prototipado rápido y validación móvil.',
    iconName: 'Layers',
    tag: 'Ecosistema',
  },

  // --- Backend y Bases de Datos ---
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'backend',
    shortDescription: 'Sistema gestor de bases de datos relacional de código abierto.',
    purpose:
      'Almacenamiento persistente, consistencia ACID, restricciones de clave foránea, triggers e indexación para consultas complejas.',
    application:
      'Diseño y ejecución de modelos de datos normalizados para proyectos académicos y aplicaciones web que requieren alta confiabilidad.',
    context: 'Formación profunda en modelado relacional y administración básica con pgAdmin.',
    iconName: 'Database',
    tag: 'ACID / SQL',
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'backend',
    shortDescription: 'Backend-as-a-Service impulsado por PostgreSQL y Row Level Security.',
    purpose:
      'Aprovisionamiento rápido de bases de datos Postgres, autenticación de usuarios, endpoints REST automáticos y suscripciones en tiempo real.',
    application:
      'Integración con aplicaciones React y móviles para gestión segura de sesiones, políticas de acceso RLS y consultas estructuradas.',
    context: 'Plataforma preferida para arquitecturas modernas tipo serverless.',
    iconName: 'Server',
    tag: 'BaaS / RLS',
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'backend',
    shortDescription: 'Plataforma en la nube de Google para autenticación y almacenamiento.',
    purpose:
      'Implementación de Firebase Authentication para flujos seguros de inicio de sesión y Firestore para estructuras de datos NoSQL basadas en documentos.',
    application:
      'Prototipado de servicios en tiempo real y autenticación federada en aplicaciones móviles y web.',
    context: 'Utilizado en proyectos ágiles y laboratorios de integración en la nube.',
    iconName: 'Flame',
    tag: 'NoSQL / Auth',
  },

  // --- Herramientas de Desarrollo ---
  {
    id: 'git',
    name: 'Git',
    category: 'tools',
    shortDescription: 'Control de versiones distribuido para desarrollo colaborativo.',
    purpose:
      'Control de historial, bifurcaciones estratégicas (branching), resolución de conflictos y adopción de Conventional Commits.',
    application:
      'Control granular de cada versión y sprint de desarrollo en proyectos individuales y en equipo.',
    context: 'Herramienta fundamental de ingeniería aplicada a diario.',
    iconName: 'GitBranch',
    tag: 'VCS',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'tools',
    shortDescription: 'Alojamiento de código, colaboración y flujos de integración.',
    purpose:
      'Gestión de repositorios remotos, revisión de código mediante Pull Requests, Issues y documentación técnica de proyectos.',
    application:
      'Publicación de código abierto, seguimiento de hitos de desarrollo y hosting de documentación.',
    context: 'Ecosistema de colaboración y portafolio técnico personal.',
    iconName: 'GitFork',
    tag: 'Colaboración',
  },
  {
    id: 'vscode',
    name: 'Visual Studio Code',
    category: 'tools',
    shortDescription: 'Editor de código principal optimizado para TypeScript y React.',
    purpose:
      'Entorno de desarrollo altamente configurable con extensiones de linter, depurador integrado y soporte profundo de TypeScript.',
    application:
      'Edición, refactorización y depuración de código en todos los proyectos de software del portafolio.',
    context: 'Entorno de desarrollo primario y configurado con estándares de código limpio.',
    iconName: 'Code2',
    tag: 'Editor',
  },
  {
    id: 'pgadmin',
    name: 'pgAdmin',
    category: 'tools',
    shortDescription: 'Herramienta gráfica de administración para PostgreSQL.',
    purpose:
      'Inspección visual de esquemas relacionales, ejecución de consultas SQL complejas, análisis de planes de ejecución y monitoreo de bases de datos.',
    application:
      'Creación visual y pruebas de scripts DDL/DML, verificación de claves foráneas y análisis de rendimiento de índices.',
    context: 'Utilizado durante el aprendizaje práctico y administración de bases de datos.',
    iconName: 'HardDrive',
    tag: 'Admin BD',
  },
  {
    id: 'linux',
    name: 'Linux / GNU Linux',
    category: 'tools',
    shortDescription: 'Sistema operativo base para desarrollo, servidores y auditorías.',
    purpose:
      'Operación cotidiana en terminal, gestión de permisos (chmod/chown), configuración de servicios y entorno nativo para herramientas de seguridad.',
    application:
      'Ejecución de entornos de desarrollo, scripting en bash y laboratorios de seguridad defensiva y ofensiva.',
    context: 'Conocimiento práctico de distribuciones como Ubuntu y distribuciones especializadas en seguridad.',
    iconName: 'Cpu',
    tag: 'OS / SysAdmin',
  },

  // --- Ciberseguridad ---
  {
    id: 'ethical-hacking',
    name: 'Fundamentos de Hacking Ético',
    category: 'security',
    shortDescription: 'Metodologías y principios de seguridad ofensiva autorizada.',
    purpose:
      'Comprensión del ciclo de vida de una prueba de intrusión: reconocimiento, escaneo, enumeración de vulnerabilidades y reporte responsable.',
    application:
      'Identificación proactiva de fallas de seguridad en el diseño de software para implementar contramedidas efectivas (Security by Design).',
    context: 'Área de especialización vocacional y aprendizaje continuo.',
    iconName: 'Shield',
    tag: 'Seguridad Ofensiva',
  },
  {
    id: 'pentesting',
    name: 'Pentesting en Entornos Autorizados',
    category: 'security',
    shortDescription: 'Evaluación práctica de seguridad en laboratorios controlados.',
    purpose:
      'Simulación de vectores de ataque en máquinas virtuales y entornos de prueba autorizados para evaluar la resiliencia de sistemas.',
    application:
      'Despliegue de laboratorios locales para comprender vulnerabilidades comunes y documentar procedimientos de mitigación.',
    context: 'Práctica estrictamente ética en entornos dedicados a la investigación.',
    iconName: 'ShieldCheck',
    tag: 'Laboratorios',
  },
  {
    id: 'burp-suite',
    name: 'Burp Suite (Community)',
    category: 'security',
    shortDescription: 'Proxy de intercepción para pruebas de seguridad en aplicaciones web.',
    purpose:
      'Análisis de tráfico HTTP/HTTPS en tránsito, inspección de cabeceras, manipulación controlada de peticiones y detección de fallas web.',
    application:
      'Auditoría de endpoints de APIs y validación de mecanismos de sanitización de entradas en aplicaciones web académicas.',
    context: 'Herramienta fundamental para el análisis de seguridad en la capa de aplicación web.',
    iconName: 'SearchCode',
    tag: 'Proxy Web',
  },
  {
    id: 'nikto',
    name: 'Nikto Web Scanner',
    category: 'security',
    shortDescription: 'Escáner de servidores web para detección de configuraciones erróneas.',
    purpose:
      'Identificación de archivos potencialmente peligrosos, versiones desactualizadas de servidores y malas configuraciones de seguridad.',
    application:
      'Escaneos diagnósticos en servidores de prueba para verificar cabeceras de seguridad (CSP, HSTS, X-Frame-Options).',
    context: 'Uso en entornos de laboratorio para verificación de endurecimiento (hardening).',
    iconName: 'Radio',
    tag: 'Escáner Web',
  },
  {
    id: 'web-vulns',
    name: 'Análisis Básico de Vulnerabilidades Web',
    category: 'security',
    shortDescription: 'Detección y prevención de fallas basadas en OWASP Top 10.',
    purpose:
      'Estudio de vulnerabilidades comunes como SQL Injection, Cross-Site Scripting (XSS), Cross-Site Request Forgery (CSRF) y Broken Authentication.',
    application:
      'Validación de sanitización de inputs, uso de consultas parametrizadas y adopción de tokens seguros en el desarrollo de software.',
    context: 'Enfoque preventivo para construir aplicaciones resistentes a ataques.',
    iconName: 'FileWarning',
    tag: 'OWASP Top 10',
  },
]
