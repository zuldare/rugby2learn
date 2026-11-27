import type { Category, Scene } from '../../../../engine/types';

/** Fixture lesson used by the build smoke test (only loaded when R2L_FIXTURES=1). */
export const category: Category = 'basics';

const scene: Scene = {
  frame: { from: { x: 20, y: 20 }, to: { x: 40, y: 40 } },
  entities: [
    { id: 'p9', kind: 'player', team: 'a', number: 9, pos: { x: 26, y: 30 }, pose: 'standing', tone: 'neutral' },
    { id: 'p10', kind: 'player', team: 'a', number: 10, pos: { x: 24, y: 34 }, pose: 'standing', tone: 'neutral' },
    { id: 'p7', kind: 'player', team: 'b', number: 7, pos: { x: 32, y: 30 }, pose: 'standing', tone: 'neutral' },
    { id: 'ball', kind: 'ball', pos: { x: 26.5, y: 30 }, tone: 'accent' },
    { id: 'off', kind: 'line', label: 'offside', pos: { x: 28, y: 22 }, to: { x: 28, y: 38 }, tone: 'warn' },
  ],
  steps: [
    { id: 'intro', visible: ['p9', 'ball'], highlight: [], moves: [] },
    { id: 'interface', visible: ['p9', 'p10', 'ball'], highlight: ['p10'], moves: [] },
    { id: 'service', visible: ['p9', 'p10', 'p7', 'ball'], highlight: ['p7'], moves: [{ entity: 'p7', pos: { x: 30, y: 30 } }] },
    {
      id: 'request',
      visible: ['p9', 'p10', 'p7', 'ball'],
      highlight: ['ball'],
      moves: [{ entity: 'ball', pos: { x: 24.5, y: 34 }, arc: true }],
    },
    { id: 'strategies', visible: ['p9', 'p10', 'p7', 'ball', 'off'], highlight: ['off'], moves: [{ entity: 'p9', pose: 'ground' }], referee: { signal: 'penalty', law: { number: 15, key: 'ruck' }, outcome: 'penalty' } },
    { id: 'price', visible: ['p9', 'p10', 'p7', 'ball', 'off'], highlight: [], moves: [{ entity: 'p7', pos: { x: 29, y: 31 }, pose: 'bound' }], referee: { law: { number: 14, key: 'tackle' } } },
  ],
};

export default scene;
