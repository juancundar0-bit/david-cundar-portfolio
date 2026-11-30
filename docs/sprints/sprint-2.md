# Sprint 2 — Presentación Personal, Formación y Habilidades Técnicas

## Estado: ✅ Completado

### Resumen del Sprint

Durante el Sprint 2 se desarrollaron e integraron exitosamente las secciones de **Sobre mí (`#about`)**, **Formación académica (`#education`)** y la **Matriz interactiva de habilidades técnicas (`#skills`)** para el portafolio profesional de **David Cundar**.

Se diseñaron experiencias visuales tipo Bento Grid, líneas formativas rigurosas y filtrado dinámico reactivo con modales accesibles, optimizando además el consumo de recursos de las animaciones del Sprint 1.

---

### Entregables del Sprint

1. **Sección Sobre Mí (`About.tsx` & `AboutBento.tsx`):**
   - Composición editorial moderna basada en Bento Grid modular de 12 columnas.
   - **Narrativa profesional verídica:** perfil de David Cundar como estudiante de Ingeniería de Sistemas de la Universidad de Nariño enfocado en desarrollo de software funcional y seguro.
   - **Monograma de marca `DC`:** composición geométrica y tipográfica con resplandor sutil preparada arquitectónicamente para recibir una fotografía profesional real sin romper el layout.
   - **Tarjetas Bento temáticas:** Formación universitaria, Objetivos profesionales (cargos Junior / Trainee / Freelance en España y LatAm), Ubicación & Zona horaria (Nariño, Colombia / UTC-5) y Manifiesto de ingeniería con snippet tipado en TypeScript.

2. **Formación Académica (`Education.tsx` & `EducationTimeline.tsx`):**
   - Tarjeta institucional destacando el estado actual: *Universidad de Nariño · Ingeniería de Sistemas · Sexto semestre*.
   - **8 Pilares Académicos Universitarios:**
     1. Algoritmos y Estructuras de Datos (Ciencias de la Computación)
     2. Ingeniería de Software (Metodologías ágiles & Patrones)
     3. Programación Avanzada (POO, funcional y concurrente)
     4. Sistemas de Bases de Datos (Modelado relacional y normalización)
     5. Sistemas Operativos (Concurrencia, memoria y entornos POSIX)
     6. Redes Informáticas (Protocolos TCP/IP, HTTP/S y sockets)
     7. Computación Gráfica (Transformaciones, Canvas y renderizado 2D/3D)
     8. Fundamentos de Ciberseguridad (Security by Design, OWASP Top 10)
   - Cada pilar incluye un bloque explicativo de **"Aplicación en desarrollo real"**, evidenciando cómo la formación teórica se traduce en soluciones prácticas para la industria.

3. **Matriz Interactiva de Habilidades (`Skills.tsx`, `SkillFilter.tsx`, `SkillCard.tsx`, `SkillDetails.tsx`):**
   - 25 tecnologías reales organizadas en 6 categorías:
     - *Lenguajes*: JavaScript (ES6+), TypeScript, Python, SQL, Bash.
     - *Frontend*: HTML5, CSS3, React 19, Tailwind CSS v4, Vite 8.
     - *Móvil*: React Native, Expo.
     - *Backend & BD*: PostgreSQL, Supabase, Firebase.
     - *Herramientas*: Git, GitHub, Visual Studio Code, pgAdmin, Linux.
     - *Ciberseguridad*: Fundamentos de hacking ético, Pentesting en entornos autorizados, Burp Suite, Nikto, Análisis básico de vulnerabilidades web.
   - Barra de filtros con contador dinámico y píldora animada con Motion.
   - Tarjetas de tecnologías sin porcentajes arbitrarios ficticios; orientadas a propósito, rol y contexto.
   - Modal accesible de inspección profunda (`SkillDetails`) con descripción de propósito, aplicación práctica en proyectos y evidencia formativa.

4. **Optimización de Recursos y Animaciones:**
   - `AmbientBackground.tsx`: Integración de escucha a `document.hidden` / `visibilitychange` para pausar `requestAnimationFrame` cuando la pestaña está en segundo plano o minimizada.
   - `OrbitalExplorer.tsx`: Incorporación de `IntersectionObserver` para pausar el renderizado en Canvas 2D cuando la sección Hero sale del viewport.
   - `TextReveal.tsx`: Refactorizado con `<span className="sr-only">` para que los lectores de pantalla lean el nombre completo sin interrupciones y cumplimiento estricto de WCAG AA.

5. **Navegación e Integración (`Header.tsx`):**
   - Activación de enlaces funcionales: `Inicio` (`#inicio`), `Sobre mí` (`#about`) y `Habilidades` (`#skills`).
   - El hook `useActiveSection` sincroniza dinámicamente tanto `#about` como `#education` para mantener activo el enlace correspondiente.
   - Mantenimiento explícito de enlaces pendientes para sprints posteriores (`Proyectos`, `Experiencia`, `Contacto`).

---

### Resultados Reales de las Pruebas

- **TypeScript (`npx tsc --noEmit`):**
  - **Resultado:** ✅ `0 errores` (modo estricto).
- **ESLint (`npm run lint`):**
  - **Resultado:** ✅ `0 errores, 0 advertencias`.
- **Compilación de producción (`npm run build`):**
  - **Resultado:** ✅ Compilación exitosa en 1.06s.
  - Assets: CSS 11.86 kB (gzip), JS 123.51 kB (gzip).
- **Pruebas Responsive automatizadas (Playwright + Chrome headless):**
  - `375px (Mobile)`: 0 errores, 0 desbordamientos horizontales (PASS).
  - `768px (Tablet)`: 0 errores, 0 desbordamientos horizontales (PASS).
  - `1024px (Small Desktop)`: 0 errores, 0 desbordamientos horizontales (PASS).
  - `1440px (Desktop)`: 0 errores, 0 desbordamientos horizontales (PASS).
  - `1920px (Ultra-wide)`: 0 errores, 0 desbordamientos horizontales (PASS).
- **Auditoría de Accesibilidad (Axe-core en vivo):**
  - **Resultado:** ✅ `0 violaciones` (100% de cumplimiento en contraste, jerarquía de encabezados, semántica HTML y atributos ARIA).
