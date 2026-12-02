# Guía de Mantenimiento — David Cundar Portfolio

Esta guía explica cómo actualizar el contenido del portafolio sin romper el tipado estricto de TypeScript ni la accesibilidad.

---

## 1. Agregar un nuevo proyecto
1. Edita `src/data/projects.ts` y agrega un objeto que cumpla con la interfaz `Project` (`src/types/index.ts`).
2. Asigna `visible: true`, un `id` único en kebab-case, `number` correlativo, `categories` y su `caseStudy` completo.
3. Si tienes tecnologías nuevas, vincula `skillId` con un `id` existente en `src/data/skills.ts`.
4. Ejecuta `npm run typecheck && npm run test` para validar la estructura.

## 2. Activar o desactivar proyectos ocultos
1. Abre `src/data/projects.ts`.
2. Localiza el proyecto (por ejemplo `medicare`, `gamimind`, `efootball-tournaments`, `transit-db`).
3. Cambia `visible: false` a `visible: true` (o viceversa).
4. `visibleProjectsData` y `projectCategories` recalculan automáticamente la galería, los filtros, los contadores y los modales de estudio de caso.

## 3. Incorporar capturas reales y videos a un proyecto
1. Guarda las imágenes optimizadas (preferiblemente `.webp`) en `public/projects/<id-proyecto>/`.
2. Añade las rutas en `evidence.screenshots` dentro de `src/data/projects.ts` con texto alternativo descriptivo.
3. Si agregas videos de demostración (MP4/WebM ligeros o enlaces verificados), enlázalos en `demo.url` o en la sección de evidencias del estudio de caso sin simular recursos inexistentes.

## 4. Agregar o editar estudios de caso
Cada proyecto en `src/data/projects.ts` contiene la propiedad `caseStudy` con:
- `problem`, `objective`, `solution`
- `architecture` (`verifiedFromCode`, `summary`, `layers`)
- `implementedFeatures`, `technicalChallenges`, `learnings`

Modifica esos campos manteniendo coherencia con lo verificable en el repositorio.

## 5. Actualizar la fotografía profesional
1. Optimiza la nueva imagen a WebP (por ejemplo 900×900, sin metadatos EXIF) y guárdala como `public/images/david-cundar-profile.webp` (o un nuevo nombre).
2. Actualiza `profile.photo` en `src/data/profile.ts` con `src`, `alt`, `width` y `height`.
3. Conserva el archivo fuente original fuera de `public/` (en `docs/assets-source/`).

## 6. Agregar LinkedIn cuando esté confirmado
1. Abre `src/data/profile.ts`.
2. Reemplaza `linkedin: null` por la URL oficial confirmada (`'https://www.linkedin.com/in/...'`).
3. Los componentes `SocialLinks`, `Contact` y `Footer` mostrarán automáticamente el enlace de LinkedIn sin cambios de interfaz.

## 7. Actualizar el currículum (CV)
1. Edita `src/cv/CV-ES.html` y `src/cv/CV-EN.html`.
2. Regenera los PDFs en `public/documents/David-Cundar-CV-ES.pdf` y `public/documents/David-Cundar-CV-EN.pdf` usando Chrome headless (`--print-to-pdf --no-pdf-header-footer`).
3. Verifica que ambos PDFs quepan en 1 página, mantengan texto seleccionable y no contengan proyectos ocultos.

## 8. Actualizar información académica (semestre o estado)
1. Actualiza `profile.semester` en `src/data/profile.ts`.
2. Actualiza `src/i18n/es.ts`, `src/i18n/en.ts`, `src/data/education.ts`, `src/data/experience.ts`, `index.html` y las plantillas `src/cv/CV-ES.html` / `src/cv/CV-EN.html`.
3. Actualiza las pruebas en `src/test/profile.test.ts` y `e2e/portfolio.spec.ts` si validan el semestre actual.

## 9. Publicar nuevas versiones
1. Ejecuta la suite completa antes de hacer commit:
   ```bash
   npm run typecheck
   npm run lint
   npm run test
   npm run build
   npm run test:e2e
   ```
2. Crea un commit convencional (`feat:`, `fix:`, `docs:`) y realiza `git push` a `main` para disparar GitHub Actions y el despliegue automático en Vercel.
