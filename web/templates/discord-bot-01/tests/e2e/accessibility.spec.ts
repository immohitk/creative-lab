
import AxeBuilder from '@axe-core/playwright';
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
  test(`${sitePage.name} page has no automatically detectable accessibility violations`, async ({ page }) => {
    await page.goto(sitePage.path);

    const accessibilityScan = await new AxeBuilder({ page }).analyze();

    expect(
      accessibilityScan.violations,
      `${sitePage.name} accessibility violations:\n${JSON.stringify(
        accessibilityScan.violations,
        null,
        2,
      )}`,
    ).toEqual([]);
  });
}
