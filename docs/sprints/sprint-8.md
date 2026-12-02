# Sprint 8 — Optimización Final, Experiencia Profesional y Preparación para Producción

## 1. Resumen ejecutivo

En el Sprint 8 se completó la preparación integral del portafolio profesional de **Juan David Cundar Cundar (David Cundar)** para su revisión final previa a publicación en GitHub y Vercel. Se humanizó el contenido en español e inglés, se reorganizó la jerarquía de secciones para priorizar los proyectos destacados, se integró la fotografía profesional optimizada en WebP, se implementó un sistema tipado de visibilidad de proyectos, se actualizó el formulario de contacto multicanal (correo, WhatsApp y portapapeles), se regeneraron los currículums ATS en PDF y se ejecutaron optimizaciones de rendimiento medidas con Lighthouse.

---

## 2. Cambios implementados

### 2.1 Humanización y datos confirmados
- **Datos definitivos**: séptimo semestre de Ingeniería de Sistemas en la Universidad de Nariño, Nariño (Colombia, UTC-5), correo `davidcundar294@gmail.com`, WhatsApp `+57 3187829660`, GitHub personal (`juancundar0-bit`) y académico (`ccdavid2004`), inglés básico A1-A2 y `linkedin: null` oculto hasta confirmación.
- **Redacción natural (ES/EN)**: eliminación de expresiones excesivamente académicas o artificiales en `src/data/profile.ts`, `src/i18n/es.ts`, `src/i18n/en.ts` y `src/components/about/AboutBento.tsx`.

### 2.2 Reorganización de secciones
Nueva jerarquía en `src/App.tsx`:
1. Inicio (`#inicio`)
2. Sobre mí (`#about`)
3. Proyectos destacados (`#projects`)
4. Habilidades (`#skills`)
5. Formación académica (`#education`)
6. Experiencia (`#experience`)
7. Ciberseguridad (`#cybersecurity`)
8. Contacto (`#contact`)
9. Footer

Se actualizaron `Header.tsx` (`observedSections` y resaltado activo), `profile.ts` (`navigation`) y la numeración editorial en `es.ts` y `en.ts`.

### 2.3 Visibilidad de proyectos y catálogo público
- Propiedad `visible?: boolean` añadida a `Project` en `src/types/index.ts`.
- `visibleProjectsData` exportado desde `src/data/projects.ts` y consumido en `src/sections/Projects.tsx` y `projectCategories`.
- **Proyectos visibles (4)**:
  1. `icfes-prep` — ICFES Prep
  2. `aplicacion-web-estetica` — Plataforma Administrativa para Centros de Estética
  3. `portfolio-david-cundar` — Portafolio Profesional Interactivo 3D (nuevo, con descripción transparente de desarrollo incremental por sprints asistido por IA bajo supervisión del propietario)
  4. `security-audit` — Prácticas de Ciberseguridad Web (enfoque estrictamente académico y formativo en laboratorio controlado)
- **Proyectos temporalmente ocultos (`visible: false`)**: `medicare`, `gamimind`, `efootball-tournaments`, `transit-db`.
- En `src/data/experience.ts` (`exp-collab`) se retiraron las menciones públicas a MediCare y Gamimind manteniendo la experiencia de trabajo colaborativo en Git/GitHub y la experiencia no tecnológica en Estilo Alfa.

### 2.4 Fotografía profesional y Open Graph
- `foto_profesional.jpg` convertida a `public/images/david-cundar-profile.webp` (900×900, WebP calidad 86, metadatos EXIF eliminados) y archivo original movido a `docs/assets-source/foto_profesional.jpg`.
- Integrada en `src/data/profile.ts` y `src/components/about/AboutBento.tsx` con dimensiones explícitas, `loading="lazy"` y `alt` bilingüe.
- `public/og-image.svg` exportado a `public/og-image.png` (1200×630) y enlazado en `index.html`.

### 2.5 Contacto multicanal y CVs ATS
- `src/components/contact/ContactForm.tsx` actualizado con tres acciones tras validar los campos: **Abrir en correo** (`mailto:`), **Enviar por WhatsApp** (`https://wa.me/573187829660?text=...`) y **Copiar mensaje** al portapapeles, con parámetros codificados con `encodeURIComponent` y sin envío ni almacenamiento en servidores.
- Plantillas `src/cv/CV-ES.html` y `src/cv/CV-EN.html` actualizadas y compiladas a `public/documents/David-Cundar-CV-ES.pdf` y `public/documents/David-Cundar-CV-EN.pdf` (formato ATS 1 página, sin fotografía y sin proyectos excluidos).

### 2.6 Optimización de rendimiento y CI
- Separación de chunks `react-vendor` y `three-vendor` en `vite.config.ts` + exclusión de `three-vendor` de `modulePreload`.
- Carga diferida (`React.lazy` + `Suspense`) de todas las secciones debajo del pliegue en `src/App.tsx`.
- Carga bajo demanda de Three.js en `src/components/orbit/OrbitalExplorer.tsx` (inicio en Canvas 2D ligero con botón para activar la experiencia 3D).
- Optimización de `AmbientBackground.tsx` (menor densidad y sin líneas O(N²) en móvil, inicio diferido).
- `content-visibility: auto` y `contain-intrinsic-size: auto 650px` en `.section-container` (`src/styles/index.css`).
- Workflow de CI creado en `.github/workflows/ci.yml` (`typecheck`, `lint`, `test`, `build` en Node 24).

---

## 3. Verificaciones ejecutadas

- `npm run typecheck`: 0 errores.
- `npm run lint`: 0 errores y 0 advertencias (`--max-warnings 0`).
- `npm run test` (Vitest): 4 archivos, 10/10 pruebas aprobadas.
- `npm run test:e2e` (Playwright + Axe-core): 5/5 pruebas aprobadas, 0 violaciones WCAG 2.2 AA, 0 desbordamientos en 320, 375, 390, 768, 1024, 1440 y 1920 px (ES y EN).
- `npm audit`: 0 vulnerabilidades.
- Capturas generadas en `docs/screenshots/sprint-8/` y `docs/marketing-assets/`.
