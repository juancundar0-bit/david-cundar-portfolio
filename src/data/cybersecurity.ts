import type { AuditStage, SecurityDomain, SecurityToolInfo } from '../types'

export const cybersecurityNarrative = {
  eyebrow: '06 // CIBERSEGURIDAD',
  titleStart: 'Construir software también significa ',
  titleAccent: 'protegerlo.',
  lead:
    'Me interesa comprender cómo funcionan los sistemas informáticos, identificar riesgos de seguridad y aplicar medidas que permitan desarrollar aplicaciones más confiables. Durante mi formación he realizado prácticas académicas relacionadas con la evaluación de seguridad web, utilizando herramientas de análisis en entornos de laboratorio.',
  disclaimer:
    'Perfil en formación enfocado en aprendizaje defensivo y prácticas académicas en entornos controlados.',
}

export const securityDomains: readonly SecurityDomain[] = [
  {
    id: 'web-security',
    title: 'Análisis de seguridad web',
    subtitle: 'Inspección HTTP/S y superficie de exposición',
    badge: 'Práctica en laboratorio',
    description:
      'Observación detallada de la comunicación cliente-servidor para detectar configuraciones débiles o información expuesta innecesariamente.',
    points: [
      'Inspección de solicitudes y respuestas HTTP.',
      'Análisis de cabeceras de seguridad (CSP, HSTS, X-Frame-Options).',
      'Identificación de configuraciones potencialmente inseguras.',
      'Evaluación básica de aplicaciones web en entornos controlados.',
    ],
    relatedSkillIds: ['web-vulns', 'burp-suite', 'nikto'],
    iconName: 'GlobeLock',
  },
  {
    id: 'ethical-hacking',
    title: 'Hacking ético y pentesting',
    subtitle: 'Fundamentos, alcance y criterio responsable',
    badge: 'Área de formación',
    description:
      'Comprensión metodológica de las pruebas de seguridad orientadas a prevenir riesgos antes de que afecten a usuarios o sistemas reales.',
    points: [
      'Fundamentos de pruebas de seguridad en entornos controlados.',
      'Metodologías estructuradas de evaluación por fases.',
      'Reconocimiento inicial y mapeo básico de activos de prueba.',
      'Documentación clara de hallazgos, responsabilidad y alcance autorizado.',
    ],
    relatedSkillIds: ['ethical-hacking', 'pentesting'],
    iconName: 'ShieldAlert',
  },
  {
    id: 'secure-dev',
    title: 'Seguridad aplicada al desarrollo',
    subtitle: 'Buenas prácticas y Security by Design',
    badge: 'Conocimiento e interés formativo',
    description:
      'Principios de ingeniería segura orientados a reducir vulnerabilidades comunes desde el diseño y la escritura del código.',
    points: [
      'Validación de entradas y manejo cuidadoso de datos del usuario.',
      'Gestión de autenticación y control de acceso basado en roles.',
      'Protección de información sensible y manejo seguro de variables de entorno.',
      'Principios de Security by Design y prevención de vulnerabilidades comunes.',
    ],
    relatedSkillIds: ['web-vulns', 'supabase', 'typescript'],
    iconName: 'LockKeyhole',
  },
  {
    id: 'tools',
    title: 'Herramientas utilizadas',
    subtitle: 'Entorno de análisis y línea de comandos',
    badge: 'Uso académico y práctica',
    description:
      'Conjunto de utilidades empleadas en laboratorios académicos y flujos diarios de desarrollo para inspeccionar tráfico, servicios y sistemas.',
    points: [
      'Burp Suite para intercepción y revisión manual de tráfico HTTP/S.',
      'Nikto para escaneo básico de servidores y cabeceras en laboratorio.',
      'Linux y Bash para administración de entorno, automatización y diagnóstico.',
      'Herramientas de análisis HTTP y DevTools del navegador.',
    ],
    relatedSkillIds: ['burp-suite', 'nikto', 'linux', 'bash'],
    iconName: 'Terminal',
  },
]

export const securityTools: readonly SecurityToolInfo[] = [
  {
    id: 'tool-burp',
    name: 'Burp Suite',
    category: 'Proxy e inspección HTTP/S',
    purpose: 'Interceptar, observar y repetir peticiones HTTP/S para analizar parámetros, sesiones y respuestas del servidor.',
    context: 'Utilizado en laboratorios académicos para validar manualmente comportamientos web.',
    skillId: 'burp-suite',
  },
  {
    id: 'tool-nikto',
    name: 'Nikto',
    category: 'Escáner web básico',
    purpose: 'Identificar cabeceras faltantes, archivos residuales o configuraciones por defecto en servidores de prueba.',
    context: 'Aplicado en entornos académicos controlados verificando siempre sus resultados manualmente.',
    skillId: 'nikto',
  },
  {
    id: 'tool-linux',
    name: 'Linux',
    category: 'Sistema operativo',
    purpose: 'Entorno base para ejecutar herramientas de red, gestionar permisos y comprender servicios del sistema.',
    context: 'Uso formativo en sistemas operativos y prácticas de ciberseguridad.',
    skillId: 'linux',
  },
  {
    id: 'tool-bash',
    name: 'Bash',
    category: 'Shell y automatización',
    purpose: 'Automatizar comprobaciones repetitivas, filtrar salidas y operar utilidades de línea de comandos.',
    context: 'Apoyo en flujos de desarrollo y ejercicios de laboratorio.',
    skillId: 'bash',
  },
  {
    id: 'tool-http',
    name: 'Análisis HTTP',
    category: 'Protocolo y cabeceras',
    purpose: 'Evaluar códigos de estado, políticas CORS, CSP, cookies y directivas de seguridad en respuestas web.',
    context: 'Base transversal tanto en desarrollo frontend/backend como en pruebas de seguridad.',
    skillId: 'web-vulns',
  },
]

export const auditWorkflowStages: readonly AuditStage[] = [
  {
    stepNumber: '01',
    id: 'scope',
    title: 'Definición del alcance y autorización',
    shortLabel: 'Alcance',
    description:
      'Delimitar con claridad qué activos pueden evaluarse, bajo qué condiciones y con autorización explícita antes de iniciar cualquier prueba.',
    deliverables: ['Límites de prueba definidos', 'Entorno controlado confirmado'],
    iconName: 'FileCheck2',
  },
  {
    stepNumber: '02',
    id: 'recon',
    title: 'Reconocimiento',
    shortLabel: 'Reconocimiento',
    description:
      'Recopilación inicial de información técnica visible del entorno de prueba: rutas públicas, tecnologías expuestas y superficie de análisis.',
    deliverables: ['Mapa inicial de rutas', 'Identificación de cabeceras y stack'],
    iconName: 'Search',
  },
  {
    stepNumber: '03',
    id: 'analysis',
    title: 'Análisis de seguridad',
    shortLabel: 'Análisis',
    description:
      'Revisión de configuraciones HTTP, autenticación, manejo de formularios y posibles puntos débiles mediante inspección controlada.',
    deliverables: ['Revisión de cabeceras HTTP', 'Observación de flujos de entrada'],
    iconName: 'ScanSearch',
  },
  {
    stepNumber: '04',
    id: 'validation',
    title: 'Evaluación y validación',
    shortLabel: 'Validación',
    description:
      'Comprobación manual de cada observación para descartar falsos positivos de escáneres automáticos y comprender el riesgo real.',
    deliverables: ['Descarte de falsos positivos', 'Clasificación de impacto'],
    iconName: 'ShieldCheck',
  },
  {
    stepNumber: '05',
    id: 'reporting',
    title: 'Documentación de hallazgos',
    shortLabel: 'Documentación',
    description:
      'Registro ordenado de lo observado, su contexto técnico y evidencia segura sin exponer información sensible.',
    deliverables: ['Registro técnico estructurado', 'Priorización por riesgo'],
    iconName: 'ClipboardList',
  },
  {
    stepNumber: '06',
    id: 'mitigation',
    title: 'Recomendaciones de mitigación',
    shortLabel: 'Mitigación',
    description:
      'Propuesta de correcciones concretas orientadas a código y configuración (validación, cabeceras seguras, control de acceso).',
    deliverables: ['Guía de endurecimiento', 'Buenas prácticas defensivas'],
    iconName: 'Wrench',
  },
  {
    stepNumber: '07',
    id: 'retest',
    title: 'Verificación de correcciones',
    shortLabel: 'Verificación',
    description:
      'Nueva comprobación posterior a los ajustes aplicados para confirmar que el riesgo identificado fue resuelto adecuadamente.',
    deliverables: ['Confirmación de cierre', 'Validación de estabilidad'],
    iconName: 'CheckCircle2',
  },
]
