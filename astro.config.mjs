import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://dameforma.es',
  output: 'static',
  trailingSlash: 'never',
  integrations: [sitemap()]
});
