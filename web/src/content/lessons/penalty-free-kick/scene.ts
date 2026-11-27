import type { Category, Scene } from '../../../engine/types';

export const category: Category = 'referee';

/**
 * Penalty and free kick (Law 20). Red (team a, attacking +x) is awarded the kick at the mark (50, 58);
 * the touchline is at y = 70. Blue must retire 10 m towards its own try line (x = 60).
 */
const scene: Scene = {
  frame: { from: { x: 40, y: 44 }, to: { x: 66, y: 71 } },
  entities: [
    { id: 'a10', kind: 'player', team: 'a', number: 10, pos: { x: 46, y: 54 }, pose: 'standing', tone: 'neutral' },
    { id: 'a9', kind: 'player', team: 'a', number: 9, pos: { x: 47, y: 60 }, pose: 'standing', tone: 'neutral' },
    { id: 'b7', kind: 'player', team: 'b', number: 7, pos: { x: 52, y: 57 }, pose: 'standing', tone: 'neutral' },
    { id: 'b12', kind: 'player', team: 'b', number: 12, pos: { x: 54, y: 50 }, pose: 'standing', tone: 'neutral' },
    { id: 'ref', kind: 'referee', pos: { x: 50, y: 52 }, tone: 'neutral' },
    { id: 'ball', kind: 'ball', pos: { x: 50, y: 58 }, tone: 'accent' },
    { id: 'mark', kind: 'line', pos: { x: 50, y: 45 }, to: { x: 50, y: 69.5 }, tone: 'accent' },
    { id: 'ten', kind: 'line', pos: { x: 60, y: 45 }, to: { x: 60, y: 69.5 }, tone: 'warn' },
  ],
  steps: [
    {
      id: 'what-you-see',
      visible: ['a10', 'a9', 'b7', 'b12', 'ball', 'ref'],
      highlight: ['ref'],
      moves: [],
      referee: { signal: 'penalty', law: { number: 20, key: 'penalty-free-kick' }, outcome: 'penalty' },
    },
    {
      id: 'penalty-or-free-kick',
      visible: ['a10', 'a9', 'b7', 'b12', 'ball', 'ref'],
      highlight: ['ref'],
      moves: [],
      referee: { signal: 'free-kick', law: { number: 20, key: 'penalty-free-kick' }, outcome: 'free-kick' },
    },
    {
      id: 'the-mark',
      visible: ['a10', 'a9', 'b7', 'b12', 'ball', 'ref', 'mark'],
      highlight: ['mark', 'ball'],
      moves: [{ entity: 'a10', pos: { x: 48.5, y: 58 } }],
      referee: { law: { number: 20, key: 'penalty-free-kick' } },
    },
    {
      id: 'ten-metres',
      visible: ['a10', 'a9', 'b7', 'b12', 'ball', 'ref', 'mark', 'ten'],
      highlight: ['ten', 'b7', 'b12'],
      moves: [
        { entity: 'b7', pos: { x: 61, y: 57 } },
        { entity: 'b12', pos: { x: 61.5, y: 50 } },
      ],
      referee: { signal: 'offside-10m', law: { number: 20, key: 'penalty-free-kick' }, outcome: 'penalty' },
    },
    {
      id: 'options',
      visible: ['a10', 'a9', 'b7', 'b12', 'ball', 'ref', 'ten'],
      highlight: ['a10'],
      moves: [],
      referee: { law: { number: 20, key: 'penalty-free-kick' } },
    },
    {
      id: 'kick-to-touch',
      visible: ['a10', 'a9', 'b7', 'b12', 'ball', 'ref'],
      highlight: ['ball'],
      moves: [
        { entity: 'a10', pos: { x: 49.5, y: 57.5 } },
        { entity: 'ball', pos: { x: 64, y: 70.5 }, arc: 8 },
      ],
      referee: { law: { number: 18, key: 'lineout' }, outcome: 'lineout' },
    },
    {
      id: 'tap-and-go',
      visible: ['a10', 'a9', 'b7', 'b12', 'ball', 'ref'],
      highlight: ['a9', 'ball'],
      moves: [
        { entity: 'ball', pos: { x: 50.3, y: 58.3 } },
        { entity: 'a9', pos: { x: 54, y: 59 } },
      ],
      referee: { law: { number: 20, key: 'penalty-free-kick' } },
    },
    {
      id: 'free-kick',
      visible: ['a10', 'a9', 'b7', 'b12', 'ball', 'ref'],
      highlight: ['b7'],
      moves: [
        { entity: 'a9', pos: { x: 50.6, y: 58.6 } },
        { entity: 'ball', pos: { x: 50.9, y: 58.8 } },
        { entity: 'b7', pos: { x: 55, y: 58 } },
      ],
      referee: { signal: 'free-kick', law: { number: 20, key: 'penalty-free-kick' }, outcome: 'free-kick' },
    },
  ],
};

export default scene;
