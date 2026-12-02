import type { Project, ProjectCategory } from '../types'

export const projectsData: readonly Project[] = [
  {
    id: 'icfes-prep',
    number: '01',
    title: 'ICFES Prep',
    subtitle: 'Aplicación móvil de preparación para pruebas Saber 11',
    classification: 'Aplicaciones móviles y educación',
    categories: ['mobile', 'database'],
    featured: true,
    status: 'completed',
    statusLabel: 'Repositorio público verificado',
    summary:
      'Aplicación móvil multiplataforma desarrollada con React Native, Expo y Supabase para la preparación académica de las pruebas ICFES, integrando autenticación, simulacros completos, práctica por materia, caché local de preguntas y seguimiento de progreso.',
    technologies: [
      { name: 'React Native', role: 'Interfaz móvil nativa (0.81)', skillId: 'react-native' },
      { name: 'Expo', role: 'SDK ~54, notificaciones y build EAS', skillId: 'expo' },
      { name: 'JavaScript', role: 'Lógica de aplicación y pantallas (ES6+)', skillId: 'javascript' },
      { name: 'Supabase', role: 'Autenticación y persistencia en la nube', skillId: 'supabase' },
      { name: 'AsyncStorage', role: 'Caché local y persistencia offline' },
      { name: 'React Navigation', role: 'Navegación por pestañas y stack' },
    ],
    repository: {
      url: 'https://github.com/ccdavid2004/icfes-',
      label: 'ccdavid2004/icfes-',
      branch: 'main',
      account: 'academic',
      note: 'Versión principal consolidada. El repositorio pre-icfes en la misma cuenta corresponde a una iteración previa descartada.',
    },
    demo: {
      url: null,
      label: 'Sin demo pública desplegada',
    },
    contribution: {
      scope: 'individual',
      personalRole: 'Desarrollo móvil completo e integración con Supabase',
      items: [
        'Implementación de flujos de autenticación (registro, inicio de sesión, recuperación y restablecimiento de contraseña).',
        'Construcción del motor de simulacros completos y motor de práctica por materia.',
        'Desarrollo de caché instantáneo de preguntas con AsyncStorage para agilizar la carga.',
        'Creación de pantalla de resultados en escala 0–500, vista de progreso, rachas y tema visual.',
      ],
    },
    evidence: {
      verifiedSource: true,
      sourceSummary:
        'Código fuente verificado directamente en ccdavid2004/icfes- (ramas main, app_completada, inicio-sesion, pantallas).',
      screenshots: [],
      conceptualNote:
        'Representación conceptual de la arquitectura móvil basada en las pantallas verificadas del repositorio (sin capturas de dispositivo aún).',
    },
    caseStudy: {
      problem:
        'Estudiantes que se preparan para las pruebas Saber 11 (ICFES) requieren una herramienta móvil accesible para practicar simulacros cronometrados, repasar por área y consultar resultados sin depender exclusivamente de plataformas de escritorio.',
      objective:
        'Construir una aplicación móvil funcional con autenticación segura, motores de evaluación por materia y simulacro completo, persistencia local de preguntas y seguimiento visual de avance.',
      solution:
        'Se estructuró una aplicación en React Native con Expo y React Navigation, conectada a Supabase para autenticación y datos remotos, complementada con un servicio de caché local (`cachePreguntas.js` sobre AsyncStorage) y notificaciones locales.',
      architecture: {
        verifiedFromCode: true,
        summary:
          'Arquitectura modular verificada en `src/` separada en navegación, pantallas, componentes reutilizables, contextos de tema y servicios de datos.',
        layers: [
          {
            layer: 'Navegación y Contexto',
            detail: 'Gestión de rutas Stack/Bottom-Tabs y estado global de apariencia',
            modules: ['NavegacionPrincipal.js', 'ThemeContext.js'],
          },
          {
            layer: 'Pantallas y Motores',
            detail: 'Flujos de auth, onboarding, simulacros, práctica por materia y resultados',
            modules: [
              'InicioSesion.js / Registro.js',
              'MotorSimulacro.js / MotorMateria.js',
              'PantallaResultados.js / PantallaProgreso.js / PantallaRacha.js',
            ],
          },
          {
            layer: 'Servicios y Persistencia',
            detail: 'Cliente Supabase, caché instantáneo en dispositivo y notificaciones locales',
            modules: ['supabase.js', 'cachePreguntas.js', 'ServicioNotificaciones.js'],
          },
        ],
      },
      implementedFeatures: [
        'Registro, inicio de sesión, recuperación y restablecimiento de contraseña con Supabase.',
        'Onboarding inicial y navegación móvil con pestañas inferiores y pila de pantallas.',
        'Motor de simulacros completos (`MotorSimulacro.js`) y motor por materia (`MotorMateria.js`).',
        'Sistema de caché local de preguntas (`cachePreguntas.js`) con AsyncStorage.',
        'Pantalla de resultados en escala 0–500, progreso académico, rachas y notificaciones locales.',
      ],
      technicalChallenges: [
        {
          challenge: 'Latencia al consultar bancos de preguntas repetidamente desde red.',
          resolution:
            'Implementación de una capa de caché instantáneo (`cachePreguntas.js`) apoyada en AsyncStorage para acelerar la apertura de simulacros.',
        },
        {
          challenge: 'Consolidación de prototipos previos y separación de flujos móviles.',
          resolution:
            'Migración desde la iteración inicial (`pre-icfes`) hacia una estructura unificada por pantallas, componentes y servicios en `icfes-`.',
        },
      ],
      learnings: [
        'Estructuración de aplicaciones móviles reales con Expo SDK 54 y React Navigation 7.',
        'Integración de autenticación y persistencia en la nube con Supabase en entornos móviles.',
        'Separación de responsabilidades entre vistas, componentes visuales y servicios de caché.',
      ],
    },
    accentColor: '#3b82f6',
  },
  {
    id: 'aplicacion-web-estetica',
    number: '02',
    title: 'Plataforma Administrativa — Centro de Estética',
    subtitle: 'Sistema web de gestión operativa, agenda, caja y facturación',
    classification: 'Desarrollo web · Solución empresarial',
    categories: ['web', 'database'],
    secondaryFeatured: true,
    status: 'completed',
    statusLabel: 'Repositorio público verificado',
    summary:
      'Aplicación web administrativa desarrollada con React 19, Vite, Tailwind CSS y Supabase, estructurada por módulos de dominio para gestionar agenda, clientes, servicios, caja, facturación, trabajadores y reportes.',
    technologies: [
      { name: 'React 19', role: 'Interfaz SPA modular con Router v7', skillId: 'react' },
      { name: 'Vite 8', role: 'Empaquetado y entorno de desarrollo rápido', skillId: 'vite' },
      { name: 'Tailwind CSS 4', role: 'Estilizado utilitario y diseño responsivo', skillId: 'tailwind' },
      { name: 'Supabase', role: 'Autenticación, base de datos y servicios', skillId: 'supabase' },
      { name: 'JavaScript', role: 'Lógica modular por dominios', skillId: 'javascript' },
      { name: 'FullCalendar & Recharts', role: 'Agenda interactiva y gráficos analíticos' },
    ],
    repository: {
      url: 'https://github.com/juancundar0-bit/aplicacion-web-estetica',
      label: 'juancundar0-bit/aplicacion-web-estetica',
      branch: 'main',
      account: 'personal',
      note: 'Incluye rama feature/modulo-trabajadores y arquitectura modular en src/modulos/.',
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
        'Código y estructura modular verificados en juancundar0-bit/aplicacion-web-estetica (src/modulos/ y package.json).',
      screenshots: [],
      conceptualNote:
        'Representación conceptual de plataforma administrativa web basada en los módulos verificados del repositorio.',
    },
    caseStudy: {
      problem:
        'La gestión manual de citas, caja diaria, clientes, personal y comprobantes en un centro de estética genera desorden operativo y dificulta el seguimiento administrativo.',
      objective:
        'Desarrollar una aplicación web modular que centralice agendamiento, control de caja, facturación, historial de clientes y gestión de trabajadores.',
      solution:
        'Se construyó una SPA con React 19, Vite 8 y Tailwind CSS 4 respaldada por Supabase, organizada en 8 módulos de dominio bajo src/modulos/ con rutas protegidas, calendario FullCalendar y exportación documental.',
      architecture: {
        verifiedFromCode: true,
        summary:
          'Arquitectura modular por dominios verificada en `src/modulos/`, `src/supabase/` y `src/rutas/`.',
        layers: [
          {
            layer: 'Seguridad y Rutas',
            detail: 'Contexto de autenticación, rutas protegidas y manejo de errores',
            modules: ['ContextoAutenticacion.jsx', 'RutaProtegida.jsx', 'ErrorBoundary.jsx'],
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
        'Módulos de autenticación, recuperación de contraseña y protección de rutas.',
        'Agendamiento con CalendarioPrincipal, ModalCita y gestión de servicios.',
        'Módulo de caja (VistaAbrirCaja, VistaCajaAbierta, ModalCobrarCita) y facturación (ComprobanteProfesional).',
        'Gestión de clientes con exportación Excel (`excelServicio.js`) y módulo de trabajadores.',
      ],
      technicalChallenges: [
        {
          challenge: 'Integrar múltiples librerías de calendario, gráficas y exportación manteniendo orden en el código.',
          resolution:
            'Configuración de linting estricto con oxlint y organización modular por vistas y documentación técnica (`plan.md`, `documentacion/`).',
        },
      ],
      learnings: [
        'Integración práctica de React 19 con Vite 8 y Tailwind CSS 4 en proyectos reales.',
        'Manejo de librerías complejas de calendario y generación de documentos en navegador.',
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
