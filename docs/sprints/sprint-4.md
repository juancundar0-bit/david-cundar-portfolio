# Sprint 4 — Experiencia, Trayectoria Profesional y Ciberseguridad

## Estado: ✅ Completado

### Resumen del Sprint

Durante el **Sprint 4** se implementaron las secciones de **Experiencia y Trayectoria (`#experience`)** y **Ciberseguridad (`#cybersecurity`)**, se integró la navegación completa en `Header.tsx` y `useActiveSection`, y se refinó la jerarquía visual del catálogo de proyectos del Sprint 3 tras inspeccionar los módulos reales de `aplicacion-web-estetica`.

---

### Entregables Implementados

1. **Sección de Experiencia y Trayectoria (`src/sections/Experience.tsx`, `ExperienceTimeline.tsx`, `ExperienceCard.tsx`):**
   - Encabezado `05 // EXPERIENCIA Y TRAYECTORIA` con título *"Aprendizaje constante. Experiencia aplicada."*
   - Línea de tiempo filtrable por tipo (`Formación`, `Desarrollo`, `Colaborativo`, `Laboratorios`, `Aprendizaje`) con navegación por teclado.
   - Ejes verificados: formación en la Universidad de Nariño, desarrollo móvil (*ICFES Prep*), soluciones de gestión y automatización (*Plataforma Administrativa — Centro de Estética*), desarrollo colaborativo (*MediCare* y *Gamimind* diferenciando contribución personal y equipo), laboratorios técnicos y aprendizaje autodidacta. Sin fechas inventadas.
   - Tarjeta discreta y separada de **experiencia laboral no tecnológica**: *Barbero en Estilo Alfa*, destacando 8 habilidades transferibles y su conexión conceptual con diseñar software útil para pequeños negocios.
   - Bloque explícito de **Oportunidades objetivo** (Junior, Trainee y Freelance) en modalidad remota (UTC-5), sin presentarlas como empleos previos.

2. **Sección Especializada de Ciberseguridad (`src/sections/Cybersecurity.tsx`, `SecurityDomainCard.tsx`, `SecurityWorkflow.tsx`, `SecurityVisualization.tsx`):**
   - Encabezado `06 // CIBERSEGURIDAD` con título *"Construir software también significa protegerlo."*
   - Cuatro bloques interactivos con teclado (`tablist` / `tabpanel`): *Análisis de seguridad web*, *Hacking ético y pentesting*, *Seguridad aplicada al desarrollo* y *Herramientas utilizadas* (con consulta interactiva de Burp Suite, Nikto, Linux, Bash y Análisis HTTP).
   - Elemento visual distintivo en Canvas (`SecurityVisualization.tsx`): modelo conceptual interactivo de 3 capas defensivas con ejemplos ficticios etiquetados, pausa manual, `IntersectionObserver`, `visibilitychange` y soporte `prefers-reduced-motion`.
   - Diagrama interactivo de 7 etapas (`SecurityWorkflow.tsx`) que representa una metodología conceptual educativa de evaluación de seguridad.

3. **Integración y Ajustes del Sprint 3:**
   - Habilitados `Experiencia` (`#experience`) y `Ciberseguridad` (`#cybersecurity`) en `Header.tsx` y `useActiveSection`, manteniendo `Contacto` pendiente del Sprint 6.
   - Jerarquía visual diferenciada para `Plataforma Administrativa — Centro de Estética` (`is-secondary-featured`, ocupando 2 columnas en escritorio) y actualización de sus módulos reales inspeccionados en `src/modulos/`.
   - Limpieza de textos repetidos de información pendiente en la interfaz pública de proyectos.

---

### Resultados Reales de las Pruebas

- **TypeScript (`npm run typecheck`):** ✅ `0 errores`.
- **ESLint (`npm run lint`):** ✅ `0 errores, 0 advertencias`.
- **Compilación (`npm run build`):** ✅ Exitosa (CSS `66.80 kB` / gzip `16.14 kB`, JS `464.44 kB` / gzip `144.94 kB`).
- **Playwright + Axe-core:** `AXE_VIOLATIONS=0`, `CONSOLE_ERRORS=0`, `PAGE_ERRORS=0`, `0` desbordamientos en `375`, `768`, `1024`, `1440` y `1920` px.
