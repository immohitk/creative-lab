
// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const siteUrl = process.env.SITE_URL?.trim();

let site;

if (siteUrl) {
  try {
    site = new URL(siteUrl);
  } catch {
    throw new Error('SITE_URL must be a valid absolute URL.');
  }

  if (site.protocol !== 'https:') {
    throw new Error('SITE_URL must use HTTPS.');
  }
}

export default defineConfig({
  ...(site ? { site: site.href } : {}),
  integrations: site ? [sitemap()] : [],
});
