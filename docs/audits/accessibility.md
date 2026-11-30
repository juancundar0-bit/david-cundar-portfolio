# Auditoría de Accesibilidad (WCAG 2.2 AA) — David Cundar Portfolio

> Auditoría automatizada y verificación funcional ejecutada en el **Sprint 7** usando `@axe-core/playwright` y pruebas en Chromium.

---

## 1. Resultados de Escaneo Automatizado (`@axe-core/playwright`)

- **Etiquetas evaluadas:** `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`.
- **Página evaluada:** Ruta principal completa en escritorio (`1440 × 900`).
- **Violaciones detectadas:** **`0` violaciones**.

> **Nota metodológica:** Cero violaciones en Axe-core no sustituye la revisión humana completa de lectura de pantalla, orden cognitivo o zoom extremo; las verificaciones manuales pendientes quedan documentadas en la sección 3.

---

## 2. Controles de Accesibilidad Verificados

- **Skip link:** Enlace inicial `"Saltar al contenido"` / `"Skip to main content"` apuntando a `<main id="contenido" tabIndex={-1}>`.
- **Navegación y menú móvil:** Atributos `aria-label`, `aria-current`, `aria-expanded`, y cierre mediante teclado (`Escape`).
- **Estudios de caso (Modales):** Rol `dialog`, cierre con tecla `Escape` y botón accesible de cierre.
- **Filtros interactivos (`Skills` y `Projects`):** Estado `aria-pressed` actualizado al seleccionar categorías.
- **Formularios (`ContactForm`):** Etiquetas `<label htmlFor>`, `aria-invalid`, `aria-describedby` en mensajes de error y `role="alert"`.
- **Movimiento reducido (`prefers-reduced-motion`):**
  - En `App.tsx`: `<MotionConfig reducedMotion="user">`.
  - En `OrbitalExplorer.tsx`: bajo `prefers-reduced-motion: reduce`, desactiva automáticamente WebGL 3D (`data-mode="2d"`) y pausa la animación (`data-paused="true"`).
- **Enlaces y botones de contacto:**
  - Enlaces reales `mailto:davidcundar294@gmail.com` y `https://wa.me/573187829660?...`.
  - Botón accesible con `aria-label` para copiar el correo electrónico al portapapeles.
  - Se ocultó LinkedIn mientras no exista perfil real para evitar controles deshabilitados innecesarios.
- **Responsive sin desbordamiento:** Verificado en `320`, `375`, `390`, `768`, `1024`, `1440` y `1920 px` en español e inglés.

---

## 3. Verificaciones que Requieren Revisión Humana (Sprint 8)

1. Prueba manual completa con lector de pantalla (NVDA en Windows o VoiceOver en macOS).
2. Recorrido completo con teclado (`Tab` / `Shift+Tab`) en el navegador real con zoom al `200%`.
3. Validación visual de contraste sobre transparencias y gradientes en monitores con distinto brillo.
