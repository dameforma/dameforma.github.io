import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const locales = ['es', 'gl', 'en'];
const pages = ['', 'solutions', 'business', 'modular', 'textile', 'events', 'engineering', 'projects', 'companies', 'process', 'quote', 'faq'];
const expected = locales.flatMap(locale => pages.map(page => join(dist, locale, page, 'index.html')));
const missing = expected.filter(file => !existsSync(file));
if (missing.length) { console.error('Missing generated routes:\n' + missing.join('\n')); process.exit(1); }
const sitemap = join(dist, 'sitemap-index.xml');
if (!existsSync(sitemap)) { console.error('Missing sitemap-index.xml'); process.exit(1); }
const html = readFileSync(join(dist, 'es', 'index.html'), 'utf8');
for (const marker of ['canonical', 'hreflang', 'og:title', 'DAMEFORMA']) {
  if (!html.includes(marker)) { console.error(`Missing SEO marker: ${marker}`); process.exit(1); }
}
console.log(`Audit passed: ${expected.length} locale routes, sitemap and SEO markers present.`);
