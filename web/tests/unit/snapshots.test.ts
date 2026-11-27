import { resolveSnapshots } from '../../src/engine/snapshots';
import type { Scene, SceneStep } from '../../src/engine/types';

function step(id: string, moves: SceneStep['moves'] = []): SceneStep {
  return { id, visible: ['p1', 'l1'], highlight: [], moves };
}

function scene(steps: SceneStep[]): Scene {
  return {
    frame: { from: { x: 0, y: 0 }, to: { x: 40, y: 70 } },
    entities: [
      { id: 'p1', kind: 'player', team: 'a', number: 12, pos: { x: 10, y: 20 }, pose: 'standing', tone: 'neutral' },
      { id: 'p2', kind: 'player', team: 'b', number: 7, pos: { x: 14, y: 20 }, tone: 'neutral' },
      { id: 'l1', kind: 'line', pos: { x: 20, y: 0 }, to: { x: 20, y: 70 }, tone: 'warn' },
    ],
    steps,
  };
}

test('step 0 starts from entity.pos and applies its own moves', () => {
  const snaps = resolveSnapshots(scene([step('s0', [{ entity: 'p1', pos: { x: 12, y: 20 } }])]));
  expect(snaps[0]!.p1!.pos).toEqual({ x: 12, y: 20 });
  expect(snaps[0]!.p2!.pos).toEqual({ x: 14, y: 20 });
});

test('moves accumulate: an entity keeps its last position in later steps', () => {
  const snaps = resolveSnapshots(scene([step('s0', [{ entity: 'p1', pos: { x: 12, y: 20 } }]), step('s1')]));
  expect(snaps[1]!.p1!.pos).toEqual({ x: 12, y: 20 });
});

test('pose and line end (to) fold independently of pos', () => {
  const snaps = resolveSnapshots(
    scene([step('s0'), step('s1', [{ entity: 'p1', pose: 'ground' }, { entity: 'l1', to: { x: 30, y: 70 } }])]),
  );
  expect(snaps[1]!.p1).toEqual({ pos: { x: 10, y: 20 }, pose: 'ground' });
  expect(snaps[1]!.l1).toEqual({ pos: { x: 20, y: 0 }, to: { x: 30, y: 70 } });
  expect(snaps[0]!.p1!.pose).toBe('standing');
});

test('every entity appears in every snapshot, visible or not', () => {
  const snaps = resolveSnapshots(scene([step('s0'), step('s1')]));
  for (const s of snaps) expect(Object.keys(s).sort()).toEqual(['l1', 'p1', 'p2']);
});

test('snapshots are independent objects (mutating one does not affect the next)', () => {
  const sc = scene([step('s0'), step('s1')]);
  const snaps = resolveSnapshots(sc);
  snaps[0]!.p1!.pos.x = 99;
  expect(snaps[1]!.p1!.pos.x).toBe(10);
  expect(sc.entities[0]!.pos.x).toBe(10);
});
