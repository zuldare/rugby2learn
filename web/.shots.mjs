import { chromium } from '@playwright/test';
const [out, slug, ...ids] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/usr/bin/chromium' });
const p = await b.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
for (const id of ids) {
  await p.goto(`http://localhost:4321/es/rules/${slug}/#step-${id}`); await p.waitForTimeout(300);
  await p.locator('.iso-canvas').screenshot({ path: `${out}/${slug}-${id}.png` });
}
await b.close();
