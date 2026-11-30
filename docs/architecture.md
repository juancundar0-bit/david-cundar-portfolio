# Decisiones de Arquitectura — David Cundar Portfolio

## 1. Principios Arquitectónicos

1. **Separación de Responsabilidades**:
   - `src/data/`: Fuente única de la verdad para datos de perfil y configuración. Ningún componente quema cadenas de perfil directamente.
   - `src/types/`: Definición estricta de interfaces (`ProfileData`, `SectionLink`, `Interest`, etc.).
   - `src/components/`: Componentes UI atómicos, animaciones reutilizables y layouts.
   - `src/sections/`: Secciones de landing page que componen los elementos de alto nivel.
   - `src/hooks/`: Lógica reactiva desacoplada del DOM (scroll, detección de sección activa, preferencias de movimiento).

2. **Tipado Estricto de TypeScript**:
   - `strict: true`
   - `noUncheckedIndexedAccess: true`
   - `exactOptionalPropertyTypes: true`
   - `verbatimModuleSyntax: true`
   - Sin tipos `any`.

3. **Estrategia de Animaciones y Rendimiento**:
   - Uso de `LazyMotion` con `domAnimation` estricto en `App.tsx` para optimizar el bundle JS inicial evitando importar el bundle completo de Framer Motion.
   - Soporte total de `MotionConfig reducedMotion="user"` y `prefers-reduced-motion: reduce` en CSS.
   - Elemento visual distintivo con Canvas 2D interactivo (`OrbitalExplorer`) optimizado con `ResizeObserver` y soporte de pausa manual.
   - Fondo ambiental de partículas flotantes animadas con `requestAnimationFrame` que se desactiva instantáneamente si el usuario prefiere movimiento reducido.

4. **Integridad y Honestidad en Datos**:
   - Los datos personales provienen del estudiante real: Juan David Cundar Cundar.
   - No se implementan enlaces rotos ni botones que descarguen archivos falsos. Si un recurso (CV, Proyecto, Perfil Social) no está publicado, el botón queda deshabilitado con `aria-describedby` y título explicativo para el usuario y lector de pantalla.

5. **CSS y Tokens de Diseño**:
   - Uso de Tailwind CSS v4 con `@theme` en `src/styles/index.css`.
   - Compatibilidad completa con variables CSS locales para garantizar diseño consistente y escalable.
