import type { Scene } from '../../../src/engine/types';

/** Shared 6-step rugby test scene: players move, one falls, the ball travels in an arc at step 3. */
export const arcStep = 3;

export const scene: Scene = {
  frame: { from: { x: 20, y: 20 }, to: { x: 40, y: 40 } },
  entities: [
    { id: 'a9', kind: 'player', team: 'a', number: 9, pos: { x: 26, y: 30 }, pose: 'standing', tone: 'neutral' },
    { id: 'a10', kind: 'player', team: 'a', number: 10, pos: { x: 24, y: 34 }, pose: 'standing', tone: 'neutral' },
    { id: 'b7', kind: 'player', team: 'b', number: 7, pos: { x: 32, y: 30 }, pose: 'standing', tone: 'neutral' },
    { id: 'ref', kind: 'referee', pos: { x: 30, y: 24 }, tone: 'neutral' },
    { id: 'ball', kind: 'ball', pos: { x: 26.5, y: 30 }, tone: 'accent' },
    { id: 'off', kind: 'line', pos: { x: 28, y: 22 }, to: { x: 28, y: 38 }, tone: 'warn' },
    { id: 'gate', kind: 'zone', pos: { x: 27, y: 29 }, to: { x: 28, y: 31 }, tone: 'accent' },
  ],
  steps: [
    { id: 'intro', visible: ['a9', 'ball'], highlight: [], moves: [] },
    { id: 'support', visible: ['a9', 'a10', 'ball'], highlight: ['a10'], moves: [] },
    { id: 'contest', visible: ['a9', 'a10', 'b7', 'ball', 'ref'], highlight: ['b7'], moves: [{ entity: 'b7', pos: { x: 30, y: 30 } }] },
    { id: 'pass', visible: ['a9', 'a10', 'b7', 'ball', 'ref'], highlight: ['ball'], moves: [{ entity: 'ball', pos: { x: 24.5, y: 34 }, arc: true }] },
    { id: 'tackle', visible: ['a9', 'a10', 'b7', 'ball', 'ref', 'off', 'gate'], highlight: ['off'], moves: [{ entity: 'a10', pose: 'ground' }, { entity: 'off', to: { x: 28, y: 39 } }] },
    { id: 'ruck', visible: ['a9', 'a10', 'b7', 'ball', 'ref', 'off', 'gate'], highlight: [], moves: [{ entity: 'b7', pos: { x: 29, y: 31 }, pose: 'bound' }] },
  ],
};
