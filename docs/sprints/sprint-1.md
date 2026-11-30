# Sprint 1 — Fundamentos e Identidad Visual

## Estado: ✅ Completado

### Resumen del Sprint

Durante el Sprint 1 se implementó la base técnica, la arquitectura modular, el sistema de diseño y la pantalla de presentación (Hero) con su elemento visual distintivo interactivo para el portafolio profesional de **David Cundar**.

### Entregables del Sprint

1. **Configuración del Stack**:
   - React 19 + TypeScript en modo estricto.
   - Vite 8 con compilación de producción validada.
   - Tailwind CSS 4 con `@theme` tokens.
   - ESLint 10 con `@typescript-eslint` y reglas de hooks de React.
   - Motion for React (LazyMotion + domAnimation).

2. **Identidad Visual y Diseño**:
   - Paleta cromática de alta fidelidad: Deep Space Night (`#080b14`), Panel (`#101624`), Electric Blue (`#3b82f6`), Violeta (`#8b5cf6`), Cian (`#22d3ee`).
   - Tipografías profesionales con `@fontsource-variable`: Space Grotesk, Inter y JetBrains Mono.
   - Isotipo corporativo `DC` en SVG personalizado y optimizado.

3. **Navegación (`Header.tsx`)**:
   - Logotipo de marca con microinteracción al hover.
   - Enlaces de secciones con indicador dinámico de sección activa vía `IntersectionObserver`.
   - Menú responsive tipo drawer para dispositivos móviles (gestión de scroll del body, cierre con Escape y clic externo).
   - Badge con luz pulsante de disponibilidad para trabajo remoto.
   - Manejo honesto de enlaces no implementados aún (`aria-disabled="true"` con badge "Próximamente").

4. **Hero Principal (`Hero.tsx`)**:
   - Saludo "Hola, soy", nombre con revelado secuencial por letra (`TextReveal`).
   - Título profesional real: *Desarrollador de software en formación*.
   - Presentación clara y profesional de intereses: Desarrollo Web, Aplicaciones Móviles y Ciberseguridad.
   - Botón primario ("Explorar proyectos") y secundario ("Descargar CV") con gestión de estado deshabilitado honesto y mensaje explicativo (`#resource-status`).
   - Espacios preparados para GitHub, LinkedIn y Correo sin datos inventados.

5. **Elemento Visual Tecnológico (`OrbitalExplorer.tsx` y `drawOrbit.ts`)**:
   - Lienzo Canvas 2D de alta fidelidad que renderiza un planeta digital interactivo con anillos orbitales y partículas.
   - Tres modos de visualización seleccionables: *Malla de partículas*, *Red de meridianos* y *Campo estelar*.
   - Botón para pausar/reanudar la animación orbital.
   - Respeto nativo de `prefers-reduced-motion`.

6. **Animaciones y Fondo Ambiental**:
   - `Reveal` con dirección configurable (arriba, derecha, izquierda) y curvas de aceleración cubic-bezier naturales.
   - `AmbientBackground` de partículas estelares conectadas por constelaciones en Canvas.
   - `ScrollIndicator` animado que guía la lectura hacia la siguiente sección.
   - `ProfileStrip` con datos de ubicación, semestre universitario y modalidades deseadas.

### Verificación de Calidad

- `npm run typecheck`: 0 errores en TypeScript estricto.
- `npm run lint`: 0 errores y 0 advertencias en ESLint.
- `npm run build`: Compilación exitosa en 1.7s generando assets optimizados con gzip.
