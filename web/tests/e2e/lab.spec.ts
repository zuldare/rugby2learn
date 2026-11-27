import { expect, test } from '@playwright/test';

for (const theme of ['paper', 'blueprint', 'dark'] as const) {
  test(`figure lab renders on ${theme} without console errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (m) => {
      if (m.type() === 'error' && !/favicon|_vercel\/insights/.test(m.text())) errors.push(m.text());
    });
    await page.goto(`/lab/figuras/?theme=${theme}`);
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    await expect(page.locator('[data-gallery="styles"] svg.iso-scene')).toHaveCount(2);
    await expect(page.locator('[data-style="silhouette"] .fig-legs').first()).toBeVisible();
    await expect(page.locator('[data-gallery="signals"] svg.signal')).toHaveCount(8);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
    expect(errors).toEqual([]);
  });
}
