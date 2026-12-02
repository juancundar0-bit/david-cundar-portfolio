# Guía de Despliegue — GitHub y Vercel

> **Estado actual:** Preparado para producción. Publicación pendiente de aprobación expresa del propietario.

## 1. Preparación del repositorio en GitHub

- **Cuenta destino:** `https://github.com/juancundar0-bit`
- **Nombre propuesto del repositorio:** `david-cundar-portfolio`
- **Rama principal:** `main`
- **Integración continua:** `.github/workflows/ci.yml` ejecuta `npm ci`, `npm run typecheck`, `npm run lint`, `npm run test` y `npm run build` en cada `push` o `pull_request` sobre `main`.

### Pasos para publicar cuando el propietario lo apruebe
1. Crear el repositorio `david-cundar-portfolio` en `https://github.com/juancundar0-bit` (público o privado según decisión del propietario).
2. Vincular el remoto y subir la rama `main`:
   ```bash
   git remote add origin https://github.com/juancundar0-bit/david-cundar-portfolio.git
   git push -u origin main
   ```
3. Verificar en la pestaña **Actions** de GitHub que el workflow `CI` finalice en verde.

---

## 2. Configuración para Vercel

El proyecto ya incluye `vercel.json` con cabeceras de seguridad (`Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) y caché inmutable para `/assets/*`.

| Parámetro | Valor |
|---|---|
| Framework Preset | Vite |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Node.js Version | 24.x |
| Dominio preferido (sujeto a disponibilidad) | `davidcundar.vercel.app` |

### Pasos post-despliegue
1. Confirmar el dominio definitivo asignado por Vercel (por ejemplo `https://davidcundar.vercel.app`).
2. Actualizar `public/sitemap.xml`, `public/robots.txt` y las etiquetas `og:url` / `canonical` en `index.html` con la URL definitiva.
3. Validar la vista previa social con `og-image.png` (1200×630).
