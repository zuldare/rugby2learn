import type { Category, Scene } from '../../../engine/types';

export const category: Category = 'ground';

/**
 * Tackle and ruck (guion: docs/lessons/tackle-ruck-guion.md). Team a (red) attacks towards
 * x = 100. Metres; the offside lines are moved by hand so they sit on each team's hindmost foot.
 */
const ruckers = ['a12', 'b6', 'ball', 'ref', 'a4', 'b7'];

const scene: Scene = {
  frame: { from: { x: 28, y: 20 }, to: { x: 42, y: 38 } },
  entities: [
    { id: 'a12', kind: 'player', team: 'a', number: 12, pos: { x: 31, y: 30 }, pose: 'standing', tone: 'neutral' },
    { id: 'b6', kind: 'player', team: 'b', number: 6, pos: { x: 38, y: 30.5 }, pose: 'standing', tone: 'neutral' },
    { id: 'a4', kind: 'player', team: 'a', number: 4, pos: { x: 30, y: 27.5 }, pose: 'standing', tone: 'neutral' },
    { id: 'b7', kind: 'player', team: 'b', number: 7, pos: { x: 39.5, y: 28 }, pose: 'standing', tone: 'neutral' },
    { id: 'a5', kind: 'player', team: 'a', number: 5, pos: { x: 30, y: 25 }, pose: 'standing', tone: 'neutral' },
    { id: 'a9', kind: 'player', team: 'a', number: 9, pos: { x: 31.5, y: 33.5 }, pose: 'standing', tone: 'neutral' },
    { id: 'a10', kind: 'player', team: 'a', number: 10, pos: { x: 29.5, y: 35.5 }, pose: 'standing', tone: 'neutral' },
    { id: 'b3', kind: 'player', team: 'b', number: 3, pos: { x: 38.5, y: 26 }, pose: 'standing', tone: 'neutral' },
    { id: 'ref', kind: 'referee', pos: { x: 37.5, y: 23.5 }, tone: 'neutral' },
    { id: 'ball', kind: 'ball', pos: { x: 31.3, y: 30.2 }, tone: 'accent' },
    { id: 'off-a', kind: 'line', pos: { x: 34, y: 21 }, to: { x: 34, y: 37 }, tone: 'warn' },
    { id: 'off-b', kind: 'line', pos: { x: 36.6, y: 21 }, to: { x: 36.6, y: 37 }, tone: 'warn' },
  ],
  steps: [
    {
      id: 'carry',
      visible: ['a12', 'b6', 'ball'],
      highlight: ['a12'],
      moves: [
        { entity: 'a12', pos: { x: 34.5, y: 30 } },
        { entity: 'ball', pos: { x: 34.8, y: 30.2 } },
        { entity: 'b6', pos: { x: 36.6, y: 30.4 } },
      ],
    },
    {
      id: 'tackle',
      visible: ['a12', 'b6', 'ball', 'ref'],
      highlight: ['a12', 'b6'],
      moves: [
        { entity: 'a12', pos: { x: 35.4, y: 30 }, pose: 'ground' },
        { entity: 'b6', pos: { x: 35.9, y: 31 }, pose: 'ground' },
        { entity: 'ball', pos: { x: 35.6, y: 30.2 } },
      ],
      referee: { law: { number: 14, key: 'tackle' } },
    },
    {
      id: 'release',
      visible: ['a12', 'b6', 'ball', 'ref'],
      highlight: ['ball'],
      moves: [
        { entity: 'b6', pos: { x: 38.2, y: 33.6 }, pose: 'standing' },
        { entity: 'a12', pos: { x: 34.8, y: 33 } },
        { entity: 'ball', pos: { x: 35, y: 30 } },
      ],
      referee: { signal: 'tackler-not-releasing', law: { number: 14, key: 'tackle' }, outcome: 'penalty' },
    },
    {
      id: 'ruck-forms',
      visible: [...ruckers],
      highlight: ['a4', 'b7'],
      moves: [
        { entity: 'a4', pos: { x: 34.4, y: 29.8 }, pose: 'bound' },
        { entity: 'b7', pos: { x: 35.7, y: 30.1 }, pose: 'bound' },
      ],
      referee: { law: { number: 15, key: 'ruck' } },
    },
    {
      id: 'offside-lines',
      visible: [...ruckers, 'a9', 'b3', 'off-a', 'off-b'],
      highlight: ['off-a', 'off-b'],
      moves: [
        { entity: 'a9', pos: { x: 32.8, y: 31.4 } },
        { entity: 'b3', pos: { x: 37.8, y: 27.4 } },
      ],
      referee: { signal: 'offside-ruck', law: { number: 15, key: 'ruck' }, outcome: 'penalty' },
    },
    {
      id: 'joining',
      visible: [...ruckers, 'a9', 'b3', 'off-a', 'off-b', 'a5'],
      highlight: ['a5', 'off-a'],
      moves: [
        { entity: 'a5', pos: { x: 33.8, y: 28.4 }, pose: 'bound' },
        { entity: 'off-a', pos: { x: 33.3, y: 21 }, to: { x: 33.3, y: 37 } },
      ],
      referee: { signal: 'joining-from-side', law: { number: 15, key: 'ruck' }, outcome: 'penalty' },
    },
    {
      id: 'no-hands',
      visible: [...ruckers, 'a9', 'b3', 'off-a', 'off-b', 'a5'],
      highlight: ['ball'],
      moves: [{ entity: 'ball', pos: { x: 34, y: 30.3 } }],
      referee: { signal: 'handling-in-ruck', law: { number: 15, key: 'ruck' }, outcome: 'penalty' },
    },
    {
      id: 'use-it',
      visible: [...ruckers, 'a9', 'b3', 'a5', 'a10'],
      highlight: ['a9', 'ball'],
      moves: [
        { entity: 'a9', pos: { x: 33.2, y: 30.8 } },
        { entity: 'ball', pos: { x: 29.9, y: 35.3 }, arc: true },
      ],
      referee: { law: { number: 15, key: 'ruck' }, outcome: 'scrum' },
    },
  ],
};

export default scene;
