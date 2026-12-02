# Informe Final del Proyecto — David Cundar Portfolio

## 1. Visión general
Portafolio web profesional de **Juan David Cundar Cundar (David Cundar)**, estudiante de séptimo semestre de Ingeniería de Sistemas en la Universidad de Nariño (Colombia), diseñado para presentar proyectos reales, habilidades técnicas y canales de contacto directos hacia oportunidades freelance y trabajo remoto internacional.

## 2. Evolución por sprints
| Sprint | Alcance | Estado |
|---|---|---|
| Sprint 1 | Arquitectura base, sistema de diseño Deep Space, Header y Hero | ✅ Completado |
| Sprint 2 | Sobre mí (Bento), Formación académica y Habilidades técnicas | ✅ Completado |
| Sprint 3 | Portafolio interactivo, filtros por categoría y estudios de caso | ✅ Completado |
| Sprint 4 | Experiencia profesional/transferible y Ciberseguridad defensiva | ✅ Completado |
| Sprint 5 | Animaciones con Motion y esfera digital 3D (Three.js + fallback 2D) | ✅ Completado |
| Sprint 6 | Contacto multicanal, centro de CV (ES/EN), i18n completo y Footer | ✅ Completado |
| Sprint 7 | Pruebas Vitest/Playwright, Axe-core WCAG 2.2 AA, SEO, seguridad y Lighthouse | ✅ Completado |
| Sprint 8 | Humanización de textos, reordenamiento de secciones, foto WebP, visibilidad de proyectos, optimización de rendimiento y CI | ✅ Completado (pendiente de aprobación para publicar) |

## 3. Stack y arquitectura
- **Frontend:** React 19, TypeScript (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`), Vite 8, Tailwind CSS 4.
- **Visualización y movimiento:** Motion for React, Lucide React, Three.js / React Three Fiber bajo demanda con fallback en Canvas 2D.
- **Calidad:** ESLint 10 (`--max-warnings 0`), Vitest 4 + Testing Library, Playwright + Axe-core, Lighthouse CLI.
- **Seguridad y SEO:** `vercel.json` con CSP y cabeceras de seguridad, JSON-LD, Open Graph (`og-image.png`), Twitter Cards, `robots.txt` y `sitemap.xml`.

## 4. Verificación final (Sprint 8)
- **TypeScript / ESLint / Vitest:** 0 errores, 0 advertencias, 10/10 pruebas unitarias aprobadas.
- **Playwright E2E + Axe-core:** 5/5 pruebas aprobadas, 0 violaciones WCAG 2.2 AA, 0 desbordamientos en anchos 320–1920 px (ES y EN).
- **`npm audit`:** 0 vulnerabilidades.
- **Lighthouse Desktop:** Performance 82–97 (según carga local), Accessibility 100, Best Practices 100, SEO 100, LCP 0.9 s, CLS 0.001.
- **Lighthouse Mobile:** Performance 68 (desde 54 en Sprint 7), Accessibility 100 (desde 97), Best Practices 100, SEO 100, TBT 940 ms (desde 2,590 ms), CLS 0.

## 5. Estado previo a publicación
- Código verificado localmente y listo para revisión del propietario.
- Pendiente de aprobación: revisión visual final, fotografía, textos de CV en PDF y autorización para `git push` y despliegue en Vercel (`davidcundar.vercel.app`).
