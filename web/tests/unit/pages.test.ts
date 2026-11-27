import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const webRoot = resolve(__dirname, '../..');

test('build emits both locales with hreflang, step sections and svg', async () => {
  execSync('pnpm astro build', { cwd: webRoot, env: { ...process.env, R2L_FIXTURES: '1' } });
  for (const lang of ['es', 'en']) {
    const html = readFileSync(`${webRoot}/dist/${lang}/rules/demo/index.html`, 'utf8');
    expect(html).toContain(`<html lang="${lang}"`);
    expect(html).toContain('rel="alternate" hreflang="es"'); expect(html).toContain('rel="alternate" hreflang="en"');
    expect(html.match(/class="step-text"/g)?.length).toBe(6);
    expect(html).toContain('<svg'); expect(html).toContain('role="img"');
    expect(html).not.toContain('examples/');
    expect(html).not.toContain('code-panel');
  }
  expect(readFileSync(`${webRoot}/dist/index.html`, 'utf8')).toContain('<noscript>');
}, 120_000);

test('every page has a footer with the author LinkedIn and GitHub links', () => {
  for (const page of ['es/index.html', 'en/index.html', 'es/rules/demo/index.html', 'en/rules/demo/cheatsheet/index.html']) {
    const html = readFileSync(`${webRoot}/dist/${page}`, 'utf8');
    const footer = html.slice(html.indexOf('<footer class="site-footer"'), html.indexOf('</footer>'));
    expect(footer).toContain('href="https://www.linkedin.com/in/jaimehernandezortiz"');
    expect(footer).toContain('href="https://github.com/zuldare"');
    expect(footer).toContain('aria-label="LinkedIn"');
    expect(footer).toContain('aria-label="GitHub"');
  }
});

test('SEO and a11y basics on demo pages', () => {
  const html = readFileSync(`${webRoot}/dist/es/rules/demo/index.html`, 'utf8');
  expect(html).toMatch(/<link rel="canonical" href="https:\/\/rugby2learn\.vercel\.app\/es\/rules\/demo\/?"/);
  expect(html).toContain('hreflang="x-default" href="https://rugby2learn.vercel.app/"');
  expect(html).toContain('property="og:image" content="https://rugby2learn.vercel.app/og.png"');
  expect(html).toContain('name="twitter:card" content="summary_large_image"');
  expect(html).toContain('rel="icon"');
  expect(html).toMatch(/aria-describedby="describe-intro"/);
  expect(existsSync(`${webRoot}/dist/sitemap-index.xml`)).toBe(true);
  expect(existsSync(`${webRoot}/dist/og.png`)).toBe(true);
  expect(readFileSync(`${webRoot}/dist/robots.txt`, 'utf8')).toContain('Sitemap: https://rugby2learn.vercel.app/sitemap-index.xml');
  const root = readFileSync(`${webRoot}/dist/index.html`, 'utf8');
  expect(root).not.toContain('rel="canonical"');
  expect(root).toContain('hreflang="x-default" href="https://rugby2learn.vercel.app/"');
});

test('home lists the six start-here rules in order, unfinished ones as coming soon', () => {
  for (const lang of ['es', 'en'] as const) {
    const home = readFileSync(`${webRoot}/dist/${lang}/index.html`, 'utf8');
    expect(home).toContain(lang === 'es' ? 'Empieza aquí' : 'Start here');
    const start = home.slice(home.indexOf('class="start-here"'), home.indexOf('id="course-tree"'));
    const order = lang === 'es'
      ? ['Cómo se puntúa', 'El pase hacia atrás', 'Avant', 'Placaje y ruck', 'Fuera de juego', 'Melé']
      : ['How scoring works', 'Passing backwards', 'Knock-on', 'Tackle and ruck', 'Offside', 'Scrum'];
    const idx = order.map((n) => start.indexOf(`>${n}<`));
    expect(idx.every((i) => i > 0), idx.join()).toBe(true);
    expect([...idx].sort((a, b) => a - b)).toEqual(idx);
  }
});

test('course tree shows the 15 rules in 5 groups, links only finished lessons under /rules/', async () => {
  const { listLessons } = await import('../../src/lib/lessons');
  const { CATALOG } = await import('../../src/lib/catalog');
  const slugs = (await listLessons()).map((l) => l.slug);
  for (const lang of ['es', 'en'] as const) {
    const html = readFileSync(`${webRoot}/dist/${lang}/index.html`, 'utf8');
    const tree = html.slice(html.indexOf('tree-card--course'), html.indexOf('tree-card--sheets'));
    expect(tree.match(/class="course-tree__cat"/g)?.length).toBe(5);
    expect(tree).toContain(lang === 'es' ? 'Faltas que ves cada minuto' : 'Fouls you see every minute');
    for (const p of CATALOG) {
      expect(tree, p.slug).toContain(`>${p.name[lang]}<`);
      expect(tree.includes(`href="/${lang}/rules/${p.slug}/"`), p.slug).toBe(slugs.includes(p.slug));
    }
    expect(tree).not.toContain('/patterns/');
  }
});

test('donate placeholder URL is never published', () => {
  for (const page of ['es/index.html', 'en/rules/demo/index.html', 'es/rules/demo/cheatsheet/index.html']) {
    const html = readFileSync(`${webRoot}/dist/${page}`, 'utf8');
    expect(html, page).not.toContain('REPLACE_ME');
  }
});


test('referee panel: gesture + law when the step has a signal, law only without one, hidden when empty', () => {
  const html = readFileSync(`${webRoot}/dist/es/rules/demo/index.html`, 'utf8');
  const block = (id: string) => html.match(new RegExp(`<section[^>]*class="referee-step[^"]*"[^>]*data-step-id="${id}"[^>]*>([\\s\\S]*?)</section>`)) ?? null;
  const signal = block('strategies');
  expect(signal?.[0]).toContain('<svg');
  expect(signal?.[0]).toContain('Ley 15 · Ruck');
  expect(signal?.[0]).toContain('Golpe de castigo');
  const lawOnly = block('price');
  expect(lawOnly?.[0]).toContain('Ley 14 · Placaje');
  expect(lawOnly?.[0]).not.toContain('<svg');
  expect(html).toMatch(/<section[^>]*class="referee-step[^"]*"[^>]*data-step-id="intro"[^>]*hidden/);
  expect(html).toContain('[data-lesson][data-step="intro"] .referee-panel{display:none}');
});

test('tackle-ruck lesson: 8 steps, recap block with allowed / not allowed, related rules and the law links', () => {
  for (const lang of ['es', 'en'] as const) {
    const html = readFileSync(`${webRoot}/dist/${lang}/rules/tackle-ruck/index.html`, 'utf8');
    expect(html.match(/class="step-text"/g)?.length).toBe(8);
    const recap = html.slice(html.indexOf('class="lesson-recap"'), html.indexOf('</section>', html.indexOf('class="lesson-recap"')));
    expect(recap).toContain(lang === 'es' ? 'No se puede' : 'Not allowed');
    // Related rules link to the lesson when it exists, otherwise they read "coming soon".
    for (const slug of ['offside', 'maul', 'penalty-free-kick']) {
      const exists = existsSync(`${webRoot}/src/content/lessons/${slug}`);
      expect(recap.includes(`href="/${lang}/rules/${slug}/"`), slug).toBe(exists);
    }
    expect(recap).toContain('href="https://passport.world.rugby/laws-of-the-game/laws-by-number/15-ruck/"');
    expect(recap).toContain('href="https://passport.world.rugby/laws-of-the-game/laws-by-number/14-tackle/"');
  }
});

test('tackle-ruck cheatsheet lists every referee signal the lesson uses', () => {
  const html = readFileSync(`${webRoot}/dist/es/rules/tackle-ruck/cheatsheet/index.html`, 'utf8');
  for (const s of ['tackler-not-releasing', 'offside-ruck', 'joining-from-side', 'handling-in-ruck']) {
    expect(html, s).toContain(`signal--${s}`);
  }
  expect(html).toContain('Se puede');
  expect(html).toContain('<svg');
});

test('the pre-paint theme script defaults to paper and no longer follows prefers-color-scheme', () => {
  const html = readFileSync(`${webRoot}/dist/es/index.html`, 'utf8');
  expect(html).not.toContain('prefers-color-scheme');
  expect(html).toMatch(/t = 'paper'/);
});
