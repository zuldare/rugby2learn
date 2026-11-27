import type { Category, Scene } from '../../../engine/types';

export const category: Category = 'ground';

/** Maul (Law 16). Red 8 carries towards x = 100 and is held up on his feet by blue 6. */
const scene: Scene = {
  frame: { from: { x: 40, y: 22 }, to: { x: 62, y: 42 } },
  entities: [
    { id: 'a8', kind: 'player', team: 'a', number: 8, pos: { x: 46, y: 32 }, pose: 'standing', tone: 'neutral' },
    { id: 'b6', kind: 'player', team: 'b', number: 6, pos: { x: 54, y: 32 }, pose: 'standing', tone: 'neutral' },
    { id: 'a4', kind: 'player', team: 'a', number: 4, pos: { x: 44, y: 29 }, pose: 'standing', tone: 'neutral' },
    { id: 'a5', kind: 'player', team: 'a', number: 5, pos: { x: 43, y: 35 }, pose: 'standing', tone: 'neutral' },
    { id: 'b7', kind: 'player', team: 'b', number: 7, pos: { x: 56, y: 29 }, pose: 'standing', tone: 'neutral' },
    { id: 'a9', kind: 'player', team: 'a', number: 9, pos: { x: 44, y: 38 }, pose: 'standing', tone: 'neutral' },
    { id: 'b9', kind: 'player', team: 'b', number: 9, pos: { x: 57, y: 38 }, pose: 'standing', tone: 'neutral' },
    { id: 'ref', kind: 'referee', pos: { x: 51, y: 25 }, tone: 'neutral' },
    { id: 'ball', kind: 'ball', pos: { x: 46.3, y: 32.2, z: 0.9 }, tone: 'accent' },
    { id: 'off-a', kind: 'line', pos: { x: 48.4, y: 23 }, to: { x: 48.4, y: 41 }, tone: 'warn' },
    { id: 'off-b', kind: 'line', pos: { x: 51.6, y: 23 }, to: { x: 51.6, y: 41 }, tone: 'warn' },
  ],
  steps: [
    {
      id: 'what-you-see',
      visible: ['a8', 'b6', 'a4', 'a5', 'b7', 'ball'],
      highlight: ['a8'],
      moves: [
        { entity: 'a8', pos: { x: 50, y: 32 } },
        { entity: 'ball', pos: { x: 50.3, y: 32.2, z: 0.9 } },
        { entity: 'b6', pos: { x: 51, y: 32 } },
      ],
    },
    {
      id: 'forms',
      visible: ['a8', 'b6', 'a4', 'a5', 'b7', 'ball', 'ref'],
      highlight: ['a8', 'b6', 'a4'],
      moves: [{ entity: 'a4', pos: { x: 49, y: 32.6 }, pose: 'bound' }],
      referee: { law: { number: 16, key: 'maul' } },
    },
    {
      id: 'offside-lines',
      visible: ['a8', 'b6', 'a4', 'a5', 'b7', 'a9', 'b9', 'ball', 'ref', 'off-a', 'off-b'],
      highlight: ['off-a', 'off-b'],
      moves: [
        { entity: 'a9', pos: { x: 46, y: 35 } },
        { entity: 'b9', pos: { x: 54, y: 35 } },
      ],
      referee: { signal: 'offside-ruck', law: { number: 16, key: 'maul' }, outcome: 'penalty' },
    },
    {
      id: 'joining',
      visible: ['a8', 'b6', 'a4', 'a5', 'b7', 'a9', 'b9', 'ball', 'ref', 'off-a', 'off-b'],
      highlight: ['a5', 'b7'],
      moves: [
        { entity: 'a5', pos: { x: 48.6, y: 31.5 }, pose: 'bound' },
        { entity: 'b7', pos: { x: 52, y: 31.4 }, pose: 'bound' },
        { entity: 'off-a', pos: { x: 47.9, y: 23 }, to: { x: 47.9, y: 41 } },
        { entity: 'off-b', pos: { x: 52.6, y: 23 }, to: { x: 52.6, y: 41 } },
      ],
      referee: { signal: 'joining-from-side', law: { number: 16, key: 'maul' }, outcome: 'penalty' },
    },
    {
      id: 'drive',
      visible: ['a8', 'b6', 'a4', 'a5', 'b7', 'a9', 'b9', 'ball', 'ref', 'off-a', 'off-b'],
      highlight: ['ball'],
      moves: [
        { entity: 'a8', pos: { x: 51.5, y: 32 } },
        { entity: 'b6', pos: { x: 52.5, y: 32 } },
        { entity: 'a4', pos: { x: 50.5, y: 32.6 } },
        { entity: 'a5', pos: { x: 50.1, y: 31.5 } },
        { entity: 'b7', pos: { x: 53.5, y: 31.4 } },
        { entity: 'ball', pos: { x: 49.8, y: 32, z: 0.9 } },
        { entity: 'off-a', pos: { x: 49.4, y: 23 }, to: { x: 49.4, y: 41 } },
        { entity: 'off-b', pos: { x: 54.1, y: 23 }, to: { x: 54.1, y: 41 } },
        { entity: 'a9', pos: { x: 47.5, y: 35 } },
        { entity: 'b9', pos: { x: 55.5, y: 35 } },
      ],
      referee: { law: { number: 16, key: 'maul' } },
    },
    {
      id: 'use-it',
      visible: ['a8', 'b6', 'a4', 'a5', 'b7', 'a9', 'b9', 'ball', 'ref', 'off-a', 'off-b'],
      highlight: ['ref', 'a9'],
      moves: [{ entity: 'ref', pos: { x: 52, y: 28 } }],
      referee: { law: { number: 16, key: 'maul' }, outcome: 'scrum' },
    },
    {
      id: 'collapse',
      visible: ['a8', 'b6', 'a4', 'a5', 'b7', 'a9', 'b9', 'ball', 'ref', 'off-a', 'off-b'],
      highlight: ['b7'],
      moves: [{ entity: 'b7', pos: { x: 53.2, y: 31.4 }, pose: 'ground' }],
      referee: { signal: 'collapsing', law: { number: 16, key: 'maul' }, outcome: 'penalty' },
    },
    {
      id: 'ends',
      visible: ['a8', 'b6', 'a4', 'a5', 'b7', 'a9', 'b9', 'ball', 'ref'],
      highlight: ['a9', 'ball'],
      moves: [
        { entity: 'b7', pos: { x: 53.5, y: 31.4 }, pose: 'bound' },
        { entity: 'a9', pos: { x: 49, y: 33.5 } },
        { entity: 'ball', pos: { x: 49.3, y: 33.7 } },
      ],
      referee: { signal: 'unplayable-maul', law: { number: 16, key: 'maul' }, outcome: 'scrum' },
    },
  ],
};

export default scene;
