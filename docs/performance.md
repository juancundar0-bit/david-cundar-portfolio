# Registro de Rendimiento y Optimización — David Cundar Portfolio

> Comparativa técnica real medida antes y después del **Sprint 5** (compilación con `vite v8.4.0` y pruebas en Chromium headless).

---

## 1. Comparativa de Bundle (Línea Base vs. Sprint 5)

| Métrica de Build | Línea Base (Sprint 4) | Sprint 5 (Actual) | Diferencia |
|---|---|---|---|
| **JavaScript inicial (`index.js`)** | `464.45 kB` (`144.94 kB` gzip) | `473.76 kB` (`148.38 kB` gzip) | `+9.31 kB` (`+3.44 kB` gzip / `+2.4%`) |
| **CSS (`index.css`)** | `66.80 kB` (`16.14 kB` gzip) | `71.82 kB` (`17.05 kB` gzip) | `+5.02 kB` (`+0.91 kB` gzip) |
| **Chunk diferido `OrbitalScene.js`** | N/A | `5.11 kB` (`1.88 kB` gzip) | Cargado bajo demanda (`React.lazy`) |
| **Chunk diferido `three-vendor.js`** | N/A | `929.10 kB` (`246.62 kB` gzip) | Aislado de la ruta crítica inicial |
| **Runtime auxiliar (`rolldown-runtime.js`)** | N/A | `0.77 kB` (`0.44 kB` gzip) | — |

**Presupuesto inicial de JS (`< 170 kB` gzip):** ✅ **Cumplido** (`148.38 kB` gzip).

---

## 2. Dependencias Agregadas

- `three` (motor WebGL procedural)
- `@react-three/fiber` v9 (integración declarativa compatible con React 19)
- `@types/three` (devDependency para tipado estricto en TypeScript)

> **Decisión técnica:** No se instaló `@react-three/drei`, `gsap` ni `lenis` para evitar duplicar librerías de animación (Motion ya cubre transiciones y scroll) y evitar peso adicional en el chunk 3D. Todas las geometrías 3D (esfera Fibonacci, malla de meridianos, campo estelar, anillos toroidales y nodos) son procedurales.

---

## 3. Estrategia de Carga Diferida y Fallback

1. **Diferimiento post-LCP (`OrbitalExplorer.tsx`):**
   - El Hero y su texto principal se renderizan inmediatamente con el explorador orbital 2D en Canvas (`SceneFallback2D`) mientras `OrbitalScene` se carga de forma asíncrona con `React.lazy` + `Suspense` tras el primer pintado (`setTimeout(90ms)`).
2. **Code Splitting (`vite.config.ts`):**
   - `three` y `@react-three/fiber` se agrupan en el chunk `three-vendor`, evitando bloquear la descarga inicial de `index.js`.
3. **Fallback Automático a Canvas 2D:**
   - Se activa automáticamente si `useWebGLSupport()` detecta ausencia de WebGL (`--disable-webgl`), si `prefers-reduced-motion` está activo, si ocurre un error de inicialización (`ThreeErrorBoundary`) o si se dispara `webglcontextlost`.
4. **Control de Recursos y Calidad (`usePerformanceTier.ts`):**
   - Ajuste dinámico de `dpr` (`[1, 1]` a `[1, 2]`), cantidad de partículas (`160` a `460`), estrellas (`90` a `240`) y segmentos según `hardwareConcurrency`, `deviceMemory`, ancho de pantalla y `prefers-reduced-motion`.
   - Pausa automática cuando el componente sale del viewport (`useInViewport`), cuando la pestaña pasa a segundo plano (`usePageVisibility`) o mediante el botón manual de pausa.
   - Liberación explícita de `BufferGeometry`, `SphereGeometry` y `TorusGeometry` con `.dispose()` al desmontar.

---

## 4. Mediciones en Laboratorio (Playwright / Chromium Headless)

- **CLS (Cumulative Layout Shift) medido en laboratorio:** `0` (`LAB_CLS=0`).
- **Errores de consola y página:** `0` tanto en modo 3D como en fallback 2D sin WebGL.
- **Limitaciones conocidas:**
  - En entornos headless con renderizado por software (SwiftShader), la inicialización del primer frame WebGL es más lenta que en GPU dedicada; el fallback 2D cubre ese instante inicial.
  - No se pudo generar grabación `.webm` automática porque el entorno local no tiene instalado el binario `ffmpeg` de Playwright.
  - Los objetivos orientativos de LCP (`<= 2.5s`) e INP (`<= 200ms`) deben validarse posteriormente con Lighthouse sobre despliegue real (Sprint 7/8).

---

## 5. Resultados Sprint 7 (Lighthouse, Code Splitting y Móvil)

- **Chunk inicial (`index.js`):** `509.89 kB` (`159.24 kB` gzip) — por debajo del presupuesto de `170 kB` gzip.
- **Nuevo chunk diferido (`ProjectDetails.js`):** `8.57 kB` (`2.32 kB` gzip) cargado bajo demanda al abrir un estudio de caso.
- **Optimización Three.js:** En pantallas móviles (`< 768px`) se prioriza automáticamente el fallback Canvas 2D ligero; en escritorio (`>= 768px`) la escena 3D se difiere `1.8s` + `requestIdleCallback`.
- **Resultados Lighthouse en laboratorio (`docs/audits/lighthouse/`):**
  - Desktop: `Performance 66` (`FCP 0.3s`, `LCP 1.1s`, `CLS 0.051`, `TBT 1,070ms`), `Accessibility 100`, `Best Practices 100`, `SEO 100`.
  - Móvil: `Performance 54` (`FCP 1.8s`, `LCP 4.4s`, `CLS 0`, `TBT 2,590ms`), `Accessibility 97`, `Best Practices 100`, `SEO 100`.
