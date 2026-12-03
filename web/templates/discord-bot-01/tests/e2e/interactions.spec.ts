import { expect, test } from '@playwright/test';

test.describe('Header navigation', () => {
  test('desktop navigation is visible', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'chromium-desktop');

    await page.goto('/');

    const navigation = page.locator('[data-navigation]');

    await expect(navigation).toBeVisible();
    await expect(navigation.getByRole('link', { name: 'Features', exact: true })).toBeVisible();
    await expect(navigation.getByRole('link', { name: 'Commands', exact: true })).toBeVisible();
    await expect(navigation.getByRole('link', { name: 'Documentation', exact: true })).toBeVisible();
    await expect(navigation.getByRole('link', { name: 'FAQ', exact: true })).toBeVisible();
  });

  test('mobile menu opens and closes with Escape', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'chromium-mobile');

    await page.goto('/');

    const toggle = page.locator('[data-menu-toggle]');
    const navigation = page.locator('[data-navigation]');

    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(navigation).toBeHidden();

    await toggle.click();

    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(toggle).toHaveAttribute('aria-label', 'Close navigation menu');
    await expect(navigation).toBeVisible();

    await page.keyboard.press('Escape');

    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toHaveAttribute('aria-label', 'Open navigation menu');
    await expect(navigation).toBeHidden();
    await expect(toggle).toBeFocused();
  });

  test('mobile menu closes after selecting a navigation link', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'chromium-mobile');

    await page.goto('/');

    const toggle = page.locator('[data-menu-toggle]');
    const navigation = page.locator('[data-navigation]');

    await toggle.click();
    await navigation.getByRole('link', { name: 'Commands' }).click();

    await expect(page).toHaveURL(/\/commands\/$/);
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(navigation).toBeHidden();
  });
});

test.describe('Commands directory', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/commands/');
  });

  test('search filters commands by text', async ({ page }) => {
    const search = page.locator('#command-search');
    const cards = page.locator('.command-card');

    await expect(cards).toHaveCount(24);

    await search.fill('/ban');

    await expect(page.locator('.command-card:visible')).toHaveCount(1);
    await expect(page.locator('.command-card:visible')).toHaveAttribute('data-command', '/ban');
    await expect(page.locator('#commands-results')).toContainText('Showing 1 of 24');
  });

  test('category filter displays only matching commands', async ({ page }) => {
    const moderation = page.getByRole('button', { name: 'Moderation', exact: true });

    await moderation.click();

    await expect(moderation).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.command-filter[aria-pressed="true"]')).toHaveCount(1);
    await expect(page.locator('.command-card:visible')).toHaveCount(5);

    await expect(page.locator('.command-card:visible').first()).toHaveAttribute(
      'data-category',
      'Moderation',
    );
  });

  test('empty state appears when no commands match', async ({ page }) => {
    await page.locator('#command-search').fill('no-such-command-xyz');

    await expect(page.locator('.command-card:visible')).toHaveCount(0);
    await expect(page.locator('#commands-empty')).toBeVisible();
    await expect(page.locator('#commands-results')).toContainText('Showing 0 of 24');
  });

  test('copy button writes command syntax to clipboard', async ({ page }) => {
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);

    const copyButton = page.locator('.command-copy').first();

    await copyButton.click();

    await expect(copyButton.locator('span')).toHaveText('Copied!');
    await expect(copyButton).toHaveAttribute('aria-label', 'Command syntax copied');

    const clipboardText = await page.evaluate(() => navigator.clipboard.readText());

    expect(clipboardText).toBe('/ban <user> [reason]');
    await expect(page.locator('#copy-status')).toHaveText(
      'Command syntax copied successfully.',
    );
  });
});

test.describe('FAQ interactions', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/faq/');
  });

  test('FAQ accordion opens and closes', async ({ page }) => {
    const item = page.locator('.faq-item').filter({
      has: page.getByText('What is Nexora?', { exact: true }),
    });

    const summary = item.locator('summary');

    await expect(item).not.toHaveAttribute('open', '');

    await summary.click();
    await expect(item).toHaveAttribute('open', '');

    await expect(item.locator('.faq-answer')).toContainText(
      'multipurpose Discord bot concept',
    );

    await summary.click();
    await expect(item).not.toHaveAttribute('open', '');
  });

  test('FAQ category links navigate to their sections', async ({ page }) => {
    await page.getByRole('link', { name: 'Privacy & Security' }).click();

    await expect(page).toHaveURL(/#privacy$/);
    await expect(page.locator('#privacy')).toBeVisible();
    await expect(page.locator('#privacy')).toHaveAttribute(
      'aria-labelledby',
      'privacy-title',
    );
  });
});
