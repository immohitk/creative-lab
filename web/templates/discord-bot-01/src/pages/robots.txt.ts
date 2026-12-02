
import type { APIRoute } from 'astro';

const siteUrl = import.meta.env.SITE_URL?.trim();

export const GET: APIRoute = () => {
  const isProduction = Boolean(siteUrl);

  const robots = isProduction
    ? [
        'User-agent: *',
        'Allow: /',
        `Sitemap: ${new URL('/sitemap-index.xml', siteUrl).href}`,
      ]
    : [
        'User-agent: *',
        'Disallow: /',
      ];

  return new Response(`${robots.join('\n')}\n`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
