import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { test, expect } from '@playwright/test';

const titles = { es: 'Placaje y ruck', en: 'Tackle and ruck' } as const;

for (const lang of ['es', 'en'] as const) {
  const url = `/${lang}/rules/tackle-ruck/cheatsheet/`;

  test(`${lang}: cheatsheet renders with the signals and has no horizontal overflow`, async ({ page }) => {
    await page.goto(url);
    await expect(page.locator('h1.sheet__title')).toContainText(titles[lang]);
    await expect(page.locator('.sheet__intent p')).not.toBeEmpty();
    await expect(page.locator('.sheet__svg svg')).toBeVisible();
    await expect(page.locator('.sheet__signal')).toHaveCount(4);
    await expect(page.locator('[data-action="print"]')).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test(`${lang}: lesson links to the cheatsheet`, async ({ page }) => {
    await page.goto(`/${lang}/rules/tackle-ruck/`);
    const link = page.locator('.step-text__sheet a');
    await expect(link).toHaveCount(1);
    await expect(link).toHaveAttribute('href', url);
  });
}

const lessonSlugs = readdirSync(fileURLToPath(new URL('../../src/content/lessons', import.meta.url))).filter(s => !s.startsWith('_'));

test('the lesson header shows why the rule exists, then the summary', async ({ page }) => {
  await page.goto('/es/rules/tackle-ruck/');
  await expect(page.locator('.lesson__lede dt')).toHaveText(['Para qué existe la regla', 'Aplicación']);
  await expect(page.locator('.lesson__application dd')).toContainText('montón de jugadores');
});

test('a cheatsheet keeps the course and cheatsheet cards, with itself marked', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/es/rules/tackle-ruck/cheatsheet/');
  await expect(page.locator('#course-tree .tree-card--course')).toBeVisible();
  const current = page.locator('#course-tree .tree-card--sheets [aria-current="page"]');
  await expect(current).toHaveAttribute('href', '/es/rules/tackle-ruck/cheatsheet/');
  await expect(page.locator('#course-tree .tree-card--course [aria-current]')).toHaveCount(0);
});

for (const lang of ['es', 'en'] as const) {
  test(`${lang}: every cheatsheet prints on one A4 page`, async ({ page }) => {
    test.setTimeout(120_000);
    const over: string[] = [];
    for (const slug of lessonSlugs) {
      await page.goto(`/${lang}/rules/${slug}/cheatsheet/`);
      await page.emulateMedia({ media: 'print' });
      const pdf = (await page.pdf({ format: 'A4' })).toString('latin1');
      const pages = pdf.match(/\/Type\s*\/Page[^s]/g)?.length ?? 0;
      if (pages !== 1) over.push(`${slug}: ${pages} pages`);
      await page.emulateMedia({ media: 'screen' });
    }
    expect(over).toEqual([]);
  });
}
