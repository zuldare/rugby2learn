import { figureBox, figureMarkup } from '../../src/engine/figures';
import type { Entity } from '../../src/engine/types';

const player = (team: 'a' | 'b'): Entity => ({ id: `p${team}`, kind: 'player', team, number: 9, pos: { x: 0, y: 0 }, tone: 'neutral' });

test('teams get different classes and team b is striped so they differ without colour', () => {
  const a = figureMarkup(player('a'), { pos: { x: 0, y: 0 } });
  const b = figureMarkup(player('b'), { pos: { x: 0, y: 0 } });
  expect(a).toContain('fig-body');
  expect(a).not.toContain('url(#team-b-stripes)');
  expect(b).toContain('url(#team-b-stripes)');
});

test('players show their shirt number', () => {
  expect(figureMarkup(player('a'), { pos: { x: 0, y: 0 } })).toMatch(/<text[^>]*>9<\/text>/);
});

test('bound and ground poses are lower than standing', () => {
  const h = (pose: 'standing' | 'bound' | 'ground') => {
    const b = figureBox(player('a'), { pos: { x: 0, y: 0 }, pose });
    return b.maxY - b.minY;
  };
  expect(h('bound')).toBeLessThan(h('standing'));
  expect(h('ground')).toBeLessThan(h('bound'));
});

test('figure box follows the projected position', () => {
  const at0 = figureBox(player('a'), { pos: { x: 0, y: 0 } });
  const at1 = figureBox(player('a'), { pos: { x: 1, y: 0 } });
  expect(at1.minX - at0.minX).toBeCloseTo(32);
  expect(at1.minY - at0.minY).toBeCloseTo(16);
});

test('referee and ball draw without team or number', () => {
  const ref = figureMarkup({ id: 'r', kind: 'referee', pos: { x: 0, y: 0 }, tone: 'neutral' }, { pos: { x: 0, y: 0 } });
  const ball = figureMarkup({ id: 'b', kind: 'ball', pos: { x: 0, y: 0 }, tone: 'accent' }, { pos: { x: 0, y: 0 } });
  expect(ref).toContain('fig-referee');
  expect(ball).toContain('fig-ball');
  expect(ref + ball).not.toMatch(/<text/);
});

test('players are drawn as silhouettes with legs (ADR 0001), one drawing per pose', () => {
  const p = player('b');
  const standing = figureMarkup(p, { pos: { x: 0, y: 0 } });
  expect(standing).toContain('fig-legs');
  expect(standing).toContain('url(#team-b-stripes)');
  for (const pose of ['bound', 'ground'] as const) {
    expect(figureMarkup(p, { pos: { x: 0, y: 0 }, pose })).not.toEqual(standing);
  }
});

test('super deformed: the head is at least as tall as the shirt and legs together (ADR 0001)', () => {
  const svg = figureMarkup(player('a'), { pos: { x: 0, y: 0 } });
  const r = Number(svg.match(/<circle class="fig-head"[^>]* r="([\d.]+)"/)![1]);
  const body = svg.match(/class="fig-body[^"]*"[^>]*/)![0];
  const h = body.match(/height="([\d.]+)"/)?.[1];
  const legs = 8;
  expect(2 * r).toBeGreaterThanOrEqual(Number(h) + legs);
  expect(svg).toMatch(/<text[^>]*>9<\/text>/);
});

test('posts draw two uprights and a crossbar, taller than a player', () => {
  const posts: Entity = { id: 'gp', kind: 'posts', pos: { x: 100, y: 35 }, tone: 'neutral' };
  const svg = figureMarkup(posts, { pos: posts.pos });
  expect(svg.match(/class="fig-post"/g)).toHaveLength(2);
  expect(svg).toContain('fig-crossbar');
  const box = figureBox(posts, { pos: posts.pos });
  const pb = figureBox(player('a'), { pos: posts.pos });
  expect(box.maxY - box.minY).toBeGreaterThan(pb.maxY - pb.minY);
});

test('retro sprite look: skin-toned face with hair and eyes, shirt, shorts and team socks', () => {
  const svg = figureMarkup(player('b'), { pos: { x: 0, y: 0 } });
  expect(svg).toContain('fig-hair');
  expect(svg).toContain('fig-shorts');
  expect(svg).toMatch(/class="fig-socks[^"]*"[^>]*url\(#team-b-stripes\)|class="fig-socks[^"]*"[^>]*var\(--team-b\)/);
  expect(svg).toMatch(/class="fig-head"[^>]*var\(--skin-\d\)/);
  expect(svg.match(/class="fig-eye"/g)?.length).toBe(2);
});

test('skin tone varies between players (by shirt number) so the squad is not uniform', () => {
  const tone = (n: number) => figureMarkup({ ...player('a'), number: n }, { pos: { x: 0, y: 0 } }).match(/var\((--skin-\d)\)/)![1];
  expect(new Set([1, 2, 3, 4].map(tone)).size).toBe(4);
});

test('team b faces the other way (mirrored) but its shirt number stays readable', () => {
  const b = figureMarkup(player('b'), { pos: { x: 0, y: 0 }, pose: 'bound' });
  const a = figureMarkup(player('a'), { pos: { x: 0, y: 0 }, pose: 'bound' });
  expect(b).toContain('transform="scale(-1 1)"');
  expect(a).not.toContain('scale(-1 1)');
  const text = b.slice(b.lastIndexOf('<text'));
  expect(b.indexOf('</g>')).toBeLessThan(b.lastIndexOf('<text')); // number drawn outside the mirrored group
  expect(text).toMatch(/>9<\/text>/);
});
