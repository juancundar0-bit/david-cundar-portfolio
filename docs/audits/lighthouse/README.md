# Auditoría de Rendimiento con Lighthouse — Sprint 7

> Mediciones reales de laboratorio ejecutadas en Chrome Headless contra `npm run preview` (`http://127.0.0.1:4173/`).
> **Nota metodológica:** Las métricas de Lighthouse corresponden a **entorno de laboratorio simulado** (throttling de CPU/red en móvil y renderizado headless), no a métricas reales de usuarios (CrUX). El **TBT** (Total Blocking Time) es un proxy de laboratorio y no equivale directamente al **INP** de campo.

---

## 1. Resultados Registrados

### Escritorio (`--preset=desktop`)

| Métrica | Medición inicial (`desktop-run1`) | Post-ajuste (`desktop-after`) | Objetivo |
|---|---|---|---|
| **Performance** | `74` | `66` | `>= 90` |
| **Accessibility** | `100` | `100` | `100` |
| **Best Practices** | `100` | `100` | `100` |
| **SEO** | `100` | `100` | `100` |
| **FCP** | `0.3 s` | `0.3 s` | `<= 1.8 s` |
| **LCP** | `1.0 s` | `1.1 s` | `<= 2.5 s` |
| **CLS** | `0.051` | `0.051` | `<= 0.1` |
| **TBT** | `590 ms` | `1,070 ms` | `<= 200 ms` |
| **Speed Index** | `1.3 s` | `1.8 s` | — |
| **Bootup Time (JS)** | `0.7 s` | `1.0 s` | — |
| **Peso total transferido** | `528 KiB` | `529 KiB` | — |

### Móvil (Emulación móvil + throttling 4x CPU)

| Métrica | Medición inicial (`mobile-run1`) | Post-ajuste (`mobile-after`) | Objetivo |
|---|---|---|---|
| **Performance** | `49` | `54` | `>= 90` |
| **Accessibility** | `97` | `97` | `100` |
| **Best Practices** | `100` | `100` | `100` |
| **SEO** | `100` | `100` | `100` |
| **FCP** | `2.6 s` | `1.8 s` | `<= 1.8 s` |
| **LCP** | `4.7 s` | `4.4 s` | `<= 2.5 s` |
| **CLS** | `0` | `0` | `<= 0.1` |
| **TBT** | `2,640 ms` | `2,590 ms` | `<= 200 ms` |
| **Speed Index** | `3.7 s` | `3.3 s` | — |
| **Bootup Time (JS)** | `2.3 s` | `1.8 s` | — |
| **Peso total transferido** | `528 KiB` | `526 KiB` | — |

---

## 2. Diagnóstico de Limitaciones y Causas

1. **TBT en escritorio y móvil:**
   - En `mobile-run1`, `three-vendor` representó `1,523 ms` de scripting. Tras priorizar Canvas 2D en `< 768px` (`OrbitalExplorer.tsx`), `FCP` bajó de `2.6s` a `1.8s` y `bootupTime` de `2.3s` a `1.8s`.
   - El TBT restante proviene de la hidratación síncrona de las 9 secciones en `App.tsx`, `Motion` (`domAnimation`) y el costo de `vite preview` sin compresión Brotli/HTTP2 de borde (a diferencia de Vercel en producción).
   - En escritorio, el diferimiento de `1.8s` para `three-vendor` sigue cayendo dentro de la ventana de observación de TBT de Lighthouse (5s), y SwiftShader (WebGL por software en headless) incrementa el tiempo de compilación de shaders.
2. **Accessibility `97` en móvil:**
   - La auditoría `target-size` detectó nodos cercanos en `.constellation-canvas` en vista móvil estrecha (`360px`), a pesar de ampliar la altura a `440px`. En `@axe-core/playwright` (`1440px`), las violaciones son `0`.

---

## 3. Archivos Originales Guardados

- `docs/audits/lighthouse/desktop-run1.report.json` y `.html`
- `docs/audits/lighthouse/mobile-run1.report.json` y `.html`
- `docs/audits/lighthouse/desktop-after.report.json` y `.html`
- `docs/audits/lighthouse/mobile-after.report.json` y `.html`
