import type { Category, Scene } from '../../../engine/types';

export const category: Category = 'referee';

/** Cards and TMO (Law 9.29–9.30). Blue 6 commits foul play on red 10; the referee reviews and shows a card. */
const scene: Scene = {
  frame: { from: { x: 40, y: 22 }, to: { x: 62, y: 44 } },
  entities: [
    { id: 'a10', kind: 'player', team: 'a', number: 10, pos: { x: 48, y: 32 }, pose: 'standing', tone: 'neutral' },
    { id: 'b6', kind: 'player', team: 'b', number: 6, pos: { x: 52, y: 32 }, pose: 'standing', tone: 'neutral' },
    { id: 'b5', kind: 'player', team: 'b', number: 5, pos: { x: 55, y: 27 }, pose: 'standing', tone: 'neutral' },
    { id: 'ref', kind: 'referee', pos: { x: 51, y: 26 }, tone: 'neutral' },
    { id: 'ball', kind: 'ball', pos: { x: 48.3, y: 32.2 }, tone: 'accent' },
  ],
  steps: [
    {
      id: 'what-you-see',
      visible: ['a10', 'b6', 'ball', 'ref'],
      highlight: ['b6'],
      moves: [
        { entity: 'a10', pos: { x: 49.5, y: 32 }, pose: 'ground' },
        { entity: 'b6', pos: { x: 50.4, y: 32.3 } },
        { entity: 'ball', pos: { x: 49, y: 33 } },
      ],
      referee: { signal: 'high-tackle', law: { number: 9, key: 'foul-play' }, outcome: 'penalty' },
    },
    {
      id: 'tmo',
      visible: ['a10', 'b6', 'ball', 'ref'],
      highlight: ['ref'],
      moves: [{ entity: 'ref', pos: { x: 52, y: 29 } }],
      referee: { signal: 'tmo', law: { number: 9, key: 'foul-play' } },
    },
    {
      id: 'yellow',
      visible: ['a10', 'b6', 'ball', 'ref'],
      highlight: ['b6', 'ref'],
      moves: [{ entity: 'ref', pos: { x: 51.2, y: 31 } }],
      referee: { law: { number: 9, key: 'foul-play' }, outcome: 'penalty', card: 'yellow' },
    },
    {
      id: 'sin-bin',
      visible: ['a10', 'b6', 'b5', 'ball', 'ref'],
      highlight: ['b6'],
      moves: [
        { entity: 'b6', pos: { x: 58, y: 42 } },
        { entity: 'a10', pos: { x: 49.5, y: 32 }, pose: 'standing' },
      ],
      referee: { law: { number: 9, key: 'foul-play' }, card: 'yellow' },
    },
    {
      id: 'red',
      visible: ['a10', 'b6', 'b5', 'ball', 'ref'],
      highlight: ['ref'],
      moves: [{ entity: 'ref', pos: { x: 55, y: 38 } }],
      referee: { law: { number: 9, key: 'foul-play' }, outcome: 'penalty', card: 'red' },
    },
    {
      id: 'repeated',
      visible: ['a10', 'b5', 'ball', 'ref'],
      highlight: ['b5', 'ref'],
      moves: [{ entity: 'ref', pos: { x: 54, y: 28 } }],
      referee: { law: { number: 9, key: 'foul-play' }, outcome: 'penalty', card: 'yellow' },
    },
  ],
};

export default scene;
