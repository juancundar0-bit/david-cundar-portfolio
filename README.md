# David Cundar — Portafolio Profesional

> Portafolio web personal y profesional de **David Cundar** (Juan David Cundar Cundar), estudiante de séptimo semestre de Ingeniería de Sistemas en la Universidad de Nariño (Colombia), enfocado en Desarrollo Web, Aplicaciones Móviles y Ciberseguridad.

Diseñado con un enfoque moderno, minimalista y de alta ingeniería, orientado a proyectos freelance y trabajo remoto en Latinoamérica y equipos internacionales.

---

## 🚀 Tecnologías

- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **Bundler & Tooling**: [Vite 8](https://vite.dev/)
- **Estilos & Tokens**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animaciones**: [Motion for React](https://motion.dev/)
- **Iconografía**: [Lucide React](https://lucide.dev/)
- **Tipografías**: Space Grotesk Variable, Inter Variable, JetBrains Mono Variable (`@fontsource-variable`)
- **Calidad de Código**: ESLint 10, Prettier 3

---

## 🏛 Arquitectura del Proyecto

```text
david-cundar-portfolio/
├── public/              # Archivos estáticos
│   ├── dc.svg           # Isotipo oficial de la marca DC
│   ├── images/          # Fotografías y recursos visuales futuros
│   ├── projects/        # Capturas de pantalla de proyectos
│   └── documents/       # CV descargable y certificaciones
├── docs/                # Documentación del proyecto
│   ├── architecture.md  # Decisiones de arquitectura técnica
│   ├── design-system.md # Tokens y sistema de diseño visual
│   ├── backlog.md       # Product Backlog y planificación Scrum
│   └── sprints/         # Registro de avances por Sprint
├── src/
│   ├── assets/          # Assets procesados por bundler
│   ├── components/      # Componentes modulares
│   │   ├── animations/  # Reveal, TextReveal, AmbientBackground
│   │   ├── layout/      # Header responsivo con detección de scroll y sección
│   │   ├── orbit/       # Elemento visual interactivo en Canvas (Orbital Explorer)
│   │   └── ui/          # ResourceAction, SocialLinks, ScrollIndicator
│   ├── sections/        # Secciones completas de la página (Hero, ProfileStrip)
│   ├── hooks/           # useScrolled, useActiveSection, useReducedMotionPreference
│   ├── data/            # profile.ts (información verídica y centralizada)
│   ├── types/           # Interfaces estrictas de TypeScript
│   ├── styles/          # index.css con tokens CSS y directivas Tailwind
│   ├── App.tsx          # Componente raíz con LazyMotion y accesibilidad
│   └── main.tsx         # Punto de entrada
├── AGENTS.md            # Convenciones y reglas del equipo de agentes
└── README.md
```

---

## 📦 Instalación y Ejecución Local

### Prerrequisitos
- Node.js >= 20 (recomendado >= 24)
- npm >= 10

### Pasos

1. Clonar el repositorio o abrir el directorio del proyecto:
   ```bash
   cd david-cundar-portfolio
   ```

2. Instalar dependencias:
   ```bash
   npm install
   ```

3. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```

4. Verificaciones de calidad:
   ```bash
   # Comprobación de tipos TypeScript
   npm run typecheck

   # Análisis de código con ESLint
   npm run lint

   # Pruebas unitarias (Vitest) y E2E (Playwright + Axe-core)
   npm run test
   npm run test:e2e

   # Compilación para producción
   npm run build

   # Previsualizar build de producción
   npm run preview
   ```

---

## ♿ Accesibilidad y Rendimiento

- Cumplimiento de **WCAG AA** en contraste cromático.
- Soporte estricto para **`prefers-reduced-motion`** (tanto en Motion como en CSS y Canvas).
- Navegación por teclado completa con `skip-link` y estados de enfoque `:focus-visible`.
- Canvas con densidad adaptativa (`devicePixelRatio`) y controles de pausa/reanudación interactivos.
- Cero funcionalidades ficticias: elementos pendientes de sprints futuros identificados explícitamente con `aria-disabled="true"` y mensajes explicativos.

---

## 🗺 Hoja de Ruta (Sprints)

- **Sprint 1**: Arquitectura, identidad visual y Hero animado (✅ Completado)
- **Sprint 2**: Presentación personal, educación y habilidades (✅ Completado)
- **Sprint 3**: Portafolio interactivo de proyectos y estudios de caso (✅ Completado)
- **Sprint 4**: Experiencia, trayectoria profesional y ciberseguridad (✅ Completado)
- **Sprint 5**: Experiencia visual premium, animaciones avanzadas y 3D (Three.js / R3F) (✅ Completado)
- **Sprint 6**: Contacto, CV e internacionalización (✅ Completado)
- **Sprint 7**: Pruebas, rendimiento, accesibilidad y SEO (✅ Completado)
- **Sprint 8**: Publicación en producción (GitHub / Vercel) (⏳ Pendiente)

---

## 👤 Autor

**Juan David Cundar Cundar (David Cundar)**  
Estudiante de Ingeniería de Sistemas — Universidad de Nariño, Colombia.
