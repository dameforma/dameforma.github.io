import type { APIRoute } from 'astro';

/**
 * Generated from PUBLIC_SITE_URL so canonical, sitemap and robots always agree
 * (the previous public/robots.txt hardcoded the github.io sitemap URL).
 * Search/retrieval agents are explicitly allowed. Training-only crawlers fall
 * under the wildcard group until the owner opts in/out explicitly.
 */
export const GET: APIRoute = () => {
  const site = (import.meta.env.PUBLIC_SITE_URL || 'https://dameforma.github.io').replace(/\/$/, '');
  const body = [
    'User-agent: *',
    'Allow: /',
    '',
    'User-agent: OAI-SearchBot',
    'User-agent: ChatGPT-User',
    'User-agent: Claude-SearchBot',
    'User-agent: Claude-User',
    'User-agent: PerplexityBot',
    'User-agent: Perplexity-User',
    'User-agent: Bingbot',
    'User-agent: Googlebot',
    'Allow: /',
    '',
    `Sitemap: ${site}/sitemap-index.xml`,
    ''
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
