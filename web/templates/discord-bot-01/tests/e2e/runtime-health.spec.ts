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
  test(`${sitePage.name} has no browser runtime or local resource errors`, async ({
    page,
    baseURL,
  }) => {
    const runtimeErrors: string[] = [];
    const resourceErrors: string[] = [];
    const localOrigin = new URL(baseURL!).origin;

    page.on('pageerror', (error) => {
      runtimeErrors.push(error.message);
    });

    page.on('requestfailed', (request) => {
      if (new URL(request.url()).origin === localOrigin) {
        resourceErrors.push(
          `${request.method()} ${request.url()} failed: ${
            request.failure()?.errorText ?? 'Unknown error'
          }`,
        );
      }
    });

    page.on('response', (response) => {
      if (
        new URL(response.url()).origin === localOrigin &&
        response.status() >= 400
      ) {
        resourceErrors.push(
          `${response.status()} ${response.request().method()} ${response.url()}`,
        );
      }
    });

    const response = await page.goto(sitePage.path);

    expect(
      response?.ok(),
      `${sitePage.name} navigation failed`,
    ).toBeTruthy();

    await page.waitForLoadState('networkidle');

    expect(
      runtimeErrors,
      `${sitePage.name} browser runtime errors:\n${runtimeErrors.join('\n')}`,
    ).toEqual([]);

    expect(
      resourceErrors,
      `${sitePage.name} local resource errors:\n${resourceErrors.join('\n')}`,
    ).toEqual([]);
  });
}
