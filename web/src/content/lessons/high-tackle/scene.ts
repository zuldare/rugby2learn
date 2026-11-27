import type { Category, Scene } from '../../../engine/types';

export const category: Category = 'common-fouls';

/** High tackles and dangerous play (Law 9, Law 14.1). Red 10 carries towards x = 100; blue 7 tackles. */
const scene: Scene = {
  frame: { from: { x: 40, y: 22 }, to: { x: 62, y: 42 } },
  entities: [
    { id: 'a10', kind: 'player', team: 'a', number: 10, pos: { x: 44, y: 32 }, pose: 'standing', tone: 'neutral' },
    { id: 'b7', kind: 'player', team: 'b', number: 7, pos: { x: 55, y: 32 }, pose: 'standing', tone: 'neutral' },
    { id: 'a14', kind: 'player', team: 'a', number: 14, pos: { x: 46, y: 38 }, pose: 'standing', tone: 'neutral' },
    { id: 'b11', kind: 'player', team: 'b', number: 11, pos: { x: 56, y: 38 }, pose: 'standing', tone: 'neutral' },
    { id: 'ref', kind: 'referee', pos: { x: 51, y: 25 }, tone: 'neutral' },
    { id: 'ball', kind: 'ball', pos: { x: 44.3, y: 32.2 }, tone: 'accent' },
  ],
  steps: [
    {
      id: 'what-you-see',
      visible: ['a10', 'b7', 'ball', 'ref'],
      highlight: ['b7'],
      moves: [
        { entity: 'a10', pos: { x: 49, y: 32 } },
        { entity: 'ball', pos: { x: 49.3, y: 32.2 } },
        { entity: 'b7', pos: { x: 50.5, y: 32 } },
      ],
    },
    {
      id: 'sanction-line',
      visible: ['a10', 'b7', 'ball', 'ref'],
      highlight: ['a10'],
      moves: [],
      referee: { law: { number: 14, key: 'tackle' } },
    },
    {
      id: 'legal',
      visible: ['a10', 'b7', 'ball', 'ref'],
      highlight: ['b7'],
      moves: [
        { entity: 'a10', pos: { x: 50, y: 32 }, pose: 'ground' },
        { entity: 'b7', pos: { x: 50.6, y: 32.8 }, pose: 'ground' },
        { entity: 'ball', pos: { x: 49.4, y: 32 } },
      ],
      referee: { law: { number: 14, key: 'tackle' }, outcome: 'play-on' },
    },
    {
      id: 'high',
      visible: ['a10', 'b7', 'ball', 'ref'],
      highlight: ['b7', 'ref'],
      moves: [
        { entity: 'a10', pos: { x: 49, y: 32 }, pose: 'standing' },
        { entity: 'b7', pos: { x: 50.2, y: 32 }, pose: 'standing' },
        { entity: 'ball', pos: { x: 49.3, y: 32.2 } },
      ],
      referee: { signal: 'high-tackle', law: { number: 9, key: 'foul-play' }, outcome: 'penalty' },
    },
    {
      id: 'cards',
      visible: ['a10', 'b7', 'ball', 'ref'],
      highlight: ['ref'],
      moves: [
        { entity: 'a10', pos: { x: 49, y: 32 }, pose: 'ground' },
        { entity: 'ref', pos: { x: 51.5, y: 30 } },
      ],
      referee: { law: { number: 9, key: 'foul-play' }, outcome: 'penalty', card: 'yellow' },
    },
    {
      id: 'in-the-air',
      visible: ['a14', 'b11', 'ball', 'ref'],
      highlight: ['a14', 'b11'],
      moves: [
        { entity: 'a14', pos: { x: 49.4, y: 37.2, z: 1 } },
        { entity: 'ball', pos: { x: 49.6, y: 37.4, z: 2.4 } },
        { entity: 'b11', pos: { x: 51.2, y: 39 } },
      ],
      referee: { law: { number: 9, key: 'foul-play' }, outcome: 'penalty' },
    },
    {
      id: 'tmo',
      visible: ['a10', 'b7', 'a14', 'b11', 'ball', 'ref'],
      highlight: ['ref'],
      moves: [
        { entity: 'a14', pos: { x: 50, y: 38 }, pose: 'ground' },
        { entity: 'b11', pos: { x: 51.4, y: 38.4 } },
        { entity: 'ball', pos: { x: 51, y: 37 } },
        { entity: 'ref', pos: { x: 54, y: 34 } },
      ],
      referee: { law: { number: 9, key: 'foul-play' }, outcome: 'penalty', card: 'red' },
    },
  ],
};

export default scene;
