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
  test(`${sitePage.name} page loads successfully`, async ({ page }) => {
    const response = await page.goto(sitePage.path);

    expect(response, 'Page should return a response').not.toBeNull();
    expect(response!.status()).toBe(200);

    await expect(page.locator('main')).toBeVisible();

    const title = await page.title();
    expect(title.trim().length).toBeGreaterThan(0);

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description?.trim().length).toBeGreaterThan(0);
  });
}
