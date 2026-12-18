import { test, expect, type Page } from '@playwright/test';

const password = process.env.ADMIN_PASSWORD || 'test-password-123';

async function signIn(page: Page) {
  await page.goto('/admin');
  await page.fill('input[name=password]', password);
  await page.click('button[type=submit]');
  await page.waitForURL('**/admin');
}

test('admin language toggle keeps everything typed in the new-project form', async ({ page }) => {
  await signIn(page);
  await page.goto('/admin/projects/new');

  const values: Record<string, string> = {
    titleAr: 'دفتر الاستوديو',
    titleEn: 'Studio Notebook',
    descriptionAr: 'دفتر هادئ للملاحظات.',
    descriptionEn: 'A quiet notebook for notes.',
    overviewAr: 'نظرة عامة مكتوبة للاختبار.',
    overviewEn: 'An overview written for the test.',
    challengeAr: 'الفكرة التي انطلق منها العمل.',
    challengeEn: 'The idea the work started from.',
    featuresAr: 'الميزة الأولى',
    featuresEn: 'The first feature',
  };
  for (const [name, value] of Object.entries(values)) await page.fill(`[name=${name}]`, value);
  await page.selectOption('[name=category]', 'design');

  await page.click('.admin-locale');
  await page.waitForLoadState('networkidle');

  expect(await page.evaluate(() => document.documentElement.dir)).toBe('ltr');
  for (const [name, value] of Object.entries(values)) {
    await expect(page.locator(`[name=${name}]`)).toHaveValue(value);
  }
  await expect(page.locator('[name=category]')).toHaveValue('design');

  // and back again
  await page.click('.admin-locale');
  await page.waitForLoadState('networkidle');
  for (const [name, value] of Object.entries(values)) {
    await expect(page.locator(`[name=${name}]`)).toHaveValue(value);
  }
});

test('admin language toggle keeps typed changes on the edit screen', async ({ page }) => {
  await signIn(page);
  await page.goto('/admin/projects/forma');
  await page.fill('[name=titleEn]', 'Edited title kept across the toggle');
  await page.fill('[name=overviewEn]', 'An edited overview that must survive the language switch.');

  await page.click('.admin-locale');
  await page.waitForLoadState('networkidle');

  await expect(page.locator('[name=titleEn]')).toHaveValue('Edited title kept across the toggle');
  await expect(page.locator('[name=overviewEn]')).toHaveValue('An edited overview that must survive the language switch.');
});

test('a draft stays off the public site until it is published', async ({ page }) => {
  await signIn(page);
  await page.goto('/admin/projects/new');

  const title = `Draft check ${Date.now()}`;
  await page.fill('[name=titleEn]', title);
  await page.fill('[name=titleAr]', 'مسودة اختبار');
  await page.fill('[name=descriptionEn]', 'A draft written by the test.');
  await page.fill('[name=descriptionAr]', 'مسودة كتبها الاختبار.');
  for (const field of ['overviewAr', 'challengeAr', 'featuresAr']) await page.fill(`[name=${field}]`, 'سطر.');
  for (const field of ['overviewEn', 'challengeEn', 'featuresEn']) await page.fill(`[name=${field}]`, 'Line.');

  await page.click('button[name=intent][value=draft]');
  await page.waitForURL('**/admin?saved=1');

  await expect(page.locator('.admin-draft')).toHaveCount(1);

  await page.goto('/en/work');
  await expect(page.locator('body')).not.toContainText(title);

  const sitemap = await (await page.request.get('/sitemap.xml')).text();
  expect(sitemap).not.toContain(title.toLowerCase().replace(/[^a-z0-9]+/g, '-'));

  await page.goto('/admin');
  await page.locator('.admin-table tbody tr', { hasText: title }).first().locator('a.admin-link').click();
  await page.click('button[name=intent][value=publish]');
  await page.waitForURL('**/admin?saved=1');

  await page.goto('/en/work');
  await expect(page.locator('body')).toContainText(title);
});
