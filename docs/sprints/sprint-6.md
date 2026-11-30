# Sprint 6 — Contacto, CV e Internacionalización

**Fecha:** 2026-11-30  
**Commit:** (en preparación)  
**Estado:** ✅ Completado

---

## Objetivos cumplidos

### HU-12: Sección de contacto profesional (`#contact`)
- Encabezado editorial `07 // CONTACTO`
- Indicador de disponibilidad laboral animado (punto verde pulsante)
- Tarjeta de disponibilidad: ubicación (Nariño, Colombia), zona horaria (UTC-5), modalidades
- Canales verificados: GitHub Personal, GitHub Académico, LinkedIn (pendiente/disabled), Email (pendiente/disabled)
- Principio estricto: ningún botón simula funcionar si el recurso no existe

### HU-13: Centro de descarga de CV (ResumeCenter)
- Tarjeta bilingüe con descarga ES y EN (ambas disabled hasta que David confirme los archivos PDF)
- Nota de estado honesta: "Pendiente de publicación por David Cundar"

### HU-14: Internacionalización ES/EN
- Context API propio (`src/i18n/`) sin dependencias externas
- Persistencia en `localStorage` (`dc-portfolio-lang`)
- Selector de idioma integrado en el Header (ES / EN) con icono Globe
- Actualización dinámica de `document.lang` y `<meta description>`
- Traducciones completas en `src/i18n/es.ts` y `src/i18n/en.ts`

### Footer profesional (`src/components/layout/Footer.tsx`)
- Grid de 4 columnas: marca + tagline, navegación, canales GitHub, disponibilidad
- Localizado con i18n
- Enlace "Volver arriba" accesible

### Formulario de contacto arquitectural (`ContactForm.tsx`)
- Campos: nombre, email, empresa (opcional), motivo (5 opciones), mensaje
- Validación en cliente (sin dependencias externas)
- 3 estados: canal pendiente (copia al portapapeles), envío por HTTP POST, éxito/error
- Accesible: `aria-invalid`, `aria-describedby`, `role="alert"`, `role="status"`
- Localizado completamente

---

## Archivos nuevos

| Archivo | Descripción |
|---|---|
| `src/i18n/types.ts` | Interfaz `TranslationDictionary` completa |
| `src/i18n/es.ts` | Diccionario en español |
| `src/i18n/en.ts` | Diccionario en inglés |
| `src/i18n/LanguageContext.tsx` | Provider + `useTranslation` hook |
| `src/i18n/index.ts` | Re-exports del módulo i18n |
| `src/components/contact/ContactForm.tsx` | Formulario reutilizable con validación |
| `src/components/contact/ResumeCenter.tsx` | Centro de descarga de CV bilingüe |
| `src/components/layout/Footer.tsx` | Footer profesional localizado |
| `src/sections/Contact.tsx` | Sección `#contact` completa |

## Archivos modificados

| Archivo | Cambios |
|---|---|
| `src/types/index.ts` | +`timezone`, `cvEn`, `targetModalities`, `ContactFormValues`, `ContactReasonId`, `ContactEndpointConfig` |
| `src/data/profile.ts` | +`timezone`, `cvEn`, `targetModalities`; navegación `#contact` activada |
| `src/App.tsx` | `LanguageProvider`, `Footer`, `Contact` integrados |
| `src/components/layout/Header.tsx` | Selector de idioma (Globe + ES/EN), `useTranslation` |
| `src/components/about/AboutBento.tsx` | Localización con `useTranslation` |
| `src/components/skills/SkillFilter.tsx` | Labels localizados |
| `src/components/projects/ProjectFilter.tsx` | Labels localizados |
| `src/sections/Hero.tsx` | `useTranslation` para textos del Hero |
| `src/sections/ProfileStrip.tsx` | `useTranslation` |
| `src/sections/About.tsx` | `useTranslation` |
| `src/sections/Education.tsx` | `useTranslation` |
| `src/sections/Skills.tsx` | `useTranslation` |
| `src/sections/Projects.tsx` | `useTranslation` |
| `src/sections/Experience.tsx` | `useTranslation` |
| `src/sections/Cybersecurity.tsx` | `useTranslation` |
| `src/styles/index.css` | +655 líneas Sprint 6: `lang-switcher`, `contact-*`, `resume-*`, `contact-form-*`, `site-footer`, `footer-*` |

---

## Bundle (producción)

| Chunk | Raw | Gzip |
|---|---|---|
| `index.js` (inicial) | 515.87 kB | **159.53 kB** ✅ |
| `OrbitalScene.js` | 5.11 kB | 1.88 kB |
| `three-vendor.js` | 929.10 kB | 246.62 kB (diferido) |
| `index.css` | 81.24 kB | 18.76 kB |

---

## Decisiones de diseño

- **i18n sin librerías externas:** React Context + `localStorage` para evitar aumentar el bundle inicial. `i18next` y `react-i18next` (~30 kB gzip) se reservan para Sprint 7+ si el alcance de traducción crece.
- **Formulario en modo "pendiente":** cuando no hay endpoint ni email configurado, el botón principal copia el mensaje estructurado al portapapeles en lugar de simular un envío.
- **Footer agrega navegación completa:** mejora la accesibilidad y el SEO estructural de la página.
- **`document.lang` reactivo:** cambia entre `es` y `en` según el idioma seleccionado, cumpliendo WCAG 3.1.1.
