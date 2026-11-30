# Evidencia de Proyectos y Auditoría de Repositorios — David Cundar

> Registro técnico de verificación realizado durante el **Sprint 3** sobre las cuentas públicas de GitHub `https://github.com/juancundar0-bit` (personal principal) y `https://github.com/ccdavid2004` (académica secundaria).

---

## 1. Proyectos con Código Fuente Verificado en GitHub

### 01 — ICFES Prep (`ccdavid2004/icfes-`)
- **URL confirmada:** `https://github.com/ccdavid2004/icfes-`
- **Ramas verificadas:** `main`, `app_completada`, `inicio-sesion`, `pantallas`
- **Nota de auditoría:** El repositorio `ccdavid2004/pre-icfes` (descripción: `"icfes malo"`, en TypeScript) corresponde a una iteración previa descartada del mismo proyecto. Se consolidó en el portafolio como un único proyecto (`ICFES Prep`), evitando duplicarlo.
- **Tecnologías confirmadas en `package.json`:**
  - `react-native` (`0.81.5`), `expo` (`~54.0.0`), `react` (`19.1.0`), JavaScript (ES6+)
  - `@supabase/supabase-js` (`^2.106.2`), `@supabase/ssr` (`^0.10.3`)
  - `@react-native-async-storage/async-storage` (`2.2.0`)
  - `@react-navigation/native` (`^7.2.5`), `bottom-tabs`, `native-stack`
  - `expo-notifications`, `expo-image`, `expo-linear-gradient`, `eas.json`
- **Funcionalidades verificadas en `src/`:**
  - Autenticación: `InicioSesion.js`, `Registro.js`, `RecuperarContrasena.js`, `RestablecerContrasena.js`, `supabase.js`
  - Simulacros y materias: `PantallaSimulacros.js`, `MotorSimulacro.js`, `MotorMateria.js`
  - Caché y persistencia local: `cachePreguntas.js`
  - Resultados y seguimiento: `PantallaResultados.js` (escala 0–500), `PantallaProgreso.js`, `PantallaRacha.js`, `RachaFlotante.js`
  - Navegación móvil y notificaciones: `NavegacionPrincipal.js`, `ServicioNotificaciones.js`, `PantallaOnboarding.js`, `ThemeContext.js`
- **Capturas disponibles:** Ninguna en el repositorio (se utiliza representación conceptual en la UI).
- **Demo pública:** No disponible.

### 02 — Plataforma Administrativa — Centro de Estética (`juancundar0-bit/aplicacion-web-estetica`)
- **URL confirmada:** `https://github.com/juancundar0-bit/aplicacion-web-estetica`
- **Ramas verificadas:** `main`, `feature/modulo-trabajadores`
- **Tecnologías confirmadas en `package.json`:**
  - `react` (`^19.2.7`), `vite` (`^8.1.1`), `tailwindcss` (`^4.3.3`), `react-router-dom` (`^7.18.1`), JavaScript
  - `@supabase/supabase-js` (`^2.110.7`)
  - `@fullcalendar/react` (`^6.1.21`), `react-big-calendar`, `recharts` (`^3.9.2`)
  - `jspdf` (`^4.2.1`), `xlsx` (`^0.18.5`), `react-to-print`
- **Módulos verificados en `src/modulos/` (Sprint 4):**
  - `autenticacion`, `dashboard`, `agendamiento`, `clientes`, `caja`, `facturacion`, `trabajadores`, `configuracion`, además de `RutaProtegida.jsx` y `ContextoAutenticacion.jsx`.
- **Contribuciones verificadas:** Commits de Juan David Cundar Cundar incluyendo avance por sprints y estructura del módulo de trabajadores. No se reportan clientes reales ni uso comercial en producción.
- **Capturas disponibles:** Ninguna integrada aún en `public/projects/`.
- **Demo pública:** No confirmada.

### Otros repositorios públicos detectados (no destacados)
- `juancundar0-bit/barberia-app` (Expo / React Native / TypeScript en rama `desarrollo-barberia`, commit inicial).
- `ccdavid2004/computacion_grafica`, `ccdavid2004/cgrafica2-2026`, `ccdavid2004/juan-david-cundar` (repositorios académicos base sin aplicación desplegada).

---

## 2. Proyectos Académicos / Colaborativos con Evidencia Pendiente

| Proyecto | Estado en Auditoría | Información Verificada | Información Pendiente / Solicitada a David |
|---|---|---|---|
| **03 — MediCare** | No público en las cuentas auditadas | Proyecto colaborativo con Edisson Moran; rama conocida `emorandcundar`; enfoque en usuarios y accesos hospitalarios. | Enlace al repositorio (o permiso de acceso), stack técnico exacto y capturas reales. |
| **04 — Gamimind** | No público en búsqueda de GitHub | Participación de David enfocada en gráficas y visualización de información en proyecto colaborativo. | URL del repositorio colaborativo, nombre de rama, librería de gráficas utilizada y capturas del módulo. |
| **05 — Auditoría de Ciberseguridad Web** | Sin repo público (por confidencialidad) | Práctica académica en entorno autorizado con Burp Suite, Nikto, revisión de cabeceras HTTP y vulnerabilidades básicas. | Resumen anónimo de informe o diagrama de metodología si deseas publicarlo (sin datos sensibles). |
| **06 — Gestor de Torneos eFootball** | No público en las cuentas auditadas | Sistema web con Firebase Realtime Database para grupos y fases eliminatorias. | Enlace al repositorio, lista confirmada de módulos implementados y capturas de pantalla. |
| **07 — Sistema de Información de Tránsito** | No público en las cuentas auditadas | Proyecto académico en PostgreSQL, SQL y pgAdmin orientado a vehículos y tránsito. | Scripts SQL anonimizados (sin datos reales de terceros), diagrama MER y repositorio en GitHub. |

---

## 3. Archivos y Recursos Pendientes por Proporcionar por David

1. **Fotografía profesional real:** archivo para reemplazar el monograma temporal `DC` en la sección *Sobre mí* (`public/images/`).
2. **Hoja de Vida (CV) en PDF:** archivo real para habilitar el botón *Descargar CV* (`public/documents/`).
3. **Capturas reales de proyectos:** imágenes limpias en `public/projects/` (especialmente de `ICFES Prep` y `aplicacion-web-estetica`) para sustituir las representaciones conceptuales.
4. **Enlaces de contacto y redes profesionales:** correo electrónico profesional y perfil de LinkedIn (para Sprint 6).
5. **Acceso o enlaces a repositorios privados/colaborativos:** `MediCare`, `Gamimind`, `eFootball` y scripts SQL de `Tránsito` si deseas enlazarlos públicamente.
