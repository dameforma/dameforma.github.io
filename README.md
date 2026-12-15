# DAMEFORMA

Web trilingüe de un estudio de diseño y fabricación personalizada, construida con Astro y generación estática.

## Desarrollo

```bash
npm install
npm run dev
```

## Verificación

```bash
npm run check
npm run build
npm run audit
```

## Configuración

Copia `.env.example` a `.env` y completa solo los valores reales cuando estén disponibles. `PUBLIC_SITE_URL` controla canonical, sitemap, robots (generado en build desde `src/pages/robots.txt.ts`), Open Graph y hreflang; por defecto es `https://dameforma.github.io`.

La auditoría (`npm run audit`, sobre `dist`) comprueba las 51 rutas: canonical autorreferente, hreflang recíproco, títulos y descripciones únicos en rango, entidad de schema estable (`@id` único), paridad FAQ visible/schema en los tres idiomas, profundidad mínima de contenido, wordmark visible en el header, scripts sin la regresión del literal inerte, presencia de `llms.txt`/`llms-full.txt` e imágenes OG, y que ninguna ruta quede huérfana de enlaces internos.

El presupuesto usa `PUBLIC_GOOGLE_FORM_ES`, `PUBLIC_GOOGLE_FORM_GL` y `PUBLIC_GOOGLE_FORM_EN` como enlaces públicos de respondente de Google Forms. La versión española ya está conectada al formulario publicado. Para activar gallego o inglés, añade sus enlaces como variables de repositorio en **Settings → Secrets and variables → Actions → Variables**. La web abre los formularios en Google Forms y no intenta enviar directamente campos HTML incompatibles con sus identificadores. En cada Form, configura una casilla de consentimiento obligatoria y enlaza la política de privacidad. Si una URL no está configurada, la web mantiene el fallback de contacto por email.

## Google Search Console

La web incluye `robots.txt` y un sitemap generado en `https://dameforma.github.io/sitemap-index.xml`. En Google Search Console, añade la propiedad `https://dameforma.github.io`, verifica con la opción de etiqueta HTML y guarda el valor de contenido proporcionado como variable de Actions `PUBLIC_GOOGLE_SITE_VERIFICATION`. Tras el siguiente despliegue, completa la verificación y envía el sitemap indicado. Search Console requiere acceso a la cuenta de Google de DAMEFORMA.

## Despliegue

El workflow de `.github/workflows/deploy.yml` construye y publica `dist` en GitHub Pages al hacer push a `main`. Configura GitHub Pages para usar GitHub Actions y define `PUBLIC_SITE_URL` en el entorno de build si el dominio final difiere del valor predeterminado.

## Pendiente de completar

- Sustituir las imágenes conceptuales por fotografías y proyectos reales cuando estén disponibles.
- Añadir el nombre legal y el domicilio profesional de la persona titular para completar los avisos legales provisionales.
- Revisar Search Console y la indexación tras el envío del sitemap; la indexación depende de Google. (Propiedad verificada bajo la cuenta personal del titular — la cuenta `dameformasolutions@gmail.com` no tiene propiedades. Revisión 2026-12-15: ambos sitemaps figuraban como «Couldn't fetch» pese a servirse correctamente (200, XML válido, robots correcto) → `sitemap-index.xml` reenviado el 2026-12-15 («Sitemap submitted successfully»); cobertura: 3 páginas indexadas / 1 con error de redirección (informe actualizado 12/11/26), la home ya está indexada. Volver a comprobar el estado de lectura del sitemap hacia el 2026-12-22.)
- Considerar un dominio propio (hoy `dameforma.github.io`; el alta de dominio/email propio, p. ej. Google Workspace, es decisión del titular). Perfil de Google Business: ya existe («Dame Forma Impresión 3D», cuenta `dameformasolutions@gmail.com`, con dirección/horario/description). El 2026-12-15 se añadieron el sitio web (`https://dameforma.github.io/es/`) y el perfil de Instagram — ambos pendientes de revisión de Google (~10 min). Pendiente de datos/decisión del titular: número de teléfono, horario especial de festivos, foto de exterior (estudio remoto: valorar si aplica), reservas y ofertas.
