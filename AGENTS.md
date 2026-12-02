# AGENTS.md — David Cundar Portfolio

> Este archivo contiene las instrucciones del proyecto y convenciones generales
> para mantener consistencia en futuras sesiones de desarrollo.

## Proyecto

Portafolio web personal y profesional de **David Cundar** (Juan David Cundar Cundar).

## Stack tecnológico

| Categoría    | Tecnología                                     |
|-------------|------------------------------------------------|
| Framework   | React 19 + TypeScript (modo estricto)           |
| Bundler     | Vite 8                                          |
| Estilos     | Tailwind CSS 4 + CSS custom properties          |
| Animaciones | Motion for React (Framer Motion)                |
| Iconos      | Lucide React                                    |
| Linting     | ESLint 10 + typescript-eslint                   |
| Formato     | Prettier 3                                      |
| VCS         | Git                                             |

## Arquitectura

```
david-cundar-portfolio/
├── public/              # Archivos estáticos (favicon, imágenes, documentos)
│   ├── images/          # Fotografías y assets visuales
│   ├── projects/        # Capturas de pantalla de proyectos
│   └── documents/       # CV y documentos descargables
├── docs/                # Documentación del proyecto
│   ├── architecture.md  # Decisiones de arquitectura
│   ├── design-system.md # Sistema de diseño y tokens
│   ├── backlog.md       # Product Backlog
│   └── sprints/         # Documentación por sprint
├── src/
│   ├── assets/          # Assets procesados por el bundler
│   ├── components/
│   │   ├── layout/      # Header, Footer, navegación
│   │   ├── ui/          # Componentes reutilizables de UI
│   │   └── animations/  # Componentes de animación
│   ├── sections/        # Secciones completas de la página
│   ├── hooks/           # Custom hooks de React
│   ├── data/            # Datos estáticos y configuración centralizada
│   ├── types/           # Interfaces y tipos TypeScript
│   ├── utils/           # Funciones utilitarias
│   ├── styles/          # CSS global y tokens de diseño
│   ├── App.tsx          # Componente raíz
│   └── main.tsx         # Punto de entrada
├── AGENTS.md            # Este archivo
├── README.md            # Documentación pública del proyecto
└── package.json         # Dependencias y scripts
```

## Convenciones de código

### TypeScript
- Modo estricto habilitado (`strict: true`).
- `noUncheckedIndexedAccess: true` para seguridad de acceso.
- `exactOptionalPropertyTypes: true`.
- Sin `any` explícito; utilizar tipos concretos.

### React
- Componentes funcionales con `function` (no arrow functions de exportación).
- Props tipadas con interfaces dedicadas.
- Hooks personalizados en `src/hooks/`.
- HTML semántico (`section`, `nav`, `main`, `header`, `article`, etc.).

### CSS
- Tailwind CSS 4 con `@theme` para tokens de diseño.
- CSS personalizado en `src/styles/index.css` para componentes complejos.
- Variables CSS para valores reutilizables.
- Mobile-first no requerido; el diseño usa breakpoints descendentes.

### Nombres
- Archivos de componentes: PascalCase (`Header.tsx`).
- Archivos de hooks: camelCase con prefijo `use` (`useScrolled.ts`).
- Archivos de datos/utils: camelCase (`profile.ts`).
- Clases CSS: kebab-case (`hero-copy`, `resource-action`).

### Git
- Commits en inglés con prefijo convencional (`feat:`, `fix:`, `docs:`, `refactor:`).
- Mensajes descriptivos de una línea, opcionalmente con cuerpo.

## Paleta de colores (Design Tokens)

| Token          | Valor     | Uso                           |
|---------------|-----------|-------------------------------|
| `--color-night`     | `#080b14` | Fondo principal          |
| `--color-panel`     | `#101624` | Fondo de tarjetas        |
| `--color-electric`  | `#3b82f6` | Azul eléctrico (acentos) |
| `--color-violet`    | `#8b5cf6` | Violeta (marca)          |
| `--color-cyan`      | `#22d3ee` | Cian (acentos)           |
| `--color-ink`       | `#f8fafc` | Texto principal          |
| `--color-muted`     | `#94a3b8` | Texto secundario         |
| `--color-lavender`  | `#b9a9ff` | Lavanda (decorativo)     |

## Tipografías

| Uso            | Familia                | Fallback              |
|---------------|------------------------|-----------------------|
| Títulos       | Space Grotesk Variable | Segoe UI, sans-serif  |
| Texto general | Inter Variable         | Segoe UI, sans-serif  |
| Código        | JetBrains Mono Variable| Consolas, monospace   |

## Accesibilidad

- Respetar `prefers-reduced-motion` (Motion + CSS).
- Skip link al inicio del documento.
- `aria-label` en navegación y listas significativas.
- `aria-current` para indicar sección activa.
- `aria-disabled` + `title` para elementos pendientes.
- Contraste WCAG AA mínimo.
- Focus visible en todos los elementos interactivos.
- Elementos pendientes: identificados como tal, nunca simulados.

## Datos personales

Los datos personales están centralizados en `src/data/profile.ts`.

**Reglas estrictas:**
- NO inventar experiencia laboral, certificaciones, estadísticas ni logros.
- NO crear direcciones de correo, perfiles sociales ni fotografías ficticias.
- NO simular descargas ni enlaces a recursos que no existen.
- Los campos `null` indican recursos pendientes de publicación por David.
- Los botones deshabilitados muestran un texto que indica su estado pendiente.

## Sprints

| Sprint | Contenido                                 | Estado        |
|--------|-------------------------------------------|---------------|
| 1      | Arquitectura, identidad visual y Hero     | ✅ Completado |
| 2      | Presentación personal, educación, skills  | ✅ Completado |
| 3      | Portafolio interactivo de proyectos       | ✅ Completado |
| 4      | Experiencia profesional y ciberseguridad  | ✅ Completado |
| 5      | Animaciones avanzadas y 3D               | ✅ Completado |
| 6      | Contacto, CV e internacionalización      | ✅ Completado |
| 7      | Pruebas, rendimiento, accesibilidad, SEO | ✅ Completado |
| 8      | Optimización final y preparación         | ✅ Listo (publicación pendiente) |

**No avanzar al siguiente sprint sin autorización del propietario.**
