import { expect, test } from '@playwright/test';

const pages = [
  { name: 'Home', path: '/' },
  { name: 'Features', path: '/features/' },
  { name: 'Commands', path: '/commands/' },
  { name: 'Documentation', path: '/docs/' },
  { name: 'Getting Started', path: '/getting-started/' },
  { name: 'FAQ', path: '/faq/' },
  { name: 'Changelog', path: '/changelog/' },
  { name: 'Support', path: '/support/' },
  { name: 'Privacy Policy', path: '/privacy/' },
  { name: 'Terms of Service', path: '/terms/' },
];

for (const sitePage of pages) {
  test(`${sitePage.name} has complete SEO metadata`, async ({ page }) => {
    await page.goto(sitePage.path);

    const metadata = await page.evaluate(() => ({
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.getAttribute('content'),
      themeColor: document.querySelector('meta[name="theme-color"]')?.getAttribute('content'),
      ogType: document.querySelector('meta[property="og:type"]')?.getAttribute('content'),
      ogSiteName: document.querySelector('meta[property="og:site_name"]')?.getAttribute('content'),
      ogTitle: document.querySelector('meta[property="og:title"]')?.getAttribute('content'),
      ogDescription: document.querySelector('meta[property="og:description"]')?.getAttribute('content'),
      ogLocale: document.querySelector('meta[property="og:locale"]')?.getAttribute('content'),
      twitterCard: document.querySelector('meta[name="twitter:card"]')?.getAttribute('content'),
      twitterTitle: document.querySelector('meta[name="twitter:title"]')?.getAttribute('content'),
      twitterDescription: document.querySelector('meta[name="twitter:description"]')?.getAttribute('content'),
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href'),
    }));

    expect(metadata.title.trim(), 'Page title must not be empty').not.toBe('');
    expect(metadata.description?.trim(), 'Meta description must not be empty').not.toBe('');
    expect(metadata.themeColor).toBe('#0b1020');

    expect(metadata.ogType).toBe('website');
    expect(metadata.ogSiteName).toBe('Nexora');
    expect(metadata.ogTitle).toBe(metadata.title);
    expect(metadata.ogDescription).toBe(metadata.description);
    expect(metadata.ogLocale).toBe('en_US');

    expect(metadata.twitterCard).toBe('summary');
    expect(metadata.twitterTitle).toBe(metadata.title);
    expect(metadata.twitterDescription).toBe(metadata.description);

    expect(metadata.canonical).toBeUndefined();
  });
}

test('all pages have unique page titles', async ({ page }) => {
  const titles: string[] = [];

  for (const sitePage of pages) {
    await page.goto(sitePage.path);
    titles.push(await page.title());
  }

  expect(new Set(titles).size).toBe(pages.length);
});
