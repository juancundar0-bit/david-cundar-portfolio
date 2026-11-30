import type { EducationInfo } from '../types'

export const educationData: EducationInfo = {
  institution: 'Universidad de Nariño',
  program: 'Ingeniería de Sistemas',
  status: 'En formación universitaria',
  currentSemester: 'Séptimo semestre',
  focus:
    'Formación rigurosa en ciencias de la computación, ingeniería de software, arquitectura de sistemas y seguridad informática.',
  pillars: [
    {
      title: 'Algoritmos y Estructuras de Datos',
      area: 'Ciencias de la Computación',
      description:
        'Análisis de complejidad algorítmica (Big-O), optimización de recursos, árboles, grafos, tablas hash y diseño de soluciones eficientes en memoria y tiempo de ejecución.',
      practicalApplication:
        'Fundamento para diseñar algoritmos de búsqueda optimizados, estructuras de estado en el frontend y procesamiento eficiente de grandes volúmenes de datos.',
      iconName: 'Binary',
    },
    {
      title: 'Ingeniería de Software',
      area: 'Metodología & Procesos',
      description:
        'Ciclo de vida del software, metodologías ágiles (Scrum), patrones de diseño de software (SOLID, MVC), modelado UML y buenas prácticas de mantenibilidad y pruebas.',
      practicalApplication:
        'Permite estructurar proyectos modulares, escalables, con código limpio y listos para iteraciones continuas en equipos distribuidos.',
      iconName: 'Boxes',
    },
    {
      title: 'Programación Avanzada',
      area: 'Desarrollo de Software',
      description:
        'Paradigmas orientado a objetos, funcional y concurrente. Manejo de tipado estricto, abstracciones reutilizables y manejo robusto de excepciones.',
      practicalApplication:
        'Traducción de requerimientos de negocio en arquitecturas de código reactivas, modulares y libres de efectos secundarios no controlados.',
      iconName: 'Code2',
    },
    {
      title: 'Sistemas de Bases de Datos',
      area: 'Gestión de Datos',
      description:
        'Diseño conceptual y lógico, normalización relacional (1FN a BCNF), álgebra relacional, lenguaje SQL, integridad transaccional (ACID) y modelado de datos.',
      practicalApplication:
        'Diseño de esquemas optimizados para PostgreSQL y Supabase, minimizando redundancia y garantizando consultas de alto rendimiento.',
      iconName: 'Database',
    },
    {
      title: 'Sistemas Operativos',
      area: 'Infraestructura & Plataforma',
      description:
        'Gestión de procesos, hilos de ejecución, concurrencia, sincronización, gestión de memoria virtual, sistemas de archivos y llamadas al sistema en entornos tipo POSIX.',
      practicalApplication:
        'Comprensión profunda de cómo se ejecutan las aplicaciones en entornos Linux/Unix, automatización mediante Bash y scripting para pipelines de despliegue.',
      iconName: 'Cpu',
    },
    {
      title: 'Redes Informáticas',
      area: 'Telecomunicaciones & Protocolos',
      description:
        'Modelos OSI y TCP/IP, protocolos de capa de aplicación (HTTP/HTTPS, DNS, SSH), enrutamiento, direccionamiento IP, sockets de red y transporte de datos.',
      practicalApplication:
        'Diseño e integración de APIs REST seguras, diagnóstico de latencia, optimización del tráfico web y depuración de comunicaciones de red.',
      iconName: 'Network',
    },
    {
      title: 'Computación Gráfica',
      area: 'Renderizado & Visualización',
      description:
        'Transformaciones lineales, renderizado en 2D y 3D, rasterización, espacios de color, matemáticas matriciales y principios de interacción visual humano-computador.',
      practicalApplication:
        'Capacidad técnica para construir visualizaciones interactivas en Canvas 2D / WebGL, animaciones matemáticas fluidas y experiencias de usuario avanzadas.',
      iconName: 'Orbit',
    },
    {
      title: 'Fundamentos de Ciberseguridad',
      area: 'Seguridad & Protección',
      description:
        'Principios de confidencialidad, integridad y disponibilidad (CIA), criptografía básica, modelos de autenticación, vectores de ataque web comunes (OWASP Top 10) y pentesting ético.',
      practicalApplication:
        'Desarrollo seguro por diseño, prevención de inyecciones SQL y XSS, protección de endpoints y auditorías de seguridad en entornos autorizados.',
      iconName: 'ShieldAlert',
    },
  ],
}
