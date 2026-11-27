import { project } from '../../src/engine/iso';
import { fitViewBox, MARGIN, MAX_ASPECT, MIN_ZOOM, parseBox, renderScene, type ViewBox } from '../../src/engine/render';
import { resolveSnapshots } from '../../src/engine/snapshots';
import { scene } from './fixtures/scene';

const figureIds = (svg: string) => [...svg.matchAll(/<g class="iso-entity[^"]*" data-id="([^"]+)"/g)].map((m) => m[1]);
const groupOf = (svg: string, id: string) => svg.match(new RegExp(`<g class="iso-entity[^"]*" data-id="${id}"[^>]*>`))?.[0] ?? '';

test('one figure per entity with data-id, kind and team classes, and no literal colours', () => {
  const svg = renderScene(scene);
  expect(figureIds(svg).sort()).toEqual(scene.entities.map((e) => e.id).sort());
  expect(groupOf(svg, 'a9')).toContain('kind-player');
  expect(groupOf(svg, 'a9')).toContain('team-a');
  expect(groupOf(svg, 'b7')).toContain('team-b');
  expect(svg.replace(/<defs>.*<\/defs>/s, '')).not.toMatch(/#[0-9a-f]{3,6}\b/i);
});

test('data-snapshots holds one resolved snapshot per step', () => {
  const svg = renderScene(scene);
  const raw = svg.match(/data-snapshots="([^"]*)"/)?.[1] ?? '';
  const snaps = JSON.parse(raw.replace(/&quot;/g, '"').replace(/&amp;/g, '&'));
  expect(snaps).toHaveLength(scene.steps.length);
  expect(snaps).toEqual(resolveSnapshots(scene));
});

test('a baked step hides what is not visible and places figures at that step snapshot', () => {
  const svg = renderScene(scene, { step: 2 });
  expect(groupOf(svg, 'off')).toContain('is-hidden');
  expect(groupOf(svg, 'b7')).toContain('is-highlighted');
  const p = project({ x: 30, y: 30 });
  expect(groupOf(svg, 'b7')).toContain(`transform="translate(${p.sx} ${p.sy})"`);
});

test('pose classes follow the baked snapshot', () => {
  expect(groupOf(renderScene(scene, { step: 4 }), 'a10')).toContain('pose-ground');
  expect(groupOf(renderScene(scene, { step: 5 }), 'b7')).toContain('pose-bound');
  expect(groupOf(renderScene(scene, { step: 0 }), 'b7')).toContain('pose-standing');
});

test('lines and zones are drawn from their resolved ends', () => {
  const svg = renderScene(scene, { step: 4 });
  const a = project({ x: 28, y: 22 });
  const b = project({ x: 28, y: 39 });
  expect(svg).toContain(`d="M${a.sx},${a.sy} L${b.sx},${b.sy}"`);
  expect(groupOf(svg, 'gate')).toContain('kind-zone');
});

test('only the pitch lines inside the frame are drawn', () => {
  const svg = renderScene(scene); // frame x 20..40 → 22 m line in, 40 m (10 m) line at the edge, halfway (50) out
  expect(svg).toContain('data-pitch-line="x22"');
  expect(svg).not.toContain('data-pitch-line="x50"');
  expect(svg).not.toContain('data-pitch-line="y0"');
});

test('svg is accessible and frames the whole pitch window when no step is baked', () => {
  const svg = renderScene(scene, { label: 'Ruck', describedBy: 'describe-intro' });
  expect(svg).toMatch(/^<svg[^>]* role="img"/);
  expect(svg).toContain('aria-label="Ruck"');
  expect(svg).toContain('aria-describedby="describe-intro"');
  const vb = svg.match(/viewBox="([^"]+)"/)![1].split(' ').map(Number);
  const corners = [{ x: 20, y: 20 }, { x: 40, y: 20 }, { x: 20, y: 40 }, { x: 40, y: 40 }].map((c) => project(c));
  for (const c of corners) {
    expect(c.sx).toBeGreaterThanOrEqual(vb[0]!);
    expect(c.sx).toBeLessThanOrEqual(vb[0]! + vb[2]!);
  }
});

// Inherited framing helpers (spec §8, unchanged from patterns2learn).
test('fitViewBox frames the union, keeps aspect and never zooms past MIN_ZOOM', () => {
  const full: ViewBox = [0, 0, 1000, 500];
  const vb = fitViewBox([{ minX: 100, minY: 100, maxX: 140, maxY: 120 }], full);
  expect(vb[2] / vb[3]).toBeCloseTo(full[2] / full[3]);
  expect(vb[2]).toBeGreaterThanOrEqual(full[2] * MIN_ZOOM);
  expect(fitViewBox([], full)).toEqual(full);
  expect(MAX_ASPECT).toBe(2);
  expect(MARGIN).toBe(32);
});
test('parseBox', () => {
  expect(parseBox('1 2 3 4')).toEqual({ minX: 1, minY: 2, maxX: 3, maxY: 4 });
  expect(parseBox('x')).toBeNull();
});

test('the ball is filled with a token that stands out on the pitch', () => {
  expect(renderScene(scene, { step: 0 })).toContain('class="fig-ball"');
});

test('camera framing ignores lines and zones, which span the whole pitch window', async () => {
  const { visibleBoxes } = await import('../../src/engine/render');
  const snaps = resolveSnapshots(scene);
  const step = scene.steps[4]!; // offside line and gate zone are visible
  const boxes = visibleBoxes(scene, step, snaps[4]!);
  const figures = step.visible.filter((id) => !['off', 'gate'].includes(id));
  expect(boxes).toHaveLength(figures.length);
});

test('the pitch has mowing stripes inside the frame', () => {
  expect(renderScene(scene)).toContain('class="pitch-stripe"');
});
