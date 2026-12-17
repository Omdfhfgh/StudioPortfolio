import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { projects } from '../../src/content/projects';

const paths = ['', '/work', '/services', '/about', '/contact', '/privacy', ...projects.map((project) => `/work/${project.slug}`)];
const routes = ['en', 'ar'].flatMap((locale) => paths.map((path) => `/${locale}${path}`));

for (const route of routes) {
  test(`${route} renders a usable page`, async ({ page }) => {
    const response = await page.goto(route);
    expect(response?.ok()).toBeTruthy();
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('h1').first()).toBeVisible();
    expect(await page.locator('img').count()).toBeGreaterThan(0);
    await expect(page.locator('html')).toHaveAttribute('lang', route.split('/')[1]);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(`${route}$`));
    await expect(page.locator('link[hreflang="en"]')).toHaveCount(1);
    await expect(page.locator('link[hreflang="ar"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /^https?:\/\//);
  });
}

test('work filters update the visible project set', async ({ page }) => {
  await page.goto('/en/work');
  const allCards = page.locator('.project-card');
  const initial = await allCards.count();
  await page.getByRole('button', { name: /Mobile applications/ }).click();
  await expect(page.locator('.project-card')).toHaveCount(1);
  expect(initial).toBeGreaterThan(1);
});

test('language switcher changes direction and route', async ({ page }) => {
  await page.goto('/en/contact');
  await page.getByRole('button', { name: 'Switch to Arabic' }).click();
  await expect(page).toHaveURL(/\/ar\/contact$/);
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
});

test('contact form shows localized client validation', async ({ page }) => {
  await page.goto('/ar/contact');
  await page.getByRole('button', { name: 'أرسل رسالتك' }).click();
  await expect(page.locator('.form-feedback--error')).toContainText('يرجى');
});

for (const locale of ['en', 'ar']) {
  for (const path of ['', '/work', '/services', '/about', '/contact', '/privacy', '/work/forma-objects']) {
    test(`${locale}${path} has no serious accessibility or runtime errors`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addInitScript(() => sessionStorage.setItem('studio-intro-seen', '1'));
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];
      const failedRequests: string[] = [];
      page.on('console', (message) => { if (message.type() === 'error') consoleErrors.push(message.text()); });
      page.on('pageerror', (error) => pageErrors.push(error.message));
      page.on('requestfailed', (request) => failedRequests.push(`${request.method()} ${request.url()}`));
      const route = `/${locale}${path}`;
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('h1')).toHaveCSS('opacity', '1');
      const axe = await new AxeBuilder({ page }).analyze();
      const serious = axe.violations.filter((violation) => violation.impact === 'serious' || violation.impact === 'critical');
      expect(serious.map(({ id, nodes }) => ({ id, nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })) })), `${route} accessibility violations`).toEqual([]);
      expect(consoleErrors).toEqual([]);
      expect(pageErrors).toEqual([]);
      expect(failedRequests).toEqual([]);
    });
  }

  for (const width of [375, 768, 1440]) {
    test(`${locale} layouts fit a ${width}px viewport`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addInitScript(() => sessionStorage.setItem('studio-intro-seen', '1'));
      for (const path of ['', '/work', '/services', '/about', '/contact', '/privacy', '/work/forma-objects']) {
        await page.goto(`/${locale}${path}`);
        await page.evaluate(() => document.fonts.ready);
        expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(width);
        const heading = await page.locator('h1').boundingBox();
        expect(heading?.x, path).toBeGreaterThanOrEqual(0);
        expect((heading?.x || 0) + (heading?.width || 0), path).toBeLessThanOrEqual(width);
        if (!path && width !== 768) await page.screenshot({ path: `test-results/home-${locale}-${width}.png`, fullPage: true });
      }
    });
  }

  test(`${locale} mobile menu supports keyboard and language switching`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`/${locale}`);
    const trigger = page.locator('.menu-button');
    await trigger.click();
    const menu = page.getByRole('dialog');
    await expect(menu).toBeVisible();
    await expect(menu.locator('a').first()).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    expect(await menu.evaluate((element) => element.contains(document.activeElement))).toBe(true);
    await page.keyboard.press('Escape');
    await expect(menu).toHaveCount(0);
    await expect(trigger).toBeFocused();
    await trigger.click();
    await menu.locator('a[href$="/work"]').click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/work$`));
    await expect(menu).toHaveCount(0);
    await trigger.click();
    await menu.locator('.mobile-menu__language').click();
    await expect(page).toHaveURL(new RegExp(`/${locale === 'en' ? 'ar' : 'en'}/work$`));
    await expect(menu).toHaveCount(0);
  });

  test(`${locale} gallery supports next, keyboard, and focus restoration`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`/${locale}/work/forma-objects`);
    const trigger = page.locator('.gallery-item').first();
    await trigger.click();
    const viewer = page.getByRole('dialog');
    await expect(viewer).toBeVisible();
    await expect(viewer.locator('img')).toHaveAttribute('alt', projects[0].gallery[0].alt[locale as 'en' | 'ar']);
    await viewer.getByRole('button', { name: locale === 'ar' ? 'الصورة التالية' : 'Next image', exact: true }).click();
    await expect(viewer.locator('img')).toHaveAttribute('alt', projects[0].gallery[1].alt[locale as 'en' | 'ar']);
    await page.keyboard.press(locale === 'ar' ? 'ArrowRight' : 'ArrowLeft');
    await expect(viewer.locator('img')).toHaveAttribute('alt', projects[0].gallery[0].alt[locale as 'en' | 'ar']);
    await viewer.locator('.lightbox__close').focus();
    await page.keyboard.press('Shift+Tab');
    expect(await viewer.evaluate((element) => element.contains(document.activeElement))).toBe(true);
    await page.keyboard.press('Escape');
    await expect(viewer).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });
}

test('production security headers, share assets, and crawler endpoints respond', async ({ request }) => {
  const response = await request.get('/en');
  const headers = response.headers();
  expect(headers['x-content-type-options']).toBe('nosniff');
  expect(headers['x-frame-options']).toBe('DENY');
  expect(headers['content-security-policy']).toContain("frame-ancestors 'none'");
  expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
  expect(headers['permissions-policy']).toContain('camera=()');
  expect(headers['strict-transport-security']).toContain('max-age=');
  expect(headers['x-powered-by']).toBeUndefined();
  for (const path of ['/sitemap.xml', '/robots.txt', '/manifest.webmanifest', '/icon.svg', '/images/share.png']) {
    expect((await request.get(path)).ok(), path).toBe(true);
  }
  const root = await request.get('/', { maxRedirects: 0 });
  expect([307, 308]).toContain(root.status());
  expect(root.headers().location).toMatch(/\/en\/?$/);
  expect((await request.get('/en/work/missing-project')).status()).toBe(404);
});

test('contact API rejects malformed, cross-origin, and oversized requests', async ({ request }) => {
  expect((await request.get('/api/contact')).status()).toBe(405);
  expect((await request.post('/api/contact', { data: {} })).status()).toBe(400);
  expect((await request.post('/api/contact', { headers: { origin: 'https://untrusted.example' }, data: {} })).status()).toBe(403);
  expect((await request.post('/api/contact', { headers: { 'content-type': 'text/plain' }, data: '{}' })).status()).toBe(415);
  expect((await request.post('/api/contact', { data: { message: 'x'.repeat(40_000) } })).status()).toBe(413);
});
