# Estrategia de Pruebas Automatizadas — David Cundar Portfolio

> Documentación de pruebas unitarias, de componentes, accesibilidad e integración end-to-end (actualizada en el **Sprint 7**).

---

## 1. Stack de Pruebas

| Capa | Herramienta | Propósito |
|---|---|---|
| **Tipado estático** | `tsc --noEmit` | Validación estricta de TypeScript (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`). |
| **Calidad de código** | `eslint . --max-warnings 0` | Reglas de React Hooks, TypeScript ESLint y cero advertencias. |
| **Pruebas unitarias y de componentes** | `Vitest 4` + `React Testing Library` + `jsdom` | Validación de datos de perfil, contexto de idioma (`localStorage`), validaciones de formulario y filtros interactivos. |
| **Pruebas E2E, accesibilidad y responsive** | `Playwright` + `@axe-core/playwright` | Flujos reales en navegador Chromium, auditoría WCAG 2.2 AA, fallback 2D con `prefers-reduced-motion` y verificación sin desbordamientos en 7 anchos de pantalla. |

---

## 2. Comandos Disponibles

```powershell
# Verificación de tipos
npm run typecheck

# Linter (0 advertencias permitidas)
npm run lint

# Pruebas unitarias y de componentes (Vitest)
npm run test

# Modo observación de Vitest
npm run test:watch

# Pruebas end-to-end, responsive y Axe-core (Playwright sobre npm run preview)
npm run test:e2e

# Compilación de producción
npm run build
```

---

## 3. Cobertura Funcional Validada

### Pruebas Unitarias y de Componentes (`src/test/`)
- `profile.test.ts`: integridad de datos personales (`séptimo semestre`, `davidcundar294@gmail.com`, `+573187829660`, `linkedin: null`, cuentas GitHub, idiomas, destinos de navegación).
- `LanguageContext.test.tsx`: cambio de idioma ES/EN, actualización de `document.documentElement.lang` y persistencia en `localStorage`.
- `ContactForm.test.tsx`: validación de campos obligatorios, mensajes de error accesibles (`role="alert"`), y copiado de mensaje estructurado al portapapeles sin simular envíos falsos.
- `SkillsAndProjects.test.tsx`: enlaces reales de correo/WhatsApp, ocultamiento de LinkedIn no creado, copiado de correo al portapapeles y filtrado de habilidades por categoría.

### Pruebas E2E (`e2e/portfolio.spec.ts`)
- Verificación de ausencia de referencias obsoletas a "sexto semestre" / "sixth semester".
- Validación de enlaces `mailto:` y `https://wa.me/573187829660?text=...` en español e inglés.
- Persistencia de idioma tras recarga completa de página.
- Filtros de habilidades y proyectos, apertura/cierre de modal de estudio de caso con teclado (`Escape`).
- Fallback 2D automático bajo `prefers-reduced-motion: reduce`.
- Escaneo automatizado Axe-core con etiquetas `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`.
- Verificación de `scrollWidth <= clientWidth` en `320`, `375`, `390`, `768`, `1024`, `1440` y `1920 px` en ambos idiomas.
