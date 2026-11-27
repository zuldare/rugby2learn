import { test, expect } from '@playwright/test';

test('no horizontal scroll and a collapsible referee panel at 360px (Review Focus 5)', async ({ page }) => {
  await page.goto('/es/rules/tackle-ruck/#step-release');
  for (const path of ['/es/rules/tackle-ruck/#step-release', '/es/rules/tackle-ruck/cheatsheet/']) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(360);
  }
  await page.goto('/es/rules/tackle-ruck/#step-release');
  const panel = page.locator('.referee-panel');
  await expect(panel).toHaveAttribute('data-open', 'false');
  await page.click('[data-action="toggle-referee"]');
  await expect(panel).toHaveAttribute('data-open', 'true');
  await expect(page.locator('.referee-step[data-step-id="release"] svg')).toBeVisible();
  await page.click('.step-panel [data-action="next"]');
  await expect(page.locator('[data-lesson]')).toHaveAttribute('data-step', 'ruck-forms');
});

test('referee panel starts collapsed before the lesson script runs', async ({ page }) => {
  await page.route('**/_astro/*.js', r => r.abort());
  await page.goto('/es/rules/tackle-ruck/#step-release');
  await expect(page.locator('.referee-steps')).toBeHidden();
});

test('without JS every step and the referee notes are shown', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 780 } });
  const page = await ctx.newPage();
  await page.goto('/es/rules/tackle-ruck/');
  await expect(page.locator('[data-lesson]')).not.toHaveAttribute('data-step', /.+/);
  await expect(page.locator('.step-text:visible')).toHaveCount(8);
  await expect(page.locator('.referee-steps')).toBeVisible();
  await ctx.close();
});

test('on a phone the pitch keeps readable shirt numbers: the stage pans, the page does not', async ({ page }) => {
  await page.goto('/es/rules/tackle-ruck/#step-joining');
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  const number = await page.locator('.iso-entity:not(.is-hidden) .fig-number').first().evaluate((t) => t.getBoundingClientRect().height);
  expect(number).toBeGreaterThanOrEqual(7);
});
