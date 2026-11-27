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

test('silhouette style draws a human outline with legs; pawn stays the default', () => {
  const p = player('b');
  const pawn = figureMarkup(p, { pos: { x: 0, y: 0 } });
  const sil = figureMarkup(p, { pos: { x: 0, y: 0 } }, 'silhouette');
  expect(pawn).not.toContain('fig-legs');
  expect(sil).toContain('fig-legs');
  expect(sil).toContain('url(#team-b-stripes)');
  expect(sil).toMatch(/<text[^>]*>9<\/text>/);
  for (const pose of ['bound', 'ground'] as const) {
    expect(figureMarkup(p, { pos: { x: 0, y: 0 }, pose }, 'silhouette')).not.toEqual(sil);
  }
});
