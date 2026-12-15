import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const site = (process.env.PUBLIC_SITE_URL || 'https://dameforma.github.io').replace(/\/$/, '');
const locales = ['es', 'gl', 'en'];
const pages = ['', 'solutions', 'business', 'modular', 'textile', 'events', 'engineering', 'projects', 'companies', 'process', 'quote', 'faq', '3d-printing', 'prototyping', 'legal', 'privacy', 'cookies'];
const servicePages = ['business', '3d-printing', 'prototyping', 'modular', 'engineering', 'textile', 'events'];
const routePath = (locale, page) => `/${locale}${page ? `/${page}` : ''}/`;
const routeFile = (locale, page) => join(dist, locale, page, 'index.html');
const failures = [];
const fail = (msg) => failures.push(msg);

const expected = locales.flatMap((locale) => pages.map((page) => routeFile(locale, page)));
const missing = expected.filter((file) => !existsSync(file));
if (missing.length) fail(`Missing generated routes:\n${missing.join('\n')}`);

const read = (file) => readFileSync(file, 'utf8');
const stripTags = (html) => html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const wordCount = (html) => stripTags(html).split(' ').filter(Boolean).length;

// --- Sitemap: 51 locs, root excluded ---
const sitemapIndex = join(dist, 'sitemap-index.xml');
if (!existsSync(sitemapIndex)) fail('Missing sitemap-index.xml');
else {
  const index = read(sitemapIndex);
  const child = index.match(/sitemap-0\.xml/) ? read(join(dist, 'sitemap-0.xml')) : '';
  const locs = [...child.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (locs.length !== 51) fail(`Sitemap should contain 51 URLs, found ${locs.length}.`);
  if (locs.includes(`${site}/`)) fail('Root / must stay out of the sitemap (meta-refresh stub).');
  for (const locale of locales) for (const page of pages) {
    if (!locs.includes(`${site}${routePath(locale, page)}`)) fail(`Sitemap missing ${routePath(locale, page)}`);
  }
}

// --- robots.txt (generated) ---
const robotsFile = join(dist, 'robots.txt');
if (!existsSync(robotsFile)) fail('Missing generated robots.txt');
else {
  const robots = read(robotsFile);
  if (!robots.includes(`Sitemap: ${site}/sitemap-index.xml`)) fail('robots.txt does not reference the env sitemap URL.');
  for (const bot of ['OAI-SearchBot', 'PerplexityBot', 'Googlebot']) {
    if (!robots.includes(bot)) fail(`robots.txt missing explicit agent group: ${bot}`);
  }
}

// --- llms.txt / llms-full.txt / OG / favicon presence in dist ---
for (const file of ['llms.txt', 'llms-full.txt', 'og-es.png', 'og-gl.png', 'og-en.png', 'og-events-es.jpg', 'og-events-gl.jpg', 'og-events-en.jpg', 'favicon.ico', 'images/brand/apple-touch-icon.png', 'images/brand/dameforma-logo-lockup.png']) {
  if (!existsSync(join(dist, file))) fail(`Missing deployed asset: ${file}`);
}
if (existsSync(join(dist, 'llms.txt'))) {
  const llms = read(join(dist, 'llms.txt'));
  for (const needle of ['DAMEFORMA', 'dameformasolutions@gmail.com', '/es/3d-printing/', '/gl/3d-printing/', '/en/prototyping/']) {
    if (!llms.includes(needle)) fail(`llms.txt missing: ${needle}`);
  }
}
if (existsSync(join(dist, 'llms-full.txt'))) {
  const llmsFull = read(join(dist, 'llms-full.txt'));
  for (const needle of ['cake toppers', 'licence to print it', 'Can you make pieces for a wedding']) {
    if (!llmsFull.includes(needle)) fail(`llms-full.txt missing wedding/STL content: ${needle}`);
  }
}

// --- Per-page checks across all 51 routes ---
const titlesByLocale = { es: new Map(), gl: new Map(), en: new Map() };
const descsByLocale = { es: new Map(), gl: new Map(), en: new Map() };
const orgIds = new Set();
const orgUrls = new Set();
const internalLinks = new Set();
const heroTokens = { es: 'Piezas a medida', gl: 'Pezas á medida', en: 'Custom parts' };

for (const locale of locales) {
  for (const page of pages) {
    const file = routeFile(locale, page);
    if (!existsSync(file)) continue;
    const url = `${site}${routePath(locale, page)}`;
    const html = read(file);
    const label = `${locale}/${page || 'home'}`;

    // Canonical == self
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
    if (canonical !== url) fail(`${label}: canonical ${canonical} != ${url}`);

    // Hreflang reciprocity (HTML)
    for (const l of locales) {
      if (!html.includes(`hreflang="${l}"`) || !html.includes(`${site}${routePath(l, page)}`)) fail(`${label}: missing hreflang for ${l}`);
    }
    if (!html.includes('hreflang="x-default"')) fail(`${label}: missing x-default hreflang`);

    // Title/description uniqueness + sanity
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1] || '';
    const desc = html.match(/name="description" content="([^"]+)"/)?.[1] || '';
    if (!title.includes('DAMEFORMA')) fail(`${label}: title lacks brand: ${title}`);
    if (title.length < 15 || title.length > 70) fail(`${label}: title length ${title.length} out of band: ${title}`);
    if (titlesByLocale[locale].has(title)) fail(`${label}: duplicate title with ${titlesByLocale[locale].get(title)}`);
    titlesByLocale[locale].set(title, label);
    if (desc.length < 100 || desc.length > 180) fail(`${label}: meta description length ${desc.length} out of band (100-180)`);
    if (descsByLocale[locale].has(desc)) fail(`${label}: duplicate meta description with ${descsByLocale[locale].get(desc)}`);
    descsByLocale[locale].set(desc, label);

    // Wordmark visible as text inside the <header> element specifically
    const headerHtml = html.match(/<header[\s\S]*?<\/header>/)?.[0] || '';
    if (!headerHtml.includes('logo-wordmark') || !headerHtml.includes('>DAMEFORMA<')) fail(`${label}: visible DAMEFORMA wordmark missing from header (logo lockup)`);

    // Mobile/analytics scripts must be live JS, not the inert template-literal bug
    if (html.includes('{`(') || html.includes('{`const')) fail(`${label}: inert template-literal script regression detected`);

    // Schema: one stable organization entity
    for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      try {
        const json = JSON.parse(match[1]);
        if (json['@type'] === 'ProfessionalService') { orgIds.add(json['@id']); orgUrls.add(json.url); }
      } catch { fail(`${label}: invalid JSON-LD`); }
    }

    // Internal links inventory (for orphan check)
    for (const m of html.matchAll(/href="(\/(?:es|gl|en)\/[^"]*)"/g)) internalLinks.add(m[1]);

    // Content depth floors (visible words, tags stripped)
    const words = page === '' ? wordCount(html) : wordCount(html);
    if (servicePages.includes(page) && words < 200) fail(`${label}: service page too thin (${words} words < 200)`);
    if (words < 120) fail(`${label}: page too thin (${words} words < 120)`);

    // Quote CTA present everywhere except quote/legal pages
    if (!['quote', 'legal', 'privacy', 'cookies'].includes(page) && !html.includes(`href="${routePath(locale, 'quote')}"`)) {
      fail(`${label}: missing quote CTA`);
    }

    // Events landing page: 8 offerings + wedding visual present/absent checks
    if (page === 'events') {
      const arts = (html.match(/<article>/g) || []).length;
      if (arts !== 8) fail(`${label}: events page should list 8 offerings, found ${arts} articles`);
      if (!html.includes('custom-display-concept.webp')) fail(`${label}: events visual image missing`);
      if (!html.includes('event-intake')) fail(`${label}: events intake checklist missing`);
      if (!html.includes(`/og-events-${locale}.jpg`)) fail(`${label}: events OG image missing`);
    }
  }
}
if (orgIds.size !== 1) fail(`Organization @id not stable across pages: ${[...orgIds].join(', ') || '(none)'}`);
if (orgUrls.size !== 1) fail(`Organization url not stable across pages: ${[...orgUrls].join(', ') || '(none)'}`);

// --- Orphan check: every route linked internally at least once ---
for (const locale of locales) {
  for (const page of pages) {
    if (page === '') continue; // home reached via logo
    if (!internalLinks.has(routePath(locale, page))) fail(`Orphan route never linked internally: ${routePath(locale, page)}`);
  }
}

// --- Homepage hero: offer + place per locale ---
for (const locale of locales) {
  const html = read(routeFile(locale, ''));
  const text = stripTags(html);
  if (!text.includes(heroTokens[locale])) fail(`${locale}/home: hero offer token "${heroTokens[locale]}" missing`);
  for (const needle of ['Vigo', '3D']) if (!text.includes(needle)) fail(`${locale}/home: hero missing "${needle}"`);
  if (!html.includes('at-glance')) fail(`${locale}/home: at-a-glance block missing`);
  if (!html.includes('share.google/pArPsruM3qyhAk3bD')) fail(`${locale}/home: schema sameAs (Google Business Profile) missing`);
}

// --- FAQ parity: 11 visible Q&A + FAQPage schema, GL quote-calculation present ---
for (const locale of locales) {
  const html = read(routeFile(locale, 'faq'));
  const details = (html.match(/<details>/g) || []).length;
  if (details !== 11) fail(`${locale}/faq: expected 11 visible Q&A, found ${details}`);
  if (!html.includes('"@type":"FAQPage"')) fail(`${locale}/faq: FAQPage schema missing`);
  const schemaCount = (html.match(/"@type":"Question"/g) || []).length;
  if (schemaCount !== 11) fail(`${locale}/faq: FAQPage schema should carry 11 questions, found ${schemaCount}`);
}
if (!stripTags(read(routeFile('gl', 'faq'))).includes('Como se calcula un orzamento')) fail('gl/faq: missing quote-calculation answer');
if (stripTags(read(routeFile('gl', 'engineering'))).includes('Peças')) fail('gl/engineering: Portuguese "Peças" still present');

// --- Legal pages: agreed retention + verification-tag consistency (pre-existing checks) ---
const homeHtml = read(routeFile('es', ''));
for (const locale of locales) {
  for (const page of ['legal', 'privacy', 'cookies']) {
    const policy = read(routeFile(locale, page));
    if (locale === 'es' && page === 'privacy' && !policy.includes('12 meses')) fail('es/privacy: missing agreed 12-month retention period.');
    if (!policy.includes('google-site-verification') && homeHtml.includes('google-site-verification')) fail(`Verification tag missing from ${locale}/${page}.`);
  }
}

// --- OG image per locale is a raster ---
for (const locale of locales) {
  const html = read(routeFile(locale, ''));
  if (!html.includes(`/og-${locale}.png`)) fail(`${locale}/home: og:image does not use /og-${locale}.png`);
  if (!html.includes('og:image:width')) fail(`${locale}/home: og:image dimensions missing`);
}

if (failures.length) {
  console.error(`Audit FAILED with ${failures.length} issue(s):\n` + failures.map((f) => ` - ${f}`).join('\n'));
  process.exit(1);
}
console.log(`Audit passed: 51 routes (canonical/hreflang/titles/meta), stable org entity (${[...orgIds][0]}), FAQ parity x3, hero + wordmark checks, robots/llms/OG assets, link-orphan crawl (${internalLinks.size} internal targets), legal pages.`);
