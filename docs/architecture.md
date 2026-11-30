# Decisiones de Arquitectura — David Cundar Portfolio

## 1. Principios Arquitectónicos

1. **Separación de Responsabilidades**:
   - `src/data/`: Fuente única de la verdad para datos de perfil y configuración. Ningún componente quema cadenas de perfil directamente.
   - `src/types/`: Definición estricta de interfaces (`ProfileData`, `SectionLink`, `Interest`, etc.).
   - `src/components/`: Componentes UI atómicos, animaciones reutilizables y layouts.
   - `src/sections/`: Secciones de landing page que componen los elementos de alto nivel.
   - `src/hooks/`: Lógica reactiva desacoplada del DOM (scroll, detección de sección activa, preferencias de movimiento).

2. **Tipado Estricto de TypeScript**:
   - `strict: true`
   - `noUncheckedIndexedAccess: true`
   - `exactOptionalPropertyTypes: true`
   - `verbatimModuleSyntax: true`
   - Sin tipos `any`.

3. **Estrategia de Animaciones y Rendimiento**:
   - Uso de `LazyMotion` con `domAnimation` estricto en `App.tsx` para optimizar el bundle JS inicial evitando importar el bundle completo de Framer Motion.
   - Soporte total de `MotionConfig reducedMotion="user"` y `prefers-reduced-motion: reduce` en CSS.
   - Elemento visual distintivo con Canvas 2D interactivo (`OrbitalExplorer`) optimizado con `ResizeObserver` y soporte de pausa manual.
   - Fondo ambiental de partículas flotantes animadas con `requestAnimationFrame` que se desactiva instantáneamente si el usuario prefiere movimiento reducido.

4. **Integridad y Honestidad en Datos**:
   - Los datos personales provienen del estudiante real: Juan David Cundar Cundar.
   - No se implementan enlaces rotos ni botones que descarguen archivos falsos. Si un recurso (CV, Proyecto, Perfil Social) no está publicado, el botón queda deshabilitado con `aria-describedby` y título explicativo para el usuario y lector de pantalla.

5. **CSS y Tokens de Diseño**:
   - Uso de Tailwind CSS v4 con `@theme` en `src/styles/index.css`.
   - Compatibilidad completa con variables CSS locales para garantizar diseño consistente y escalable.

6. **Estructura Modular de Secciones y Habilidades (Sprint 2)**:
   - `src/sections/About.tsx`: Bento Grid editorial que articula trayectoria, perfil académico, metas y manifiesto técnico.
   - `src/sections/Education.tsx`: Representación detallada de la formación en la Universidad de Nariño desglosada en 8 pilares académicos y su traslación a problemas de desarrollo real.
   - `src/sections/Skills.tsx`: Matriz interactiva de 25 tecnologías categorizadas, con filtrado reactivo animado con Framer Motion (`AnimatePresence` / `layout`), accesible por teclado y con modales descriptivos sin porcentajes inventados.
   - `src/data/education.ts` y `src/data/skills.ts`: Centralización de datos tipados (`AcademicPillar`, `Skill`, `SkillCategory`), desacoplados de la lógica de renderizado.
   - Optimización de ciclo de vida en `AmbientBackground` y `OrbitalExplorer` con observadores de visibilidad (`IntersectionObserver` y `visibilitychange`) para garantizar consumo mínimo de CPU.

7. **Portafolio Interactivo de Proyectos y Estudios de Caso (Sprint 3)**:
   - `src/sections/Projects.tsx`: Sección `#projects` con proyecto destacado (`FeaturedProject.tsx`), galería filtrable (`ProjectCard.tsx`, `ProjectFilter.tsx`), modal accesible de estudio de caso (`ProjectDetails.tsx`), arquitectura por capas (`ProjectArchitecture.tsx`) y galería/composición conceptual (`ProjectGallery.tsx`).
   - `src/data/projects.ts`: Catálogo centralizado con tipos estrictos (`Project`, `ProjectCategory`, `ProjectCaseStudy`, `ProjectArchitecture`, `ProjectEvidence`) basado en auditoría de repositorios reales.
   - Gestión de foco accesible en modales (`SkillDetails` y `ProjectDetails`): restauración automática del foco al elemento activador al cerrar.

8. **Experiencia, Trayectoria y Ciberseguridad (Sprint 4)**:
   - `src/sections/Experience.tsx` y `src/components/experience/`: Línea de tiempo interactiva filtrable (`ExperienceTimeline.tsx`, `ExperienceCard.tsx`), separación explícita de experiencia laboral no tecnológica (*Estilo Alfa*) y roles objetivo remotos en `src/data/experience.ts`.
   - `src/sections/Cybersecurity.tsx` y `src/components/cybersecurity/`: 4 dominios interactivos con inspector de herramientas (`SecurityDomainCard.tsx`), diagrama educativo de 7 etapas (`SecurityWorkflow.tsx`) y visualización Canvas de capas defensivas (`SecurityVisualization.tsx`) con pausa automática fuera del viewport.

9. **Escena 3D Diferida, Microinteracciones y Constelación (Sprint 5)**:
   - `src/components/three/`: `OrbitalScene.tsx`, `ParticleSphere.tsx`, `OrbitalRings.tsx` y `ThreeErrorBoundary.tsx` cargados de forma diferida (`React.lazy` + `Suspense`) y aislados en el chunk `three-vendor` mediante `vite.config.ts`.
   - `src/components/orbit/OrbitalExplorer.tsx`: Selección automática 3D/2D según `useWebGLSupport`, `useReducedMotion`, `useInViewport`, `usePageVisibility` y manejo de pérdida de contexto WebGL.
   - `src/components/skills/TechnologyConstellation.tsx`: Mapa SVG accesible complementario de relaciones del stack tecnológico.
   - `src/components/animations/`: `TiltCard.tsx`, `MagneticButton.tsx` y `ScrollReveal.tsx` para microinteracciones progresivas sin bloquear la lectura ni dispositivos táctiles.
