# Sprint 3 — Portafolio Interactivo de Proyectos y Estudios de Caso

## Estado: ✅ Completado

### Resumen del Sprint

Durante el **Sprint 3** se implementó la sección interactiva de **Proyectos y Casos de Estudio (`#projects`)**, se realizó una auditoría real sobre los repositorios públicos de GitHub (`juancundar0-bit` y `ccdavid2004`), se completaron los ajustes pendientes de los Sprints 1 y 2, y se integró la navegación completa con detección de sección activa y pruebas automatizadas.

---

### Entregables Implementados

1. **Sección Interactiva de Proyectos (`src/sections/Projects.tsx`):**
   - Encabezado editorial numerado (`04 // PORTAFOLIO DE PROYECTOS`).
   - Proyecto destacado principal (`FeaturedProject.tsx`): **ICFES Prep** (`ccdavid2004/icfes-`), verificando funcionalidades reales desde su código fuente.
   - Galería editorial de proyectos secundarios (`ProjectCard.tsx`) con jerarquía visual, badges de alcance (`Individual` / `Colaborativo`), estado verificable y enlace directo al repositorio cuando existe.
   - Barra de transparencia de cuentas GitHub reales (`juancundar0-bit` personal y `ccdavid2004` académica).

2. **Filtros Interactivos (`src/components/projects/ProjectFilter.tsx`):**
   - Categorías: `Todos`, `Desarrollo web`, `Aplicaciones móviles`, `Bases de datos`, `Ciberseguridad`, `Proyectos colaborativos`.
   - Soporte multicategoría por proyecto, conteo dinámico, transiciones animadas con Motion (`AnimatePresence` + `layout`), navegación por teclado (`ArrowLeft`, `ArrowRight`, `Home`, `End`) y estado vacío gestionado.

3. **Estudios de Caso Accesibles (`ProjectDetails.tsx`, `ProjectArchitecture.tsx`, `ProjectGallery.tsx`):**
   - Modal accesible (`role="dialog"`, `aria-modal="true"`) con restauración exacta del foco al elemento activador y cierre con `Escape` o backdrop.
   - Estructura completa: descripción general, problema, objetivo, solución, tecnologías con salto directo a `#skills`, arquitectura verificada/conceptual por capas, funcionalidades implementadas, contribución personal, desafíos técnicos, aprendizajes e información pendiente de verificación pública.
   - Representaciones gráficas conceptuales originales cuando no existen capturas reales, etiquetadas explícitamente como *"Representación conceptual"*.

4. **Correcciones de Sprints 1 y 2:**
   - Hero (`Hero.tsx` & `profile.ts`): título profesional distribuido (`Desarrollador de Software | Estudiante de Ingeniería de Sistemas`), bio actualizada con orientación internacional, botón `Explorar proyectos` habilitado hacia `#projects`, cuenta principal de GitHub (`https://github.com/juancundar0-bit`) activa y mensajes públicos sin menciones a sprints internos.
   - Header (`Header.tsx`): enlace `Proyectos` habilitado y `useActiveSection` ampliado para observar `#projects`.
   - Habilidades (`SkillDetails.tsx`): restauración correcta del foco al elemento que abrió el modal al cerrarse.

---

### Auditoría y Transparencia de Evidencias

El detalle completo de repositorios inspeccionados, tecnologías verificadas en `package.json`, funcionalidades comprobadas en `src/` y datos pendientes se encuentra documentado en [`docs/project-evidence.md`](../project-evidence.md).

---

### Resultados Reales de las Pruebas

- **TypeScript (`npm run typecheck`):** ✅ `0 errores`.
- **ESLint (`npm run lint`):** ✅ `0 errores, 0 advertencias`.
- **Compilación (`npm run build`):** ✅ Exitosa (ver informe final para tamaños exactos de bundle).
- **Playwright + Axe-core:**
  - `0` violaciones de accesibilidad (`AXE_VIOLATIONS=0`).
  - `0` errores de consola y página (`CONSOLE_ERRORS=0`, `PAGE_ERRORS=0`).
  - `0` imágenes rotas (`BROKEN_IMAGES=0`).
  - `0` desbordamientos horizontales en `375px`, `768px`, `1024px`, `1440px` y `1920px`.
  - Navegación por teclado en filtros y retorno de foco en modales verificados (`true`).
