import { test, expect } from '@playwright/test';

for (const lang of ['es', 'en'])
  for (const theme of ['paper', 'blueprint', 'dark'])
    test(`${lang}/${theme}: walk all steps with keyboard`, async ({ page }) => {
      await page.addInitScript(t => localStorage.setItem('r2l:theme', JSON.stringify(t)), theme);
      await page.goto(`/${lang}/rules/tackle-ruck/`);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      const lesson = page.locator('[data-lesson="tackle-ruck"]');
      await lesson.focus();
      for (let i = 1; i < 8; i++) await page.keyboard.press('ArrowRight');
      await expect(lesson).toHaveAttribute('data-step', 'use-it');
      await expect(page.locator('.step-text[data-step-id="use-it"]')).toBeVisible();
      await expect(page.locator('.step-text[data-step-id="carry"]')).toBeHidden();
    });

test('progress survives reload', async ({ page }) => {
  await page.goto('/en/rules/tackle-ruck/');
  await page.click('[data-action="next"]');
  await page.click('[data-action="next"]');
  await page.reload();
  await expect(page.locator('[data-lesson]')).toHaveAttribute('data-step', 'release');
});

test('works with storage blocked', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } });
  });
  await page.goto('/en/rules/tackle-ruck/');
  await page.click('[data-action="next"]');
  await expect(page.locator('[data-lesson]')).toHaveAttribute('data-step', 'tackle');
  expect(errors).toEqual([]);
});

test('root redirects by browser language', async ({ browser }) => {
  const ctx = await browser.newContext({ locale: 'es-ES' });
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page).toHaveURL(/\/es\/$/);
  await ctx.close();
});

test('arrow keys on quiz radios move the selection, not the lesson step', async ({ page }) => {
  await page.goto('/en/rules/tackle-ruck/');
  const lesson = page.locator('[data-lesson]');
  await expect(lesson).toHaveAttribute('data-step', 'carry');
  const first = page.locator('input[name="q0"]').first();
  await first.check();
  await first.focus();
  await page.keyboard.press('ArrowDown');
  await expect(lesson).toHaveAttribute('data-step', 'carry');
  await expect(page.locator('input[name="q0"]').nth(1)).toBeChecked();
  await expect(page.locator('input[name="q0"]').nth(1)).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(lesson).toHaveAttribute('data-step', 'carry');
  await expect(page.locator('input[name="q0"]').nth(2)).toBeChecked();
});

test('a malformed #step- hash does not break the lesson', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('/en/rules/tackle-ruck/#step-%E0%A4%A');
  const lesson = page.locator('[data-lesson]');
  await expect(lesson).toHaveAttribute('data-step', 'carry');
  await page.click('[data-action="next"]');
  await expect(lesson).toHaveAttribute('data-step', 'tackle');
  expect(errors).toEqual([]);
});

test('a #step- deep link opens that step', async ({ page }) => {
  await page.goto('/en/rules/tackle-ruck/#step-offside-lines');
  await expect(page.locator('[data-lesson]')).toHaveAttribute('data-step', 'offside-lines');
  await expect(page.locator('.step-text[data-step-id="offside-lines"]')).toBeVisible();
  await expect(page.locator('.step-text[data-step-id="carry"]')).toBeHidden();
});

test.describe('first paint, before the lesson script runs', () => {
  test.beforeEach(async ({ page }) => {
    // Simulates the window between HTML parse and module execution.
    await page.route('**/_astro/*.js', r => r.abort());
  });

  test('shows only the first step and its diagram snapshot', async ({ page }) => {
    await page.goto('/en/rules/tackle-ruck/');
    await expect(page.locator('[data-lesson]')).toHaveAttribute('data-step', 'carry');
    await expect(page.locator('.step-text:visible')).toHaveCount(1);
    await expect(page.locator('.step-text[data-step-id="carry"]')).toBeVisible();
    const shown = await page.locator('.iso-entity:not(.is-hidden)').evaluateAll(els => els.map(e => (e as HTMLElement).dataset.id).sort());
    expect(shown).toEqual(['a12', 'b6', 'ball']);
    await expect(page.locator('.referee-panel')).toBeHidden(); // step 1 has no referee data
  });

  test('resolves a saved step', async ({ page }) => {
    await page.addInitScript(() =>
      localStorage.setItem('r2l:progress', JSON.stringify({ lessons: { 'tackle-ruck': { step: 2, done: false } } })),
    );
    await page.goto('/en/rules/tackle-ruck/');
    await expect(page.locator('[data-lesson]')).toHaveAttribute('data-step', 'release');
    await expect(page.locator('.step-text:visible')).toHaveCount(1);
  });

  test('a valid hash wins over the saved step', async ({ page }) => {
    await page.addInitScript(() =>
      localStorage.setItem('r2l:progress', JSON.stringify({ lessons: { 'tackle-ruck': { step: 2, done: false } } })),
    );
    await page.goto('/en/rules/tackle-ruck/#step-joining');
    await expect(page.locator('[data-lesson]')).toHaveAttribute('data-step', 'joining');
  });
});

test('on a short viewport the sticky step panel keeps Next reachable', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 600 });
  await page.goto('/en/rules/tackle-ruck/#step-offside-lines');
  await page.evaluate(() => window.scrollTo(0, 400));
  const panel = await page.locator('.step-panel').boundingBox();
  expect(panel!.y + panel!.height).toBeLessThanOrEqual(600);
  const next = await page.locator('.step-panel [data-action="next"]').boundingBox();
  expect(next!.y + next!.height).toBeLessThanOrEqual(600);
  await page.click('.step-panel [data-action="next"]');
  await expect(page.locator('[data-lesson]')).toHaveAttribute('data-step', 'joining');
});

test.describe('with motion enabled', () => {
  test.use({ reducedMotion: 'no-preference' });

  test('rapid ArrowRight presses mid-animation settle every player on the last step snapshot', async ({ page }) => {
    await page.goto('/en/rules/tackle-ruck/');
    const lesson = page.locator('[data-lesson]');
    await lesson.focus();
    for (let i = 0; i < 4; i++) await page.keyboard.press('ArrowRight', { delay: 60 });
    await expect(lesson).toHaveAttribute('data-step', 'offside-lines');
    await page.waitForTimeout(1200);
    const live = await page.locator('.iso-entities .iso-entity').evaluateAll((els) => Object.fromEntries(els.map((e) => [(e as HTMLElement).dataset.id, e.getAttribute('transform')])));
    await page.reload(); // the static render of the saved step bakes the same snapshot
    await expect(lesson).toHaveAttribute('data-step', 'offside-lines');
    const baked = await page.locator('.iso-entities .iso-entity').evaluateAll((els) => Object.fromEntries(els.map((e) => [(e as HTMLElement).dataset.id, e.getAttribute('transform')])));
    expect(live).toEqual(baked);
  });
});

test('the theme button cycles paper → blueprint → dark → paper and remembers it', async ({ page }) => {
  await page.addInitScript(() => { if (!sessionStorage.getItem('seeded')) { localStorage.setItem('r2l:theme', '"paper"'); sessionStorage.setItem('seeded', '1'); } });
  await page.goto('/es/rules/tackle-ruck/');
  const html = page.locator('html');
  const btn = page.locator('[data-action="toggle-theme"]');
  await expect(html).toHaveAttribute('data-theme', 'paper');
  await expect(btn).toContainText('Tema blueprint');
  await btn.click();
  await expect(html).toHaveAttribute('data-theme', 'blueprint');
  await expect(btn).toContainText('Tema oscuro');
  await btn.click();
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await expect(btn).toContainText('Tema papel');
  await page.reload();
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await btn.click();
  await expect(html).toHaveAttribute('data-theme', 'paper');
});

for (const width of [1440, 375])
  test(`no step text overflows its panel sideways, in any lesson or language (${width}px)`, async ({ page }) => {
    test.setTimeout(360_000);   // walks every step of every lesson in two languages; grows with the course
    const { readdirSync } = await import('node:fs');
    const slugs = readdirSync('src/content/lessons').filter((d) => !d.startsWith('_'));
    await page.setViewportSize({ width, height: 900 });
    const offenders: string[] = [];
    for (const lang of ['es', 'en'])
      for (const slug of slugs) {
        await page.goto(`/${lang}/rules/${slug}/`);
        const ids = await page.locator('.step-text').evaluateAll((els) => els.map((e) => e.getAttribute('data-step-id')));
        for (const id of ids) {
          await page.evaluate((step) => { location.hash = `step-${step}`; }, id);
          await expect(page.locator(`.step-text[data-step-id="${id}"]`)).toBeVisible();
          const over = await page.locator('.step-panel').evaluate((p) => p.scrollWidth - p.clientWidth);
          if (over > 1) offenders.push(`${lang}/${slug}#${id} (+${over}px)`);
        }
      }
    expect(offenders).toEqual([]);
  });

test('the sticky step panel never covers the quiz, which sits in its own card', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/es/rules/tackle-ruck/');
  const quiz = page.locator('.quiz-section');
  for (const target of ['.quiz-section__title', '.quiz-q:nth-of-type(2)', '.quiz__actions']) {
    await page.locator(target).first().evaluate((el) => el.scrollIntoView({ block: 'start' }));
    const panel = await page.locator('.step-panel').boundingBox();
    const q = await quiz.boundingBox();
    const overlap = panel && q
      && panel.x < q.x + q.width && q.x < panel.x + panel.width
      && panel.y < q.y + q.height && q.y < panel.y + panel.height;
    expect(overlap, `step panel overlaps the quiz at ${target}`).toBeFalsy();
  }
  const card = await quiz.evaluate((el) => {
    const s = getComputedStyle(el);
    return { border: parseFloat(s.borderTopWidth), bg: s.backgroundColor };
  });
  expect(card.border).toBeGreaterThan(0);
  expect(card.bg).not.toBe('rgba(0, 0, 0, 0)');
});

test('the course tree is a card whose course and categories fold, remembering what was folded', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/es/rules/tackle-ruck/');
  const tree = page.locator('#course-tree .tree-card--course');
  const card = await tree.evaluate((el) => parseFloat(getComputedStyle(el).borderTopWidth));
  expect(card).toBeGreaterThan(0);

  const basics = tree.locator('details[data-tree-key="basics"]');
  const scoring = basics.locator('.course-tree__item').first();
  await expect(scoring).toBeVisible();
  await basics.locator('summary').click();                          // fold one category
  await expect(scoring).toBeHidden();
  await expect(tree.locator('a[data-lesson-link="tackle-ruck"]')).toBeVisible();

  await tree.locator('details[data-tree-key="ground"] > summary').click();      // fold the current lesson's category
  await page.reload();
  await expect(scoring).toBeHidden();                                           // remembered
  await expect(tree.locator('a[data-lesson-link="tackle-ruck"]')).toBeVisible(); // but the current one opens again

  await tree.locator('details[data-tree-key="root"] > summary').click();        // fold the whole course
  await expect(tree.locator('a[data-lesson-link="tackle-ruck"]')).toBeHidden();
  await tree.locator('details[data-tree-key="root"] > summary').click();
  await expect(tree.locator('a[data-lesson-link="tackle-ruck"]')).toBeVisible();
});

test('a cheatsheets card mirrors the course tree in its own colour and folds on its own', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/es/rules/tackle-ruck/');
  const course = page.locator('#course-tree .tree-card--course');
  const sheets = page.locator('#course-tree .tree-card--sheets');
  await expect(sheets.locator('.course-tree__title')).toHaveText('Chuletas');
  const colour = (l: typeof course) => l.evaluate((el) => getComputedStyle(el).borderTopColor);
  expect(await colour(sheets)).not.toBe(await colour(course));
  const link = sheets.locator('a[href="/es/rules/tackle-ruck/cheatsheet/"]');
  await link.scrollIntoViewIfNeeded();
  await expect(link).toBeVisible();
  await sheets.locator('details[data-tree-key="sheets:ground"] > summary').click();
  await expect(link).toBeHidden();
  await expect(course.locator('a[data-lesson-link="tackle-ruck"]')).toBeVisible(); // folding one card leaves the other alone
  await sheets.locator('details[data-tree-key="sheets:ground"] > summary').click();
  await link.click();
  await expect(page).toHaveURL(/\/es\/rules\/tackle-ruck\/cheatsheet\/$/);
});

test('the camera frames each step without changing the canvas height', async ({ page }) => {
  await page.goto('/es/rules/tackle-ruck/');
  const svg = page.locator('.iso-scene');
  const read = async () => svg.evaluate((el) => ({
    vb: el.getAttribute('viewBox')!.split(' ').map(Number),
    full: el.getAttribute('data-full-view')!.split(' ').map(Number),
    h: Math.round(el.getBoundingClientRect().height),
  }));
  const first = await read();
  expect(first.vb[2]).toBeLessThan(first.full[2]);                         // step 1 is zoomed in
  expect(first.vb[2] / first.vb[3]).toBeCloseTo(first.full[2] / first.full[3], 2);
  for (const id of ['offside-lines', 'use-it']) {
    await page.evaluate((s) => { location.hash = `step-${s}`; }, id);
    await page.waitForTimeout(600);
    const now = await read();
    expect(now.vb[2] / now.vb[3]).toBeCloseTo(first.full[2] / first.full[3], 2); // same aspect: the canvas never jumps
    expect(now.vb[2]).toBeLessThanOrEqual(now.full[2] + 0.5);
    expect(now.h).toBe(first.h);
  }
});

for (const width of [320, 768, 1024, 1280, 1920])
  test(`no page scrolls sideways at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['/es/', '/en/', '/es/rules/tackle-ruck/', '/en/rules/tackle-ruck/', '/es/rules/tackle-ruck/cheatsheet/', '/lab/figuras/']) {
      await page.goto(path);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(over, path).toBeLessThanOrEqual(0);
    }
  });

test('End jumps to the last step; the referee panel shows the signal of each step', async ({ page }) => {
  await page.goto('/es/rules/tackle-ruck/');
  const lesson = page.locator('[data-lesson]');
  await lesson.focus();
  await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight'); // release
  const release = page.locator('.referee-step[data-step-id="release"]');
  await expect(release).toBeVisible();
  await expect(release.locator('svg.signal--tackler-not-releasing')).toBeVisible();
  await expect(release).toContainText('Golpe de castigo');
  await page.keyboard.press('End');
  await expect(lesson).toHaveAttribute('data-step', 'use-it');
  const last = page.locator('.referee-step[data-step-id="use-it"]');
  await expect(last).toContainText('Ley 15 · Ruck');
  await expect(last).toContainText('Melé');
  await expect(last.locator('svg')).toHaveCount(0);
});

test('reload restores the saved step with the players where that step puts them (Review Focus 1)', async ({ page }) => {
  await page.goto('/en/rules/tackle-ruck/');
  for (let i = 0; i < 5; i++) await page.click('.step-panel [data-action="next"]');
  await expect(page.locator('[data-lesson]')).toHaveAttribute('data-step', 'joining');
  const before = await page.locator('[data-id="a5"]').getAttribute('transform');
  expect(JSON.parse(await page.evaluate(() => localStorage.getItem('r2l:progress')!)).lessons['tackle-ruck'].step).toBe(5);
  await page.reload();
  await expect(page.locator('[data-lesson]')).toHaveAttribute('data-step', 'joining');
  await expect(page.locator('[data-id="a5"]')).toHaveAttribute('transform', before!);
  await expect(page.locator('[data-id="a5"]')).not.toHaveClass(/is-hidden/);
});
