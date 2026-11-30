# Sistema de Diseño y Tokens — David Cundar Portfolio

## 1. Identidad Visual de Marca

- **Marca Personal**: David Cundar
- **Isotipo / Logotipo**: `DC` (geometría tecnológica moderna en SVG)
- **Tono Visual**: Premium, tecnológico, sobrio, futurista y minimalista. Inspirado en referentes de alta calidad visual como Linear, Vercel y proyectos reconocidos en Awwwards.

## 2. Tokens de Color

| Token CSS | Valor Hex | Uso Principal |
|---|---|---|
| `--color-night` | `#080b14` | Fondo principal de la aplicación |
| `--color-panel` | `#101624` | Fondo secundario de paneles y tarjetas |
| `--color-electric` | `#3b82f6` | Azul eléctrico para acentos y degradados |
| `--color-violet` | `#8b5cf6` | Violeta primario para botones y marca |
| `--color-cyan` | `#22d3ee` | Cian para detalles tecnológicos |
| `--color-ink` | `#f8fafc` | Color del texto principal de alta jerarquía |
| `--color-muted` | `#94a3b8` | Texto secundario y etiquetas |
| `--color-lavender` | `#b9a9ff` | Destacados sutiles y textos decorativos |
| `--color-rule` | `#25283b` | Divisores y bordes de paneles |

## 3. Tipografía

Integradas mediante paquetes variables `@fontsource-variable`:

- **Display / Títulos**: `Space Grotesk Variable` (Fallback: `Segoe UI, sans-serif`)
  - Uso: H1, títulos de sección, nombres destacados.
- **Body / Interfaz**: `Inter Variable` (Fallback: `Segoe UI, sans-serif`)
  - Uso: Párrafos de introducción, botones, enlaces de navegación.
- **Mono / Código / Datos**: `JetBrains Mono Variable` (Fallback: `Consolas, monospace`)
  - Uso: Badges de disponibilidad, tags de especialidad, coordenadas y datos del explorador orbital.

## 4. Breakpoints y Layout

- **Shell / Contenedor**: `width: min(calc(100% - 2 * var(--gutter)), 1550px); margin-inline: auto;`
- **Breakpoints**:
  - `Desktop Ultra-Wide`: `>= 1700px`
  - `Desktop Estándar`: `1100px - 1699px`
  - `Tablet / Laptop Pequeña`: `851px - 1099px` (header colapsable a menú drawer)
  - `Tablet Vertical / Móvil Grande`: `561px - 850px` (Hero apilado a 1 columna)
  - `Móvil Compacto`: `<= 560px` (hasta 375px)

## 5. Accesibilidad

- Contraste superior a 4.5:1 para texto normal y 3:1 para texto grande (WCAG AA).
- Soporte `prefers-reduced-motion` completo en CSS y componentes React.
- Foco visible accesible `:focus-visible` con anillo resaltado (`#bfd9ff`).

## 6. Motion, Microinteracciones y Escena 3D (Sprint 5)

- **Escena 3D (`OrbitalScene`)**: Geometrías procedurales en tonos azul (`#3b82f6`), violeta (`#8b5cf6`) y cian (`#38bdf8`), respuesta moderada al cursor y `touch-action: pan-y` en móviles, con fallback inmediato a Canvas 2D.
- **Microinteracciones**: Inclinación 3D sutil (`maxTilt <= 4deg`) e iluminación radial reactiva únicamente en puntero fino (`pointer: fine`), barra de progreso superior (`2px`) e indicador animado de sección activa en Header.
