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

Copia `.env.example` a `.env` y completa solo los valores reales cuando estén disponibles. `PUBLIC_SITE_URL` controla canonical, sitemap, robots, Open Graph y hreflang; por defecto es `https://dameforma.github.io`.

El presupuesto usa `PUBLIC_GOOGLE_FORM_ES`, `PUBLIC_GOOGLE_FORM_GL` y `PUBLIC_GOOGLE_FORM_EN` como enlaces públicos de respondente de Google Forms. La web los abre en Google Forms; no intenta enviar directamente campos HTML incompatibles con los identificadores de Google. Añade estos enlaces como variables de repositorio en **Settings → Secrets and variables → Actions → Variables**. Configura una casilla de consentimiento obligatoria dentro de cada Form y enlaza allí la política de privacidad. Si una URL no está configurada, la web mantiene el fallback de contacto por email.

## Google Search Console

La web incluye `robots.txt` y un sitemap generado en `https://dameforma.github.io/sitemap-index.xml`. En Google Search Console, añade la propiedad `https://dameforma.github.io`, verifica con la opción de etiqueta HTML y guarda el valor de contenido proporcionado como variable de Actions `PUBLIC_GOOGLE_SITE_VERIFICATION`. Tras el siguiente despliegue, completa la verificación y envía el sitemap indicado. Search Console requiere acceso a la cuenta de Google de DAMEFORMA.

## Despliegue

El workflow de `.github/workflows/deploy.yml` construye y publica `dist` en GitHub Pages al hacer push a `main`. Configura GitHub Pages para usar GitHub Actions y define `PUBLIC_SITE_URL` en el entorno de build si el dominio final difiere del valor predeterminado.

## Pendiente antes de publicar

- Sustituir conceptos por fotografía y proyectos reales, manteniéndolos identificados mientras sean conceptuales.
- Configurar URLs reales de Google Forms y verificar una respuesta de prueba.
- Añadir textos legales revisados y datos de negocio verificados.
- Revisar dominio, Search Console y perfil de Google Business.
- Verificar una recepción end-to-end con una cuenta de prueba después de configurar cada formulario.
