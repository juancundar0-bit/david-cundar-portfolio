# Checklist de Preparación para Producción (Sprint 7 → Sprint 8)

> Verificación previa al despliegue en **Vercel**. Este portafolio **aún no ha sido publicado** ni en GitHub remoto ni en Vercel (reservado para Sprint 8 con autorización).

---

## 1. Compilación, Código y Pruebas

- [x] `npm run typecheck` (`tsc --noEmit`) — 0 errores
- [x] `npm run lint` (`eslint . --max-warnings 0`) — 0 advertencias
- [x] `npm run test` (`Vitest`) — 4 archivos, 10 pruebas pasando
- [x] `npm run test:e2e` (`Playwright` + `Axe-core`) — 5 pruebas pasando, 0 violaciones WCAG 2.2 AA
- [x] `npm run build` (`vite build`) — compilación exitosa

## 2. Datos Personales, Contacto y CV

- [x] Séptimo semestre (`7.º`) actualizado en `profile.ts`, `education.ts`, `experience.ts`, `es.ts` y `en.ts`
- [x] Correo real `davidcundar294@gmail.com` activo en Hero, Contacto, Footer y CV
- [x] Botón accesible para copiar correo al portapapeles
- [x] WhatsApp `+573187829660` activo en ES y EN con mensaje codificado
- [x] LinkedIn oculto al no existir perfil real
- [x] `ContactForm` identificado claramente como compositor de mensaje (sin envío simulado)
- [x] Borradores finales de CV generados en `public/documents/David-Cundar-CV-ES.pdf` y `public/documents/David-Cundar-CV-EN.pdf`

## 3. SEO, Seguridad y Configuración Vercel

- [x] `index.html` con título, meta description, Open Graph, Twitter Cards y JSON-LD (`ProfilePage` / `Person`)
- [x] Imagen Open Graph `public/og-image.svg` (`1200 × 630 px`)
- [x] `public/robots.txt` y `public/sitemap.xml` preparados sin URLs ficticias
- [x] `vercel.json` con cabeceras `CSP`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` y `Cache-Control`
- [x] `npm audit` ejecutado: 0 vulnerabilidades encontradas
- [x] `.gitignore` limpio sin `.env`, secretos ni artefactos temporales en `public/`

## 4. Estado Sprint 8 (Listo para revisión y aprobación final)

- [x] Fotografía profesional optimizada a WebP (`public/images/david-cundar-profile.webp`, 900×900, EXIF limpio) e integrada en `AboutBento`
- [x] Imagen Open Graph exportada a PNG (`public/og-image.png`, 1200×630) y enlazada en `index.html`
- [x] Formulario de contacto mejorado con 3 acciones: correo (`mailto:`), WhatsApp (`wa.me`) y copiar al portapapeles
- [x] Reordenamiento de secciones (`Inicio → Sobre mí → Proyectos → Habilidades → Formación → Experiencia → Ciberseguridad → Contacto`)
- [x] Visibilidad de proyectos tipada (`visible?: boolean`): 4 visibles, 4 ocultos temporalmente
- [x] Workflow GitHub Actions configurado en `.github/workflows/ci.yml`
- [ ] Aprobación final del propietario sobre diseño, fotografía, CV PDFs y proyectos seleccionados
- [ ] Ejecutar `git push` a `https://github.com/juancundar0-bit/david-cundar-portfolio` y desplegar en Vercel (`davidcundar.vercel.app`)
- [ ] Completar URL canónica, `og:url`, `robots.txt` (`Sitemap:`) y `sitemap.xml` con el dominio definitivo tras el despliegue
