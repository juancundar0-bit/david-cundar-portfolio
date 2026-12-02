# David Cundar — Portafolio Profesional Interactivo 3D

Portafolio web personal y profesional de **Juan David Cundar Cundar (David Cundar)**, estudiante de séptimo semestre de Ingeniería de Sistemas en la Universidad de Nariño (Colombia).

![Vista principal del portafolio](docs/screenshots/sprint-8/01-hero-desktop-es.png)

## Características principales

- **Bilingüe (ES / EN):** internacionalización completa en español e inglés con persistencia en `localStorage`.
- **Experiencia 3D bajo demanda:** esfera digital interactiva en Three.js / React Three Fiber con fallback ligero en Canvas 2D y soporte para `prefers-reduced-motion`.
- **Catálogo de proyectos con estudios de caso:** filtros por categoría, tarjetas interactivas y modales accesibles con detalle técnico, arquitectura y enlaces verificados.
- **Habilidades y formación:** constelación tecnológica interactiva y pilares académicos de Ingeniería de Sistemas.
- **Ciberseguridad y trayectoria:** flujo metodológico de seguridad defensiva en entornos controlados y experiencia transferible.
- **Contacto multicanal sin backend:** validación de formulario con apertura directa en correo (`mailto:`), WhatsApp o copia al portapapeles, más descarga de CV en formato ATS (ES/EN).

## Stack tecnológico

- **Frontend:** React 19, TypeScript (modo estricto), Vite 8, Tailwind CSS 4
- **Animación y 3D:** Motion for React, Lucide React, Three.js, React Three Fiber
- **Calidad y pruebas:** ESLint 10, Prettier 3, Vitest 4, Testing Library, Playwright, Axe-core, Lighthouse

## Arquitectura

```text
david-cundar-portfolio/
├── .github/workflows/ci.yml   # Pipeline CI (typecheck, lint, test, build)
├── docs/                      # Arquitectura, diseño, auditorías, sprints y capturas
├── e2e/                       # Pruebas E2E, responsive y accesibilidad (Playwright + Axe)
├── public/                    # Assets públicos, fotografía WebP, og-image.png y CV PDF
├── src/
│   ├── components/            # Componentes UI, layout, animaciones, órbita 2D/3D y modales
│   ├── cv/                    # Plantillas HTML editables para CV ATS (ES/EN)
│   ├── data/                  # Datos tipados centralizados (profile, projects, skills, etc.)
│   ├── hooks/                 # Custom hooks (viewport, scroll, WebGL, visibilidad)
│   ├── i18n/                  # Diccionarios y contexto de idioma ES/EN
│   ├── sections/              # Secciones principales de la página
│   ├── styles/                # Tokens Deep Space y estilos globales
│   ├── test/                  # Pruebas unitarias y de componentes (Vitest)
│   └── types/                 # Interfaces TypeScript estrictas
└── vercel.json                # Cabeceras de seguridad (CSP, HSTS/XFO) y caché
```

## Instalación y desarrollo local

```bash
npm ci
npm run dev
```

## Pruebas y verificación

```bash
npm run typecheck   # Verificación estricta de TypeScript
npm run lint        # ESLint (--max-warnings 0)
npm run test        # Pruebas unitarias y de componentes (Vitest)
npm run test:e2e    # Pruebas E2E, responsive y WCAG 2.2 AA (Playwright + Axe-core)
npm run build       # Compilación de producción en dist/
```

## Accesibilidad y rendimiento

- **Accesibilidad:** 0 violaciones WCAG 2.2 AA en Axe-core; Lighthouse Accessibility `100/100` en Desktop y Mobile; skip link, navegación por teclado y retorno de foco en modales.
- **Rendimiento:** code splitting por sección, `three-vendor` aislado y cargado bajo demanda, imagen de perfil en WebP (`900×900`) y `content-visibility: auto` en secciones secundarias. Resultados detallados en [`docs/performance.md`](docs/performance.md).

## Despliegue

- Preparado para **GitHub** (`juancundar0-bit/david-cundar-portfolio`) y **Vercel** (`davidcundar.vercel.app`, sujeto a disponibilidad).
- Estado actual: **listo para revisión y aprobación del propietario** antes de publicar (ver [`docs/deployment.md`](docs/deployment.md) y [`docs/release-checklist.md`](docs/release-checklist.md)).
