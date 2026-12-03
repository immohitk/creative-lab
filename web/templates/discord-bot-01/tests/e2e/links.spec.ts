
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
  test(`${sitePage.name} has valid internal links and anchors`, async ({ page, baseURL }) => {
    await page.goto(sitePage.path);

    const links = await page.locator('a[href]').evaluateAll((anchors) =>
      anchors.map((anchor) => ({
        href: (anchor as HTMLAnchorElement).getAttribute('href') ?? '',
        target: (anchor as HTMLAnchorElement).target,
      })),
    );

    const brokenLinks: string[] = [];

    for (const link of links) {
      const href = link.href.trim();

      if (
        !href ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('javascript:') ||
        href.startsWith('data:')
      ) {
        continue;
      }

      let destination: URL;

      try {
        destination = new URL(href, new URL(sitePage.path, baseURL));
      } catch {
        brokenLinks.push(`Invalid URL: ${href}`);
        continue;
      }

      if (destination.origin !== new URL(baseURL!).origin) {
        continue;
      }

      const destinationResponse = await page.request.get(
        `${destination.pathname}${destination.search}`,
      );

      if (!destinationResponse.ok()) {
        brokenLinks.push(
          `${href} returned HTTP ${destinationResponse.status()}`,
        );
        continue;
      }

      if (destination.hash) {
        const destinationPage = await page.context().newPage();

        try {
          await destinationPage.goto(
            `${destination.pathname}${destination.search}`,
          );

          const anchorId = decodeURIComponent(destination.hash.slice(1));

          const anchorExists = await destinationPage.evaluate((id) => {
            return Boolean(
              document.getElementById(id) ||
              document.getElementsByName(id).length,
            );
          }, anchorId);

          if (!anchorExists) {
            brokenLinks.push(
              `${href} points to a missing anchor: ${anchorId}`,
            );
          }
        } finally {
          await destinationPage.close();
        }
      }
    }

    expect(
      brokenLinks,
      `${sitePage.name} has broken internal links:\n${brokenLinks.join('\n')}`,
    ).toEqual([]);
  });
}
