import type { Category, Scene } from '../../../engine/types';

export const category: Category = 'set-pieces';

/**
 * Lineout (Law 18). Touchline at y = 0; the mark of touch is at x = 60. Red (team a, attacking +x)
 * throws in: its line stands half a metre on its own side of the mark (x = 59.5), blue at x = 60.5,
 * between the 5 m and 15 m lines. Non-participants stay 10 m back (x = 50 and x = 70).
 */
const scene: Scene = {
  frame: { from: { x: 46, y: -2 }, to: { x: 74, y: 22 } },
  entities: [
    { id: 'a2', kind: 'player', team: 'a', number: 2, pos: { x: 56, y: 4 }, pose: 'standing', tone: 'neutral' },
    { id: 'a4', kind: 'player', team: 'a', number: 4, pos: { x: 55, y: 8 }, pose: 'standing', tone: 'neutral' },
    { id: 'a5', kind: 'player', team: 'a', number: 5, pos: { x: 55, y: 10 }, pose: 'standing', tone: 'neutral' },
    { id: 'a6', kind: 'player', team: 'a', number: 6, pos: { x: 55, y: 12 }, pose: 'standing', tone: 'neutral' },
    { id: 'b4', kind: 'player', team: 'b', number: 4, pos: { x: 65, y: 8 }, pose: 'standing', tone: 'neutral' },
    { id: 'b5', kind: 'player', team: 'b', number: 5, pos: { x: 65, y: 10 }, pose: 'standing', tone: 'neutral' },
    { id: 'b6', kind: 'player', team: 'b', number: 6, pos: { x: 65, y: 12 }, pose: 'standing', tone: 'neutral' },
    { id: 'a9', kind: 'player', team: 'a', number: 9, pos: { x: 54, y: 16 }, pose: 'standing', tone: 'neutral' },
    { id: 'b10', kind: 'player', team: 'b', number: 10, pos: { x: 68, y: 14 }, pose: 'standing', tone: 'neutral' },
    { id: 'a10', kind: 'player', team: 'a', number: 10, pos: { x: 49, y: 19 }, pose: 'standing', tone: 'neutral' },
    { id: 'ref', kind: 'referee', pos: { x: 62, y: 18 }, tone: 'neutral' },
    { id: 'ball', kind: 'ball', pos: { x: 68.3, y: 14.2 }, tone: 'accent' },
    { id: 'off-a', kind: 'line', pos: { x: 50, y: 0 }, to: { x: 50, y: 21 }, tone: 'warn' },
    { id: 'off-b', kind: 'line', pos: { x: 70, y: 0 }, to: { x: 70, y: 21 }, tone: 'warn' },
  ],
  steps: [
    {
      id: 'what-you-see',
      visible: ['b10', 'ball', 'a10', 'ref'],
      highlight: ['ball'],
      moves: [{ entity: 'ball', pos: { x: 60.5, y: 1.5 }, arc: 6 }],
    },
    {
      id: 'in-touch',
      visible: ['b10', 'ball', 'a10', 'ref', 'a2'],
      highlight: ['ball', 'a2'],
      moves: [
        { entity: 'a2', pos: { x: 60, y: -1 } },
        { entity: 'ball', pos: { x: 60.3, y: -0.8 } },
      ],
      referee: { law: { number: 18, key: 'lineout' }, outcome: 'lineout' },
    },
    {
      id: 'quick-throw',
      visible: ['b10', 'ball', 'a10', 'ref', 'a2', 'a9'],
      highlight: ['a2', 'a9'],
      moves: [{ entity: 'a9', pos: { x: 56, y: 8 } }],
      referee: { law: { number: 18, key: 'lineout' } },
    },
    {
      id: 'formation',
      visible: ['a2', 'a4', 'a5', 'a6', 'b4', 'b5', 'b6', 'a9', 'ball', 'ref'],
      highlight: ['a4', 'a5', 'a6', 'b4', 'b5', 'b6'],
      moves: [
        { entity: 'a4', pos: { x: 59.5, y: 7 } },
        { entity: 'a5', pos: { x: 59.5, y: 9 } },
        { entity: 'a6', pos: { x: 59.5, y: 11 } },
        { entity: 'b4', pos: { x: 60.5, y: 7 } },
        { entity: 'b5', pos: { x: 60.5, y: 9 } },
        { entity: 'b6', pos: { x: 60.5, y: 11 } },
        { entity: 'a9', pos: { x: 58, y: 14 } },
      ],
      referee: { law: { number: 18, key: 'lineout' } },
    },
    {
      id: 'throw',
      visible: ['a2', 'a4', 'a5', 'a6', 'b4', 'b5', 'b6', 'a9', 'ball', 'ref'],
      highlight: ['a2', 'ball'],
      moves: [{ entity: 'ball', pos: { x: 60, y: 9, z: 3 }, arc: 1.5 }],
      referee: { signal: 'lineout-not-straight', law: { number: 18, key: 'lineout' } },
    },
    {
      id: 'lift',
      visible: ['a2', 'a4', 'a5', 'a6', 'b4', 'b5', 'b6', 'a9', 'ball', 'ref'],
      highlight: ['a5', 'a4', 'a6'],
      moves: [
        { entity: 'a5', pos: { x: 59.5, y: 9, z: 1.6 } },
        { entity: 'a4', pos: { x: 59.5, y: 8 } },
        { entity: 'a6', pos: { x: 59.5, y: 10 } },
        { entity: 'ball', pos: { x: 59.8, y: 9.2, z: 3.4 } },
      ],
      referee: { signal: 'early-lifting', law: { number: 18, key: 'lineout' }, outcome: 'free-kick' },
    },
    {
      id: 'offside-lines',
      visible: ['a2', 'a4', 'a5', 'a6', 'b4', 'b5', 'b6', 'a9', 'a10', 'b10', 'ball', 'ref', 'off-a', 'off-b'],
      highlight: ['off-a', 'off-b'],
      moves: [
        { entity: 'a10', pos: { x: 49, y: 17 } },
        { entity: 'b10', pos: { x: 71, y: 17 } },
      ],
      referee: { signal: 'offside-lineout', law: { number: 18, key: 'lineout' }, outcome: 'penalty' },
    },
    {
      id: 'ends',
      visible: ['a2', 'a4', 'a5', 'a6', 'b4', 'b5', 'b6', 'a9', 'a10', 'b10', 'ball', 'ref'],
      highlight: ['a9', 'ball'],
      moves: [
        { entity: 'a5', pos: { x: 59.5, y: 9 } },
        { entity: 'ball', pos: { x: 58.3, y: 14.2 }, arc: true },
      ],
      referee: { law: { number: 18, key: 'lineout' } },
    },
  ],
};

export default scene;
