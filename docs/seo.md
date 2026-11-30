# Estrategia SEO — David Cundar Portfolio

> Configuración implementada en el **Sprint 7** para visibilidad ante reclutadores técnicos, clientes freelance y motores de búsqueda.

---

## 1. Metadatos Principales (`index.html` y `LanguageContext.tsx`)

- **Título principal (ES):** `David Cundar | Desarrollador de Software y Estudiante de Ingeniería de Sistemas`
- **Título en inglés (EN):** `David Cundar | Software Developer & Systems Engineering Student`
- **Descripción (ES):** `Portafolio profesional de Juan David Cundar Cundar (David Cundar). Estudiante de séptimo semestre de Ingeniería de Sistemas en la Universidad de Nariño. Disponible para proyectos freelance y trabajo remoto.`
- **Favicon:** `/dc.svg` (monograma DC en identidad Deep Space).
- **Actualización dinámica al cambiar idioma:** `LanguageContext.tsx` actualiza `document.documentElement.lang`, `document.title` y `<meta name="description">`.

---

## 2. Open Graph, Twitter Cards e Imagen Social

- **Imagen Open Graph:** `public/og-image.svg` (`1200 × 630 px`), diseñada con identidad Deep Space (`#080b14`), acentos violeta (`#8b5cf6`) y azul eléctrico (`#3b82f6`), logotipo DC, título profesional, tecnologías principales y enlaces verificados de GitHub.
- **Propiedades configuradas:** `og:type="profile"`, `og:title`, `og:description`, `og:image`, `og:image:width`, `og:image:height`, `og:locale="es_CO"`, `og:locale:alternate="en_US"`, `twitter:card="summary_large_image"`.
- **Nota para redes sociales:** algunas plataformas (como LinkedIn o WhatsApp) prefieren formato raster PNG/WebP sobre SVG para la previsualización de `og:image`. En el **Sprint 8**, antes o inmediatamente después del despliegue, se recomienda exportar una copia `public/og-image.png` y actualizar las etiquetas `og:image` / `twitter:image` con la URL absoluta HTTPS del dominio definitivo.

---

## 3. Datos Estructurados JSON-LD (`schema.org`)

Se implementó un bloque `<script type="application/ld+json">` de tipo `ProfilePage` con `mainEntity` de tipo `Person`, incluyendo únicamente datos verificables:

- `name`: `Juan David Cundar Cundar`
- `alternateName`: `David Cundar`
- `jobTitle`: `Software Developer`
- `alumniOf`: `Universidad de Nariño` (Pasto, Nariño, CO)
- `email`: `davidcundar294@gmail.com`
- `sameAs`: `https://github.com/juancundar0-bit`, `https://github.com/ccdavid2004`
- `knowsAbout`: stack técnico real del portafolio
- `knowsLanguage`: `Spanish`, `English`

No se incluyeron propiedades ficticias, premios ni perfiles de LinkedIn inexistentes.

---

## 4. `robots.txt`, `sitemap.xml` y Estrategia Multiidioma

- `public/robots.txt`: permite el rastreo general (`Allow: /`, `Disallow: /src/`) y deja comentado el enlace `Sitemap:` hasta confirmar la URL definitiva en Sprint 8.
- `public/sitemap.xml`: plantilla XML lista sin URLs falsas ni dominios inexistentes.
- **Limitación conocida de SPA bilingüe (ES/EN):** el cambio de idioma se realiza en el cliente vía React (`LanguageContext`), por lo que los rastreadores sin ejecución completa de JavaScript indexarán principalmente la versión base en español.
  - **Estrategia recomendada para Sprint 8 (sin migrar de framework):** si se requiere indexación independiente en inglés, se puede añadir un parámetro/ruta (`/en` o `?lang=en`) con prerenderizado estático en build (`vite-plugin-ssg` o script post-build con Playwright) junto con etiquetas `<link rel="alternate" hreflang="es" ...>` y `<link rel="canonical" ...>`.

---

## 5. Checklist Pendiente para Sprint 8 (Dominio Público)

1. Completar `<link rel="canonical" href="https://[DOMINIO]/">` en `index.html`.
2. Completar `<meta property="og:url" content="https://[DOMINIO]/">` y URLs absolutas en `og:image` y `twitter:image`.
3. Añadir `url` en el bloque JSON-LD `Person`.
4. Activar la línea `Sitemap: https://[DOMINIO]/sitemap.xml` en `public/robots.txt` y completar `<url><loc>...</loc></url>` en `public/sitemap.xml`.
