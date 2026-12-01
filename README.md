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
```

## Configuración

Copia `.env.example` a `.env` y completa solo los valores reales cuando estén disponibles. El formulario muestra un estado honesto y no simula envíos mientras no exista una URL configurada.

## Despliegue

El workflow de `.github/workflows/deploy.yml` construye y publica `dist` en GitHub Pages al hacer push a `main`. Configura GitHub Pages para usar GitHub Actions y define `PUBLIC_SITE_URL` en el entorno de build si el dominio final difiere del valor predeterminado.

## Pendiente antes de publicar

- Sustituir conceptos por fotografía y proyectos reales, manteniéndolos identificados mientras sean conceptuales.
- Configurar URLs reales de Google Forms y un email de contacto.
- Añadir textos legales revisados y datos de negocio verificados.
- Revisar dominio, Search Console y perfil de Google Business.
