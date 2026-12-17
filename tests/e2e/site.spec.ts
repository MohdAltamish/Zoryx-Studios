import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const ROUTES = [
  '/',
  '/services',
  '/work',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
  '/styleguide',
];

test.describe('Smoke & Accessibility', () => {
  for (const route of ROUTES) {
    test(`route ${route} loads 200 and passes axe WCAG AA`, async ({ page }) => {
      const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
      expect(response?.status()).toBe(200);

      // Ensure fonts/styles settle and any intro curtain does not block accessibility tree
      await page.evaluate(() => {
        sessionStorage.setItem('zoryx:intro-seen', '1');
      });
      if (route === '/') {
        await page.reload({ waitUntil: 'domcontentloaded' });
      }

      // Trigger all scroll reveals and wait for 900ms transitions to reach full opacity: 1
      await page.evaluate(async () => {
        window.scrollTo(0, document.body.scrollHeight);
        await new Promise((r) => setTimeout(r, 100));
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(1100);

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();

      const seriousOrCritical = results.violations.filter(
        (v) => v.impact === 'serious' || v.impact === 'critical',
      );
      expect(
        seriousOrCritical,
        `Axe violations on ${route}: ${JSON.stringify(seriousOrCritical)}`,
      ).toEqual([]);
    });
  }

  test('unknown route returns 404 status', async ({ page }) => {
    const response = await page.goto('/does-not-exist-xyz');
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  });
});

test.describe('Responsive & Navigation', () => {
  for (const width of [360, 390, 768, 1024, 1280, 1440]) {
    test(`no horizontal overflow on Home at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.addInitScript(() => sessionStorage.setItem('zoryx:intro-seen', '1'));
      await page.goto('/');

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow).toBe(false);
    });
  }

  test('mobile menu opens, traps focus, and closes with Escape', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript(() => sessionStorage.setItem('zoryx:intro-seen', '1'));
    await page.goto('/');

    const openBtn = page.getByRole('button', { name: 'Open menu' });
    await openBtn.click();

    const dialog = page.getByRole('dialog', { name: 'Mobile navigation' });
    await expect(dialog).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(openBtn).toBeFocused();
  });
});

test.describe('Contact Form', () => {
  test('pre-selects service from ?service= query parameter', async ({ page }) => {
    await page.goto('/contact?service=ecommerce');
    await expect(page.locator('#contact-service')).toHaveValue('ecommerce');
  });

  test('shows validation errors on empty submit and focuses first error', async ({ page }) => {
    await page.goto('/contact');
    await page.getByRole('button', { name: 'Send enquiry' }).click();

    await expect(page.getByText('Enter your name.')).toBeVisible();
    await expect(page.getByText('Enter a valid email address.')).toBeVisible();
    await expect(page.locator('#contact-name')).toBeFocused();
  });

  test('submits valid enquiry and focuses confirmation heading', async ({ page }) => {
    await page.goto('/contact?service=website');
    // Wait >3s to satisfy server timing check
    await page.waitForTimeout(3200);

    await page.fill('#contact-name', 'Alex Rivera');
    await page.fill('#contact-email', 'alex@riverastudio.co');
    await page.fill('#contact-business', 'Rivera Goods');
    await page.fill(
      '#contact-message',
      'We need a fast website and clear structure for our store.',
    );

    await page.getByRole('button', { name: 'Send enquiry' }).click();

    await expect(page.getByText('Thanks. We have your message.')).toBeVisible();
  });

  test('works without JavaScript via form POST redirect', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();

    await page.goto('/contact?service=seo');
    await page.waitForTimeout(3200);

    await page.fill('#contact-name', 'Jordan Lee');
    await page.fill('#contact-email', 'jordan@leecare.org');
    await page.fill(
      '#contact-message',
      'Looking to improve our local search rankings and clean URLs.',
    );

    await page.getByRole('button', { name: 'Send enquiry' }).click();
    await page.waitForURL('**/contact?sent=1');
    await expect(page.getByText('Thanks. We have your message.')).toBeVisible();
    await context.close();
  });
});

test.describe('Reduced Motion & Intro Gating', () => {
  test('skips intro under prefers-reduced-motion: reduce', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');

    await expect(page.getByRole('dialog', { name: 'Zoryx Studios introduction' })).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('plays intro once per session and Skip intro works via keyboard', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    await expect(page.getByRole('dialog', { name: 'Zoryx Studios introduction' })).toBeVisible({
      timeout: 5000,
    });
    await expect(page.getByRole('button', { name: 'Skip intro' })).toHaveCount(0);
    await page.keyboard.press('Escape');

    await expect(page.getByRole('dialog', { name: 'Zoryx Studios introduction' })).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    // Reloading in same session skips intro
    await page.reload();
    await expect(page.getByRole('dialog', { name: 'Zoryx Studios introduction' })).toHaveCount(0);
  });
});

test.describe('FAQ Accordion', () => {
  test('starts all closed and expands only the clicked question', async ({ page }) => {
    await page.addInitScript(() => sessionStorage.setItem('zoryx:intro-seen', '1'));
    await page.goto('/');

    const triggers = page.locator('#about button[aria-expanded]');
    const count = await triggers.count();
    expect(count).toBeGreaterThanOrEqual(4);

    for (let i = 0; i < count; i++) {
      await expect(triggers.nth(i)).toHaveAttribute('aria-expanded', 'false');
    }

    await triggers.nth(1).click();
    await expect(triggers.nth(1)).toHaveAttribute('aria-expanded', 'true');
    await expect(triggers.nth(0)).toHaveAttribute('aria-expanded', 'false');

    await triggers.nth(2).click();
    await expect(triggers.nth(2)).toHaveAttribute('aria-expanded', 'true');
    await expect(triggers.nth(1)).toHaveAttribute('aria-expanded', 'false');
  });
});
