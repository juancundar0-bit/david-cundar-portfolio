# Informe de Sprint 7 — Auditoría Integral, Optimización, Accesibilidad, Seguridad y SEO

**Fecha:** 30 de noviembre de 2026  
**Estado:** ✅ Completado (sin despliegue remoto — reservado para Sprint 8)  
**Rama:** `main`  

---

## 1. Resumen Ejecutivo

Durante el **Sprint 7** se ejecutó una auditoría integral del portafolio profesional de **David Cundar** (`Juan David Cundar Cundar`) previa a su publicación en producción:

- Se corrigieron y centralizaron los datos personales confirmados (**séptimo semestre**, correo real `davidcundar294@gmail.com`, WhatsApp `+573187829660`, idiomas y disponibilidad freelance/remoto).
- Se ocultó LinkedIn al no existir un perfil real, evitando controles deshabilitados innecesarios.
- Se aclaró en `ContactForm` que actúa como compositor de mensaje para portapapeles sin simular envíos automáticos.
- Se implementó estrategia SEO completa (`index.html`, Open Graph, imagen social `public/og-image.svg` de `1200×630 px`, Twitter Cards, JSON-LD `ProfilePage`/`Person`, `robots.txt` y `sitemap.xml`).
- Se configuraron cabeceras de seguridad HTTP y caché en `vercel.json` y se ejecutó `npm audit` (**0 vulnerabilidades**).
- Se incorporaron pruebas unitarias/componentes con **Vitest + React Testing Library** (10 pruebas pasando) y se amplió **Playwright + Axe-core** (5 pruebas E2E pasando, 0 violaciones WCAG 2.2 AA, 0 desbordamientos en 7 anchos de pantalla en ES/EN).
- Se generaron borradores finales de CV en PDF (`David-Cundar-CV-ES.pdf` y `David-Cundar-CV-EN.pdf`) pendientes de aprobación del propietario.

---

## 2. Correcciones Realizadas

- **Datos personales y académicos:**
  - `src/types/index.ts`, `src/data/profile.ts`: `Séptimo semestre`, `email: 'davidcundar294@gmail.com'`, `whatsapp: '+573187829660'`, `languages`, `cv` y `cvEn` vinculados a `public/documents/`.
  - `src/data/education.ts`, `src/data/experience.ts`: actualización de referencias a séptimo semestre.
  - `src/i18n/es.ts`, `src/i18n/en.ts`, `src/i18n/types.ts`: traducciones actualizadas (`Seventh-semester Systems Engineering student`), textos de WhatsApp y descripción honesta del `ContactForm`.
  - `src/components/about/AboutBento.tsx`: ajuste de etiquetas de disponibilidad remota/internacional.
- **Canales de contacto:**
  - `src/sections/Hero.tsx` y `src/components/ui/SocialLinks.tsx`: `mailto:davidcundar294@gmail.com`, selector de CV según idioma y ocultamiento de LinkedIn cuando es `null`.
  - `src/sections/Contact.tsx`: enlace WhatsApp con mensaje prellenado codificado por idioma, correo directo con botón de copiado accesible y ocultamiento de LinkedIn.
  - `src/components/layout/Footer.tsx`: enlaces activos a correo y WhatsApp.
- **Optimización:**
  - `src/sections/Projects.tsx`: carga diferida (`React.lazy`) de `ProjectDetails` (`8.57 kB` / `2.32 kB` gzip).
  - `src/components/orbit/OrbitalExplorer.tsx`: diferimiento de Three.js con `requestIdleCallback` tras `1.8s` en escritorio y uso prioritario de Canvas 2D ligero en pantallas `< 768px`.
  - `src/styles/index.css`: aumento de altura del lienzo y área táctil mínima en `.constellation-node` para móvil.

---

## 3. Métricas de Build y Chunks (Vite 8.4.0)

| Chunk | Tamaño minificado | Tamaño gzip |
|---|---|---|
| `dist/assets/index-*.js` (inicial) | `509.89 kB` | `159.24 kB` (`< 170 kB`) |
| `dist/assets/three-vendor-*.js` (diferido) | `929.10 kB` | `246.62 kB` |
| `dist/assets/ProjectDetails-*.js` (diferido) | `8.57 kB` | `2.32 kB` |
| `dist/assets/OrbitalScene-*.js` (diferido) | `5.11 kB` | `1.88 kB` |
| `dist/assets/index-*.css` | `84.84 kB` | `19.57 kB` |

---

## 4. Resultados de Pruebas y Auditorías

- **TypeScript (`npm run typecheck`):** 0 errores.
- **ESLint (`npm run lint`):** 0 advertencias.
- **Vitest (`npm run test`):** 4 archivos, 10/10 pruebas aprobadas (`profile.test.ts`, `LanguageContext.test.tsx`, `ContactForm.test.tsx`, `SkillsAndProjects.test.tsx`).
- **Playwright (`npm run test:e2e`):** 5/5 pruebas aprobadas en Chromium (`1440px` y 7 anchos responsive `320`–`1920px` en ES y EN, 0 desbordamientos, `prefers-reduced-motion` -> modo 2D, modal y retorno de foco, 0 errores de consola).
- **Axe-core WCAG 2.2 AA (`@axe-core/playwright`):** 0 violaciones en vista desktop.
- **Seguridad (`npm audit`):** 0 vulnerabilidades en 288 paquetes.
- **Lighthouse (`docs/audits/lighthouse/`):**
  - Desktop post-ajuste: Performance `66`, Accessibility `100`, Best Practices `100`, SEO `100`, FCP `0.3s`, LCP `1.1s`, CLS `0.051`, TBT `1,070ms`.
  - Móvil post-ajuste: Performance `54` (FCP mejoró de `2.6s` a `1.8s`), Accessibility `97`, Best Practices `100`, SEO `100`, LCP `4.4s`, CLS `0`, TBT `2,590ms`.
  - Limitación documentada: el TBT en laboratorio se debe a la hidratación síncrona de las 9 secciones y renderizado headless en `vite preview`.

---

## 5. Evidencias Generadas

- `docs/audits/security.md`
- `docs/audits/accessibility.md`
- `docs/audits/lighthouse/` (reportes `.json` y `.html`)
- `docs/testing.md`, `docs/seo.md`, `docs/release-checklist.md`
- `docs/screenshots/sprint-7/` (`01-hero-desktop-es.png`, `02-contact-es.png`, `03-hero-en.png`, `04-footer-en.png`, `05-mobile-375-es.png`, `05-mobile-375-en.png`, `07-case-study-modal.png`)
- `src/cv/CV-ES.html`, `src/cv/CV-EN.html`
- `public/documents/David-Cundar-CV-ES.pdf`, `public/documents/David-Cundar-CV-EN.pdf`
- `public/og-image.svg`, `public/robots.txt`, `public/sitemap.xml`, `vercel.json`
