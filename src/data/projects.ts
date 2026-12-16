import type { Project, ProjectCategory } from '../types'

export const projectsData: readonly Project[] = [
  {
    id: 'icfes-prep',
    number: '01',
    title: 'ICFES Prep',
    subtitle: 'Plataforma multiplataforma (Web, Android e iOS) de preparación para pruebas Saber 11',
    classification: 'Aplicaciones web y móviles · Educación',
    categories: ['mobile', 'web', 'database', 'security'],
    featured: true,
    status: 'completed',
    statusLabel: 'Demo web en vivo · Repo verificado',
    summary:
      'Plataforma multiplataforma (Web, Android e iOS) desarrollada con React Native, Expo SDK 54, React Native Web y Supabase para la preparación académica de las pruebas Saber 11, con calificación ejecutada en servidor mediante funciones RPC de PostgreSQL, migraciones SQL versionadas (001–005) y despliegue web en Cloudflare Pages.',
    technologies: [
      { name: 'React Native & Expo 54', role: 'Base multiplataforma Web, Android e iOS', skillId: 'react-native' },
      { name: 'React Native Web', role: 'Despliegue web en Cloudflare Pages', skillId: 'react' },
      { name: 'JavaScript', role: 'Lógica de aplicación y motores de evaluación (ES6+)', skillId: 'javascript' },
      { name: 'Supabase', role: 'Autenticación, Storage y PostgreSQL', skillId: 'supabase' },
      { name: 'PostgreSQL RPC', role: 'Calificación en servidor (SECURITY DEFINER, FOR UPDATE)', skillId: 'postgresql' },
      { name: 'Playwright & Python', role: '18 pruebas de seguridad y E2E en Chrome/Edge' },
    ],
    repository: {
      url: 'https://github.com/ccdavid2004/icfes-',
      label: 'ccdavid2004/icfes-',
      branch: 'main',
      account: 'academic',
      note: 'Versión principal consolidada con migraciones 001–005, corrección de fuentes web y pruebas automatizadas. Video demo: /media/icfes/icfes-demo-horizontal-1080p.mp4.',
    },
    demo: {
      url: 'https://icfes-6id.pages.dev/',
      label: 'Demo web en vivo (Cloudflare Pages)',
    },
    contribution: {
      scope: 'individual',
      personalRole: 'Desarrollo full-stack multiplataforma, migraciones SQL e integración RPC segura',
      items: [
        'Implementación de flujos de autenticación (registro, inicio de sesión, recuperación y restablecimiento de contraseña) y persistencia de sesión en Web y móvil.',
        'Construcción de los motores de simulacro (Fácil 30, Medio 60 e ICFES 11 de 254 preguntas) y práctica por las 5 materias.',
        'Migración de la calificación al servidor mediante funciones RPC de PostgreSQL (iniciar_intento_evaluacion, verificar_respuesta_practica y finalizar_intento_evaluacion) sin exponer respuestas correctas al cliente.',
        'Habilitación de versión web con Cloudflare Pages, ajuste de fuentes vector-icons y 18 pruebas de seguridad más E2E en Chrome y Edge.',
      ],
    },
    evidence: {
      verifiedSource: true,
      sourceSummary:
        'Código fuente, migraciones SQL (001–005), pruebas automatizadas y capturas reales verificados en ccdavid2004/icfes-.',
      screenshots: [
        {
          src: '/media/icfes/portada-icfes-1600x900.png',
          alt: 'Portada de ICFES Prep',
          caption: 'Presentación general de la plataforma ICFES Prep',
        },
        {
          src: '/media/icfes/arquitectura-icfes.png',
          alt: 'Diagrama de arquitectura de ICFES Prep',
          caption: 'Arquitectura cliente multiplataforma y calificación server-side en PostgreSQL',
        },
        {
          src: '/media/icfes/04-pantalla-principal.png',
          alt: 'Dashboard principal de ICFES Prep',
          caption: 'Dashboard del estudiante con puntaje meta y áreas de estudio',
        },
        {
          src: '/media/icfes/07-pregunta-simulacro.png',
          alt: 'Motor de evaluación de ICFES Prep',
          caption: 'Vista de evaluación cronometrada con opciones y navegación',
        },
      ],
      conceptualNote:
        'Capturas reales del entorno de demostración y diagrama de arquitectura verificados en ccdavid2004/icfes-.',
    },
    caseStudy: {
      problem:
        'Estudiantes que se preparan para las pruebas Saber 11 (ICFES) requieren una herramienta accesible en web y móvil para practicar simulacros cronometrados, repasar por área y consultar resultados sin depender de calificación manipulable en el cliente.',
      objective:
        'Construir una plataforma multiplataforma funcional con autenticación segura, motores de evaluación por materia y simulacro completo, calificación en servidor con PostgreSQL y seguimiento visual de avance.',
      solution:
        'Se consolidó una aplicación en React Native, Expo SDK 54 y React Native Web desplegada en Cloudflare Pages, respaldada por Supabase Auth y funciones RPC SECURITY DEFINER en PostgreSQL para asignar intentos y calificar en servidor.',
      architecture: {
        verifiedFromCode: true,
        summary:
          'Arquitectura modular verificada en `src/` y `supabase/migrations/` (001–005) con calificación server-side y pruebas automatizadas.',
        layers: [
          {
            layer: 'Navegación, Tema y Auth',
            detail: 'Rutas Stack/Bottom-Tabs, persistencia de sesión y enlace profundo de recuperación',
            modules: ['App.js', 'NavegacionPrincipal.js', 'ThemeContext.js'],
          },
          {
            layer: 'Motores de Evaluación',
            detail: 'Simulacros (30, 60 y 254 ítems), prácticas por 5 materias, zoom web/nativo y resultados',
            modules: [
              'MotorSimulacro.js / MotorMateria.js',
              'ImagenZoom.js / BotonesOpciones.js',
              'PantallaResultados.js / PantallaProgreso.js',
            ],
          },
          {
            layer: 'RPCs PostgreSQL y Seguridad',
            detail: 'Asignación y calificación en servidor con bloqueo FOR UPDATE, migraciones 001–005 y suites QA',
            modules: ['cachePreguntas.js', 'supabase/migrations/001..005', 'tests/security-suite.py'],
          },
        ],
      },
      implementedFeatures: [
        'Demo web publicada en Cloudflare Pages (https://icfes-6id.pages.dev/) con soporte responsive.',
        'Calificación en servidor mediante RPCs (iniciar_intento_evaluacion, verificar_respuesta_practica, finalizar_intento_evaluacion).',
        'Simulacros cronometrados (Fácil 30, Medio 60 e ICFES 11 de 254 preguntas) y prácticas en las 5 materias.',
        'Suite de 18 pruebas de seguridad PostgreSQL/PostgREST y pruebas E2E automatizadas en Chrome y Edge.',
        'Video demostrativo disponible en /media/icfes/icfes-demo-horizontal-1080p.mp4.',
      ],
      pendingOrUnverified: [
        'La migración final 002 (revocación definitiva de lectura directa en preguntas e inserción directa en resultados) fue validada en entorno aislado y permanece pendiente de autorización/aplicación final en producción.',
        'La validación física en dispositivos Android/iOS nativos permanece pendiente tras priorizar la estabilización web.',
      ],
      technicalChallenges: [
        {
          challenge: 'Evitar la exposición de respuestas correctas y manipulación de puntajes desde el cliente.',
          resolution:
            'Implementación de arquitectura de intentos en PostgreSQL (migraciones 003–005) con RPCs SECURITY DEFINER, bloqueo FOR UPDATE y validación de usuario autenticado.',
        },
        {
          challenge: 'Compatibilidad de fuentes vectoriales, imágenes zoom y persistencia de sesión en React Native Web.',
          resolution:
            'Script de exportación web (`fix-web-fonts.mjs`), renderizado web seguro en `ImagenZoom.js` y corrección de condición de carrera en `onAuthStateChange` y `ThemeContext.js`.',
        },
      ],
      learnings: [
        'Diseño de evaluación segura en PostgreSQL con funciones RPC e integridad transaccional.',
        'Unificación de código React Native / Expo para despliegue web en Cloudflare Pages con pruebas Playwright.',
        'Gestión controlada de migraciones aditivas y respaldos cifrados antes de endurecer producción.',
      ],
    },
    accentColor: '#3b82f6',
  },
  {
    id: 'aplicacion-web-estetica',
    number: '02',
    title: 'Vanessa Spa Admin — Centro de Estética',
    subtitle: 'Sistema web de gestión operativa, agenda, caja, facturación y seguridad RLS',
    classification: 'Desarrollo web · Solución empresarial y seguridad',
    categories: ['web', 'database', 'security'],
    secondaryFeatured: true,
    status: 'completed',
    statusLabel: 'RLS en producción · Repo verificado',
    summary:
      'Aplicación web administrativa desarrollada con React 19, Vite, Tailwind CSS y Supabase, estructurada por módulos de dominio para gestionar agenda, clientes, servicios, caja, facturación y talento humano, con Row Level Security (10 tablas y 32 políticas) aplicado en producción.',
    technologies: [
      { name: 'React 19', role: 'Interfaz SPA modular con Router v7', skillId: 'react' },
      { name: 'Vite 8', role: 'Empaquetado y entorno de desarrollo rápido', skillId: 'vite' },
      { name: 'Tailwind CSS 4', role: 'Estilizado utilitario y diseño responsivo', skillId: 'tailwind' },
      { name: 'Supabase & RLS', role: '10 tablas protegidas y 32 políticas de seguridad', skillId: 'supabase' },
      { name: 'PostgreSQL RPC', role: 'Caja transaccional y resumen financiero protegido', skillId: 'postgresql' },
      { name: 'FullCalendar & Recharts', role: 'Agenda interactiva y gráficos analíticos' },
    ],
    repository: {
      url: 'https://github.com/juancundar0-bit/aplicacion-web-estetica',
      label: 'juancundar0-bit/aplicacion-web-estetica',
      branch: 'main',
      account: 'personal',
      note: 'Incluye migración 009_habilitar_rls_y_politicas.sql (10 tablas, 32 políticas) y video demo en /media/estetica/estetica-demo-1080p.mp4.',
    },
    demo: {
      url: null,
      label: 'Sin demo pública desplegada',
    },
    contribution: {
      scope: 'individual',
      personalRole: 'Desarrollo web frontend e integración modular con Supabase',
      items: [
        'Organización por módulos funcionales: autenticación, dashboard, agendamiento, clientes, caja, facturación, trabajadores y configuración.',
        'Integración de calendario interactivo con FullCalendar, buscador de clientes y métricas con Recharts.',
        'Implementación de utilidades para comprobantes y exportación (jsPDF, XLSX, html2canvas y react-to-print).',
        'Control de acceso en rutas mediante RutaProtegida, RutaPublica y ContextoAutenticacion.',
      ],
    },
    evidence: {
      verifiedSource: true,
      sourceSummary:
        'Código, migración SQL 009 (10 tablas, 32 políticas) y capturas reales verificados en juancundar0-bit/aplicacion-web-estetica.',
      screenshots: [
        {
          src: '/media/estetica/portada-estetica-1600x900.png',
          alt: 'Portada de Vanessa Spa Admin',
          caption: 'Presentación de la plataforma administrativa Vanessa Spa',
        },
        {
          src: '/media/estetica/02-dashboard-desktop.png',
          alt: 'Dashboard operativo de Vanessa Spa Admin',
          caption: 'Dashboard con indicadores diarios y citas próximas',
        },
        {
          src: '/media/estetica/03-agenda-desktop.png',
          alt: 'Agenda interactiva de citas',
          caption: 'Calendario de citas con múltiples servicios y trabajadores',
        },
        {
          src: '/media/estetica/08-facturacion-desktop.png',
          alt: 'Módulo de facturación y comprobantes',
          caption: 'Facturación y generación de comprobantes PDF/PNG',
        },
      ],
      conceptualNote:
        'Capturas reales tomadas en entorno aislado con datos ficticios de demostración.',
    },
    caseStudy: {
      problem:
        'La gestión manual de citas, caja diaria, clientes, personal y comprobantes en un centro de estética genera desorden operativo y riesgos de acceso indebido si la base de datos no aplica privilegios mínimos.',
      objective:
        'Desarrollar una aplicación web modular que centralice agendamiento, control de caja, facturación, historial de clientes y gestión de trabajadores bajo políticas estrictas de Row Level Security.',
      solution:
        'Se construyó una SPA con React 19, Vite 8 y Tailwind CSS 4 respaldada por Supabase, organizada en 8 módulos bajo src/modulos/ y endurecida en PostgreSQL mediante 009_habilitar_rls_y_politicas.sql (10 tablas protegidas, 32 políticas y RPCs administrativas).',
      architecture: {
        verifiedFromCode: true,
        summary:
          'Arquitectura modular por dominios verificada en `src/modulos/`, `src/supabase/` y `documentacion/sql/009_habilitar_rls_y_politicas.sql`.',
        layers: [
          {
            layer: 'Seguridad, RLS y Rutas',
            detail: '10 tablas con RLS habilitado, 32 políticas y validación administrativa en RPC/vista financiera',
            modules: ['009_habilitar_rls_y_politicas.sql', 'ContextoAutenticacion.jsx', 'RutaProtegida.jsx'],
          },
          {
            layer: 'Módulos Operativos',
            detail: 'Agenda, clientes, caja, facturación, trabajadores y dashboard',
            modules: ['modulos/agendamiento', 'modulos/caja', 'modulos/facturacion', 'modulos/trabajadores'],
          },
          {
            layer: 'Datos y Exportación',
            detail: 'Servicios Supabase y generación de PDF / Excel / PNG',
            modules: ['supabase/cliente.js', 'excelServicio.js', 'generadorRecibo.js'],
          },
        ],
      },
      implementedFeatures: [
        'Endurecimiento PostgreSQL en producción con RLS en 10 de 10 tablas, 32 políticas y bloqueo anónimo.',
        'Agendamiento con FullCalendar, programa de fidelización y gestión de servicios/trabajadores.',
        'Módulo de caja transaccional vía RPC y facturación con comprobantes PDF/PNG e impresión.',
        'Gestión de clientes con exportación Excel (`excelServicio.js`) y video demo en /media/estetica/estetica-demo-1080p.mp4.',
      ],
      technicalChallenges: [
        {
          challenge: 'Asegurar tablas públicas, funciones RPC y vistas financieras sin interrumpir la operación del panel administrativo.',
          resolution:
            'Respaldo cifrado previo, prueba en PostgreSQL aislado y aplicación transaccional de 009_habilitar_rls_y_politicas.sql con verificación de administrador único.',
        },
        {
          challenge: 'Integrar múltiples librerías de calendario, gráficas y exportación manteniendo orden en el código.',
          resolution:
            'Configuración de linting estricto con oxlint y organización modular por vistas y documentación técnica.',
        },
      ],
      learnings: [
        'Implementación y validación real de Row Level Security (10 tablas, 32 políticas) en Supabase/PostgreSQL.',
        'Integración práctica de React 19 con Vite 8, Tailwind CSS 4, FullCalendar y generación documental.',
      ],
    },
    accentColor: '#22d3ee',
  },
  {
    id: 'portfolio-david-cundar',
    number: '03',
    title: 'Portafolio Profesional Interactivo 3D',
    subtitle: 'Sitio web personal bilingüe con escena 3D y pruebas automatizadas',
    classification: 'Desarrollo web frontend',
    categories: ['web'],
    visible: true,
    status: 'completed',
    statusLabel: 'Proyecto actual · Listo para producción',
    summary:
      'Sitio web personal desarrollado para presentar proyectos, habilidades y trayectoria profesional mediante una experiencia interactiva, bilingüe (ES/EN) y accesible.',
    technologies: [
      { name: 'React 19', role: 'Interfaz modular basada en componentes', skillId: 'react' },
      { name: 'TypeScript', role: 'Tipado estricto en datos, componentes y hooks', skillId: 'typescript' },
      { name: 'Vite 8', role: 'Bundler con code splitting y carga diferida', skillId: 'vite' },
      { name: 'Tailwind CSS 4', role: 'Sistema de diseño Deep Space y tokens CSS', skillId: 'tailwind' },
      { name: 'Motion', role: 'Animaciones fluidas respetando prefers-reduced-motion' },
      { name: 'Three.js / R3F', role: 'Esfera digital 3D con fallback en Canvas 2D' },
      { name: 'Vitest', role: 'Pruebas unitarias y de componentes' },
      { name: 'Playwright', role: 'Pruebas E2E, responsive y auditoría Axe-core' },
    ],
    repository: {
      url: 'https://github.com/juancundar0-bit/david-cundar-portfolio',
      label: 'juancundar0-bit/david-cundar-portfolio',
      branch: 'main',
      account: 'personal',
      note: 'Desarrollado mediante un proceso incremental por sprints con asistencia de herramientas de IA y supervisión, revisión y decisiones de producto del propietario.',
    },
    demo: {
      url: null,
      label: 'Despliegue en Vercel pendiente de aprobación',
    },
    contribution: {
      scope: 'individual',
      personalRole: 'Dirección de producto, contenido, arquitectura y validación',
      items: [
        'Definición de identidad visual, contenido profesional real y selección de proyectos públicos.',
        'Construcción incremental por sprints (1 al 8) con asistencia de herramientas de IA bajo supervisión del propietario.',
        'Integración de internacionalización ES/EN, escena 3D interactiva con fallback Canvas 2D, filtros, estudios de caso y contacto multicanal.',
        'Validación mediante pruebas unitarias (Vitest), E2E (Playwright), accesibilidad (Axe-core) y rendimiento (Lighthouse).',
      ],
    },
    evidence: {
      verifiedSource: true,
      sourceSummary:
        'Código fuente del proyecto actual verificado en el repositorio local y validado con TypeScript estricto, ESLint, Vitest y Playwright.',
      screenshots: [],
      conceptualNote:
        'Proyecto activo en el workspace actual; capturas reales disponibles en docs/screenshots/sprint-8/.',
    },
    caseStudy: {
      problem:
        'Contar con una carta de presentación profesional clara y verificable para reclutadores y clientes freelance internacionales sin exagerar capacidades ni usar plantillas genéricas.',
      objective:
        'Crear un portafolio bilingüe (ES/EN), accesible, rápido y visualmente cuidado que centralice proyectos reales, habilidades, formación y canales de contacto directos.',
      solution:
        'Aplicación SPA en React 19 y TypeScript estricto con carga diferida de Three.js, fallback automático en Canvas 2D, diseño responsive y formulario de contacto sin backend que prepara correo, WhatsApp o copia al portapapeles.',
      architecture: {
        verifiedFromCode: true,
        summary:
          'Arquitectura modular por capas: datos tipados (`src/data`), traducciones (`src/i18n`), hooks (`src/hooks`), componentes reutilizables (`src/components`) y secciones (`src/sections`).',
        layers: [
          {
            layer: 'Interfaz y Animación',
            detail: 'React 19, Tailwind CSS 4 y Motion con soporte para prefers-reduced-motion',
            modules: ['App.tsx', 'Header.tsx', 'AboutBento.tsx', 'Reveal.tsx'],
          },
          {
            layer: 'Experiencia 3D y Visualización',
            detail: 'Esfera interactiva en Three.js / R3F con fallback Canvas 2D',
            modules: ['OrbitalHero.tsx', 'TechConstellation.tsx', 'LayeredDefenseVisual.tsx'],
          },
          {
            layer: 'Calidad y Verificación',
            detail: 'Suite automatizada de pruebas unitarias, E2E y accesibilidad',
            modules: ['src/test/*.test.tsx', 'e2e/portfolio.spec.ts'],
          },
        ],
      },
      implementedFeatures: [
        'Internacionalización completa ES/EN con persistencia y cambio en vivo.',
        'Escena 3D interactiva con fallback automático a Canvas 2D para dispositivos sin WebGL.',
        'Filtros dinámicos de proyectos, habilidades y experiencia con modales accesibles.',
        'Formulario de contacto sin servidores externos (correo, WhatsApp y portapapeles).',
        'SEO técnico (Open Graph, Twitter Cards, JSON-LD, sitemap y robots.txt) y cabeceras de seguridad.',
      ],
      technicalChallenges: [
        {
          challenge: 'Equilibrar una escena 3D interactiva con tiempos de carga rápidos en dispositivos móviles.',
          resolution:
            'Code splitting, carga diferida de Three.js bajo demanda y fallback ligero en Canvas 2D.',
        },
      ],
      learnings: [
        'Importancia de medir rendimiento real con Lighthouse y accesibilidad con Axe-core desde el desarrollo.',
        'Estructuración limpia de datos desacoplados de la interfaz para facilitar mantenimiento futuro.',
      ],
    },
    accentColor: '#3b82f6',
  },
  {
    id: 'medicare',
    visible: false,
    number: '03',
    title: 'MediCare',
    subtitle: 'Gestión de usuarios y accesos en entorno hospitalario',
    classification: 'Desarrollo web y gestión hospitalaria',
    categories: ['web', 'collaborative'],
    status: 'academic',
    statusLabel: 'Proyecto colaborativo · Repo privado/externo',
    summary:
      'Sistema académico colaborativo orientado a la administración de usuarios, roles y gestión de accesos dentro de un entorno hospitalario, desarrollado conjuntamente con Edisson Moran.',
    technologies: [
      { name: 'Desarrollo Web', role: 'Interfaz de administración y flujos de acceso', skillId: 'react' },
      { name: 'Control de Accesos', role: 'Gestión de usuarios y permisos por rol', skillId: 'web-vulns' },
      { name: 'Git / GitHub', role: 'Trabajo colaborativo por ramas (emorandcundar)', skillId: 'git' },
    ],
    repository: {
      url: null,
      label: 'Repositorio no público en cuentas auditadas',
      branch: 'emorandcundar',
      account: 'private',
      note: 'Proyecto colaborativo realizado junto a Edisson Moran (rama de entrega conocida: emorandcundar). Enlace público pendiente de confirmación.',
    },
    demo: {
      url: null,
      label: 'Sin demo pública disponible',
    },
    contribution: {
      scope: 'collaborative',
      teamNote: 'Desarrollado en equipo por David Cundar y Edisson Moran (rama emorandcundar).',
      personalRole: 'Co-desarrollo de módulos de administración de usuarios y accesos',
      items: [
        'Trabajo colaborativo mediante ramas de integración en Git (`emorandcundar`).',
        'Participación en el diseño e implementación de flujos para administración de usuarios hospitalarios.',
        'Definición conjunta de reglas de acceso según el contexto del sistema académico.',
      ],
    },
    evidence: {
      verifiedSource: false,
      sourceSummary:
        'Información documentada por el autor; el repositorio remoto no es público actualmente en las cuentas auditadas para inspección directa de código.',
      screenshots: [],
      conceptualNote:
        'Representación conceptual del flujo de administración de usuarios y accesos hospitalarios.',
    },
    caseStudy: {
      problem:
        'En entornos clínicos y hospitalarios académicos se requiere controlar de forma ordenada qué usuarios pueden acceder a cada módulo administrativo, evitando accesos no autorizados o inconsistencias de registro.',
      objective:
        'Implementar un sistema académico colaborativo capaz de gestionar usuarios y controlar accesos dentro de un contexto hospitalario.',
      solution:
        'Desarrollo en equipo junto a Edisson Moran bajo control de versiones con rama dedicada (`emorandcundar`), estructurando módulos orientados a la gestión de cuentas y validación de accesos.',
      architecture: {
        verifiedFromCode: false,
        summary:
          'Pendiente de verificación en código fuente: el repositorio no se encuentra público en las cuentas de GitHub auditadas.',
        layers: [
          {
            layer: 'Gestión de Usuarios y Roles',
            detail: 'Estructura conceptual para registro, administración y control de acceso',
            modules: ['Módulo pendiente de enlace al repositorio'],
          },
          {
            layer: 'Flujo Colaborativo Git',
            detail: 'Integración conjunta entre David Cundar y Edisson Moran',
            modules: ['Rama conocida: emorandcundar'],
          },
        ],
      },
      implementedFeatures: [
        'Administración de usuarios orientada a entorno hospitalario (reportado en alcance académico).',
        'Gestión de accesos y trabajo colaborativo mediante rama `emorandcundar`.',
      ],
      pendingOrUnverified: [
        'Stack técnico exacto y árbol de archivos (repositorio no accesible públicamente).',
        'Capturas de pantalla de la interfaz y enlace público o compartido con el equipo.',
      ],
      technicalChallenges: [
        {
          challenge: 'Coordinar el desarrollo entre dos integrantes evitando conflictos de integración.',
          resolution:
            'Uso de flujo de trabajo por ramas en Git (`emorandcundar`) para consolidar entregas colaborativas.',
        },
      ],
      learnings: [
        'Importancia del control de versiones colaborativo y la coordinación de entregas entre pares.',
        'Modelado inicial de control de accesos aplicado a sistemas de salud académicos.',
      ],
    },
    accentColor: '#8b5cf6',
  },
  {
    id: 'gamimind',
    visible: false,
    number: '04',
    title: 'Gamimind',
    subtitle: 'Módulo de gráficas y visualización de datos en proyecto colaborativo',
    classification: 'Desarrollo colaborativo',
    categories: ['web', 'collaborative'],
    status: 'academic',
    statusLabel: 'Contribución en equipo · Repo pendiente',
    summary:
      'Proyecto colaborativo en equipo donde David Cundar participó específicamente en el desarrollo de funcionalidades relacionadas con gráficas y visualización de información.',
    technologies: [
      { name: 'Visualización de Datos', role: 'Componentes de gráficas e indicadores', skillId: 'react' },
      { name: 'JavaScript / Web', role: 'Integración en interfaz colaborativa', skillId: 'javascript' },
      { name: 'Git / GitHub', role: 'Control de versiones en equipo', skillId: 'github' },
    ],
    repository: {
      url: null,
      label: 'Repositorio colaborativo pendiente de enlace',
      account: 'private',
      note: 'No se encontró un repositorio público llamado Gamimind en la búsqueda de GitHub. Se atribuye únicamente la contribución en visualización.',
    },
    demo: {
      url: null,
      label: 'Sin demo pública disponible',
    },
    contribution: {
      scope: 'collaborative',
      teamNote: 'Proyecto desarrollado por múltiples integrantes; el resto de módulos pertenecen al equipo.',
      personalRole: 'Desarrollo enfocado en gráficas y visualización de información',
      items: [
        'Implementación de componentes orientados a representar información mediante gráficas visuales.',
        'Integración de la capa visual de datos respetando el trabajo paralelo de otros integrantes del equipo.',
      ],
    },
    evidence: {
      verifiedSource: false,
      sourceSummary:
        'Contribución reportada por el autor; el repositorio del proyecto no está público ni indexado en GitHub bajo las cuentas auditadas.',
      screenshots: [],
      conceptualNote:
        'Representación conceptual del módulo de visualización de datos asignado a David.',
    },
    caseStudy: {
      problem:
        'Un proyecto colaborativo con múltiples datos generados por los usuarios necesita presentar información resumida de forma visual e interpretable en lugar de tablas planas.',
      objective:
        'Aportar un módulo claro de gráficas y visualización que facilite la lectura de métricas e información dentro de la plataforma del equipo.',
      solution:
        'Participación focalizada en el diseño e integración de componentes gráficos dentro del proyecto colaborativo, delimitando responsabilidades con el resto del equipo.',
      architecture: {
        verifiedFromCode: false,
        summary:
          'Arquitectura completa pendiente de verificación directa; el repositorio colaborativo no es público.',
        layers: [
          {
            layer: 'Contribución de David',
            detail: 'Componentes de gráficas y visualización de información',
            modules: ['Módulo de visualización (pendiente de verificación en repo)'],
          },
          {
            layer: 'Módulos del Equipo',
            detail: 'Resto de funcionalidades desarrolladas por otros integrantes',
            modules: ['Lógica central y vistas complementarias del equipo'],
          },
        ],
      },
      implementedFeatures: [
        'Componentes visuales de gráficas y presentación de información dentro del proyecto.',
      ],
      pendingOrUnverified: [
        'URL del repositorio colaborativo, nombre de la rama trabajada y librería exacta de gráficas.',
        'Estado actual de cierre del proyecto completo y capturas del módulo.',
      ],
      technicalChallenges: [
        {
          challenge: 'Integrar vistas gráficas coherentes sobre una base de código compartida por varios autores.',
          resolution:
            'Aislamiento de la contribución en componentes específicos de visualización para minimizar acoplamiento con otros módulos.',
        },
      ],
      learnings: [
        'Diferenciación clara de responsabilidades dentro de un equipo multidisciplinario.',
        'Presentación clara de información cuantitativa mediante componentes visuales en web.',
      ],
    },
    accentColor: '#a855f7',
  },
  {
    id: 'security-audit',
    visible: true,
    number: '04',
    title: 'Prácticas de Ciberseguridad Web',
    subtitle: 'Análisis de seguridad web en entornos académicos controlados',
    classification: 'Seguridad informática',
    categories: ['security'],
    status: 'documented',
    statusLabel: 'Práctica académica formativa',
    summary:
      'Prácticas académicas de análisis de seguridad sobre aplicaciones web en entornos controlados de laboratorio, aplicando revisión de cabeceras HTTP, inspección de tráfico y detección básica de vulnerabilidades.',
    technologies: [
      { name: 'Burp Suite', role: 'Intercepción HTTP/S y análisis de peticiones', skillId: 'burp-suite' },
      { name: 'Nikto', role: 'Escaneo automatizado de configuraciones y rutas', skillId: 'nikto' },
      { name: 'Cabeceras HTTP', role: 'Revisión de CSP, HSTS y políticas de seguridad', skillId: 'web-vulns' },
      { name: 'Pentesting Ético', role: 'Metodología en entornos controlados', skillId: 'pentesting' },
    ],
    repository: {
      url: null,
      label: 'Sin repositorio público (confidencialidad académica)',
      account: 'private',
      note: 'Por buenas prácticas de divulgación responsable, no se publican objetivos, tokens, credenciales ni detalles que comprometan sistemas.',
    },
    demo: {
      url: null,
      label: 'Entorno de laboratorio cerrado',
    },
    contribution: {
      scope: 'individual',
      personalRole: 'Ejecución de pruebas y documentación de hallazgos en laboratorio',
      items: [
        'Inspección de solicitudes y respuestas HTTP/S mediante proxy interceptor (Burp Suite).',
        'Ejecución de reconocimiento inicial de servidor y archivos expuestos con Nikto.',
        'Verificación de cabeceras de seguridad HTTP y evaluación básica de superficie de ataque.',
      ],
    },
    evidence: {
      verifiedSource: false,
      sourceSummary:
        'Práctica académica en entorno controlado; se omiten datos de objetivos reales por ética profesional y seguridad.',
      screenshots: [],
      conceptualNote:
        'Representación conceptual del flujo metodológico de evaluación en laboratorio autorizado.',
    },
    caseStudy: {
      problem:
        'Las aplicaciones web desplegadas sin revisión de seguridad suelen exponer cabeceras débiles, configuraciones por defecto o vectores básicos que comprometen la integridad y confidencialidad.',
      objective:
        'Aplicar una metodología estructurada de reconocimiento y evaluación básica de vulnerabilidades web en un entorno autorizado para comprender riesgos y medidas de mitigación.',
      solution:
        'Combinación de análisis manual de tráfico HTTP/S con Burp Suite, escaneo automatizado con Nikto y revisión de cabeceras de respuesta para documentar mejoras defensivas.',
      architecture: {
        verifiedFromCode: false,
        summary:
          'Flujo metodológico de auditoría dividido en tres fases sobre entorno autorizado.',
        layers: [
          {
            layer: '1. Reconocimiento y Cabeceras',
            detail: 'Inspección de respuestas HTTP, CSP, X-Frame-Options y exposición de versiones',
            modules: ['Análisis de cabeceras HTTP', 'Nikto'],
          },
          {
            layer: '2. Intercepción y Análisis',
            detail: 'Captura y revisión de parámetros, formularios y sesiones de prueba',
            modules: ['Burp Suite Proxy / Repeater'],
          },
          {
            layer: '3. Documentación Defensiva',
            detail: 'Registro de aprendizajes y recomendaciones de endurecimiento (hardening)',
            modules: ['Checklist OWASP básico'],
          },
        ],
      },
      implementedFeatures: [
        'Evaluación de cabeceras de seguridad HTTP y configuraciones expuestas.',
        'Inspección manual de peticiones y respuestas web en proxy local.',
        'Síntesis de medidas preventivas orientadas a desarrollo seguro.',
      ],
      technicalChallenges: [
        {
          challenge: 'Distinguir falsos positivos de herramientas automatizadas frente a hallazgos reales.',
          resolution:
            'Validación manual de las respuestas observadas mediante Burp Suite antes de registrar cualquier conclusión.',
        },
      ],
      learnings: [
        'Comprensión práctica de cómo las decisiones de backend y servidor impactan la seguridad web.',
        'Importancia de la ética, autorización previa y manejo responsable de hallazgos.',
      ],
    },
    accentColor: '#10b981',
  },
  {
    id: 'efootball-tournaments',
    visible: false,
    number: '06',
    title: 'Gestor de Torneos eFootball',
    subtitle: 'Organización de grupos y llaves eliminatorias en tiempo real',
    classification: 'Desarrollo web',
    categories: ['web', 'database'],
    status: 'in-progress',
    statusLabel: 'Repositorio pendiente de publicación',
    summary:
      'Sistema web orientado a la organización de torneos de videojuegos eFootball, contemplando administración de fases de grupos y visualización de cuadros eliminatorios sobre Firebase Realtime Database.',
    technologies: [
      { name: 'Firebase Realtime DB', role: 'Sincronización de datos de torneos', skillId: 'firebase' },
      { name: 'Desarrollo Web', role: 'Interfaz de visualización de tablas y llaves', skillId: 'html5' },
      { name: 'JavaScript', role: 'Lógica de gestión de encuentros', skillId: 'javascript' },
    ],
    repository: {
      url: null,
      label: 'Repositorio no público en GitHub',
      account: 'private',
      note: 'El código fuente no está publicado en las cuentas auditadas. Funcionalidades detalladas sujetas a verificación del repositorio.',
    },
    demo: {
      url: null,
      label: 'Sin demo pública desplegada',
    },
    contribution: {
      scope: 'individual',
      personalRole: 'Diseño funcional e integración con Firebase Realtime Database',
      items: [
        'Estructuración de datos NoSQL orientada a grupos, partidos y fases eliminatorias en Firebase.',
        'Diseño de interfaz web enfocada en la lectura clara de tablas y cruces.',
      ],
    },
    evidence: {
      verifiedSource: false,
      sourceSummary:
        'Proyecto reportado en catálogo inicial; código fuente aún no disponible en repositorio público para auditoría línea por línea.',
      screenshots: [],
      conceptualNote:
        'Representación conceptual de tablero de grupos y llaves eliminatorias.',
    },
    caseStudy: {
      problem:
        'Organizar torneos competitivos de videojuegos mediante hojas de cálculo o mensajes sueltos dificulta actualizar marcadores, posiciones de grupo y cruces eliminatorios en vivo.',
      objective:
        'Centralizar la gestión de torneos eFootball con actualización reactiva de grupos y fases de eliminación directa.',
      solution:
        'Uso de Firebase Realtime Database para almacenar y sincronizar la estructura del torneo junto con una interfaz web dedicada.',
      architecture: {
        verifiedFromCode: false,
        summary:
          'Arquitectura conceptual basada en cliente web conectado directamente a Firebase Realtime Database (pendiente de inspección de código).',
        layers: [
          {
            layer: 'Interfaz Web',
            detail: 'Visualización de grupos, marcadores y llaves eliminatorias',
            modules: ['Vistas de torneo (pendiente de enlace al repo)'],
          },
          {
            layer: 'Base de Datos en Tiempo Real',
            detail: 'Árbol JSON sincronizado para participantes, grupos y rondas',
            modules: ['Firebase Realtime Database'],
          },
        ],
      },
      implementedFeatures: [
        'Modelado de torneos con grupos y fases eliminatorias apoyado en Firebase Realtime Database.',
      ],
      pendingOrUnverified: [
        'Verificación en código fuente de autenticación de administradores, cálculo automático de desempates y estado final de despliegue.',
        'Enlace al repositorio público o capturas reales de la aplicación.',
      ],
      technicalChallenges: [
        {
          challenge: 'Modelar llaves eliminatorias y tablas de grupo en una base de datos orientada a documentos/árbol JSON.',
          resolution:
            'Estructuración jerárquica por torneo, fase y encuentro para facilitar lecturas directas.',
        },
      ],
      learnings: [
        'Diferencias prácticas entre modelado NoSQL en tiempo real (Firebase) y bases relacionales.',
      ],
    },
    accentColor: '#f59e0b',
  },
  {
    id: 'transit-db',
    visible: false,
    number: '07',
    title: 'Sistema de Información de Tránsito',
    subtitle: 'Diseño relacional, consultas SQL y gestión en PostgreSQL',
    classification: 'Bases de datos',
    categories: ['database'],
    status: 'academic',
    statusLabel: 'Proyecto académico · Scripts pendientes',
    summary:
      'Proyecto académico enfocado en el modelado relacional, administración de esquemas, importación de datos y consultas SQL sobre información vehicular y de tránsito en PostgreSQL.',
    technologies: [
      { name: 'PostgreSQL', role: 'Motor de base de datos relacional', skillId: 'postgresql' },
      { name: 'SQL', role: 'DDL, DML y consultas analíticas con JOINs', skillId: 'sql' },
      { name: 'pgAdmin', role: 'Administración gráfica, esquemas e importación', skillId: 'pgadmin' },
    ],
    repository: {
      url: null,
      label: 'Scripts SQL pendientes de publicación',
      account: 'private',
      note: 'Sin datos personales reales de terceros. Pendiente de subir scripts SQL y modelo entidad-relación al repositorio público.',
    },
    demo: {
      url: null,
      label: 'Entorno local PostgreSQL / pgAdmin',
    },
    contribution: {
      scope: 'individual',
      personalRole: 'Diseño de base de datos, normalización y consultas SQL',
      items: [
        'Modelado entidad-relación adaptado al dominio de vehículos, registros y tránsito.',
        'Administración del esquema e importación controlada de datos de prueba en pgAdmin.',
        'Construcción de consultas SQL para validación e integridad de la información.',
      ],
    },
    evidence: {
      verifiedSource: false,
      sourceSummary:
        'Proyecto académico en base de datos; scripts DDL/DML y diagrama MER pendientes de publicación en GitHub.',
      screenshots: [],
      conceptualNote:
        'Representación conceptual del esquema relacional vehicular y flujo de consulta SQL.',
    },
    caseStudy: {
      problem:
        'El manejo de registros vehiculares y eventos de tránsito sin normalización genera redundancia, inconsistencias referenciales y consultas lentas o ambiguas.',
      objective:
        'Diseñar e implementar una base de datos relacional íntegra en PostgreSQL que soporte consultas estructuradas y carga ordenada de registros simulados.',
      solution:
        'Diseño de esquema relacional normalizado administrado desde pgAdmin, aplicando llaves primarias, foráneas y restricciones de dominio en SQL.',
      architecture: {
        verifiedFromCode: false,
        summary:
          'Estructura relacional académica en PostgreSQL (diagrama MER y scripts pendientes de repositorio público).',
        layers: [
          {
            layer: 'Modelo Entidad-Relación',
            detail: 'Entidades del dominio vehicular y relaciones normalizadas',
            modules: ['Diagrama MER (pendiente de adjuntar)'],
          },
          {
            layer: 'Motor y Administración',
            detail: 'Definición de tablas, restricciones, importación de datos y consultas',
            modules: ['PostgreSQL', 'pgAdmin', 'Scripts SQL'],
          },
        ],
      },
      implementedFeatures: [
        'Diseño relacional orientado a vehículos y tránsito en PostgreSQL.',
        'Administración mediante pgAdmin con datos académicos de prueba (sin datos personales reales).',
      ],
      pendingOrUnverified: [
        'Publicación del diagrama Entidad-Relación (MER) en repositorio o documentación.',
        'Publicación de scripts SQL de creación, importación y consultas ejemplo.',
      ],
      technicalChallenges: [
        {
          challenge: 'Evitar inconsistencias al importar conjuntos de datos relacionados entre tablas dependientes.',
          resolution:
            'Ordenamiento de carga respetando llaves foráneas y validación previa de tipos y restricciones en pgAdmin.',
        },
      ],
      learnings: [
        'Importancia de la normalización e integridad referencial antes de construir aplicaciones sobre una BD.',
        'Manejo práctico de PostgreSQL y pgAdmin para diagnóstico y consulta de datos.',
      ],
    },
    accentColor: '#6366f1',
  },
]

export const visibleProjectsData: readonly Project[] = projectsData.filter(
  (project) => project.visible !== false,
)

export const projectCategories: readonly ProjectCategory[] = (
  [
    { id: 'all', label: 'Todos', count: visibleProjectsData.length },
    {
      id: 'web',
      label: 'Desarrollo web',
      count: visibleProjectsData.filter((p) => p.categories.includes('web')).length,
    },
    {
      id: 'mobile',
      label: 'Aplicaciones móviles',
      count: visibleProjectsData.filter((p) => p.categories.includes('mobile')).length,
    },
    {
      id: 'database',
      label: 'Bases de datos',
      count: visibleProjectsData.filter((p) => p.categories.includes('database')).length,
    },
    {
      id: 'security',
      label: 'Ciberseguridad',
      count: visibleProjectsData.filter((p) => p.categories.includes('security')).length,
    },
    {
      id: 'collaborative',
      label: 'Proyectos colaborativos',
      count: visibleProjectsData.filter((p) => p.categories.includes('collaborative')).length,
    },
  ] satisfies readonly ProjectCategory[]
).filter((cat) => cat.id === 'all' || cat.count > 0)
