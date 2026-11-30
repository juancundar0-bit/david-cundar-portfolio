# Auditoría de Seguridad — David Cundar Portfolio

> Auditoría defensiva ejecutada en el **Sprint 7** sobre el código fuente, dependencias y configuración de despliegue en Vercel.

---

## 1. Análisis de Dependencias (`npm audit`)

- **Comando ejecutado:** `npm audit` (sobre 288 paquetes instalados, incluyendo dependencias de producción y desarrollo).
- **Resultado:** **`found 0 vulnerabilities`** (0 críticas, 0 altas, 0 medias, 0 bajas).
- **Política aplicada:** No se utilizó `npm audit fix --force`; las dependencias se mantienen en versiones compatibles y verificadas.

---

## 2. Revisión de Secretos, Variables y Datos Sensibles

- **Archivos `.env`:** No existen archivos `.env` ni credenciales privadas en el repositorio.
- **Claves, tokens o secretos en frontend:** Verificado — no se almacenan API keys, tokens de terceros ni contraseñas en `src/`, `public/` ni `index.html`.
- **Información de contacto pública:** Únicamente se exponen los canales públicos autorizados por el propietario (`davidcundar294@gmail.com`, `+573187829660` vía `wa.me`, y URLs públicas de GitHub).

---

## 3. Seguridad en Enlaces, Formularios y DOM

- **Protección frente a *reverse tabnabbing*:** Todos los enlaces externos con `target="_blank"` en `Hero`, `SocialLinks`, `Projects`, `Experience`, `Contact` y `Footer` incluyen `rel="noopener noreferrer"`.
- **Uso de HTML dinámico:** No se utiliza `dangerouslySetInnerHTML`, `eval()` ni `innerHTML` sobre entradas de usuario. El bloque JSON-LD en `index.html` es estático.
- **Seguridad del formulario de contacto (`ContactForm.tsx`):**
  - Validación explícita en cliente de nombre, correo y longitud mínima de mensaje.
  - No simula envíos ni transmite datos a servicios externos no configurados: actúa explícitamente como **compositor de mensaje** para copiar al portapapeles.

---

## 4. Cabeceras de Seguridad HTTP (`vercel.json`)

Se configuraron cabeceras de seguridad para producción en Vercel, verificando compatibilidad con Vite, fuentes locales `@fontsource-variable/*` y WebGL (`Three.js` / `worker-src blob:`):

| Cabecera | Valor configurado | Propósito |
|---|---|---|
| `X-Content-Type-Options` | `nosniff` | Previene MIME-type sniffing. |
| `X-Frame-Options` | `DENY` | Bloquea incrustación en `<iframe>` (clickjacking). |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Controla el envío del encabezado `Referer`. |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=()` | Deshabilita APIs sensibles innecesarias. |
| `Content-Security-Policy` | `default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: blob:; connect-src 'self'; worker-src blob:; frame-ancestors 'none'; base-uri 'self'; form-action 'self'` | Restringe orígenes de scripts, estilos, fuentes, imágenes, workers WebGL y formularios. |

> **Nota para Sprint 8:** Si en el futuro se conecta un endpoint externo para el formulario de contacto (por ejemplo Formspree o Web3Forms), deberá añadirse su dominio a `connect-src` en `vercel.json`.
