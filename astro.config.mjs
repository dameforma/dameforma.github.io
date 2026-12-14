import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.PUBLIC_SITE_URL || 'https://dameforma.github.io';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => page !== `${site}/`,
      i18n: {
        defaultLocale: 'es',
        locales: { es: 'es', gl: 'gl', en: 'en' }
      }
    })
  ]
});
