import type { Category, Scene } from '../../../engine/types';

export const category: Category = 'referee';

/** Advantage (Law 7). Blue 12 knocks on; red (team a, attacking +x) picks up the loose ball. */
const scene: Scene = {
  frame: { from: { x: 38, y: 22 }, to: { x: 66, y: 44 } },
  entities: [
    { id: 'b12', kind: 'player', team: 'b', number: 12, pos: { x: 51, y: 31 }, pose: 'standing', tone: 'neutral' },
    { id: 'b13', kind: 'player', team: 'b', number: 13, pos: { x: 54, y: 37 }, pose: 'standing', tone: 'neutral' },
    { id: 'a12', kind: 'player', team: 'a', number: 12, pos: { x: 45, y: 32 }, pose: 'standing', tone: 'neutral' },
    { id: 'a10', kind: 'player', team: 'a', number: 10, pos: { x: 42, y: 27 }, pose: 'standing', tone: 'neutral' },
    { id: 'ref', kind: 'referee', pos: { x: 47, y: 25 }, tone: 'neutral' },
    { id: 'ball', kind: 'ball', pos: { x: 51.2, y: 31.2, z: 0.9 }, tone: 'accent' },
  ],
  steps: [
    {
      id: 'what-you-see',
      visible: ['b12', 'b13', 'a12', 'a10', 'ball', 'ref'],
      highlight: ['ball'],
      moves: [{ entity: 'ball', pos: { x: 49.5, y: 31.6 }, arc: 1 }],
      referee: { signal: 'knock-forward', law: { number: 11, key: 'knock-on' } },
    },
    {
      id: 'what-it-is',
      visible: ['b12', 'b13', 'a12', 'a10', 'ball', 'ref'],
      highlight: ['ref'],
      moves: [],
      referee: { signal: 'advantage', law: { number: 7, key: 'advantage' }, outcome: 'play-on' },
    },
    {
      id: 'tactical',
      visible: ['b12', 'b13', 'a12', 'a10', 'ball', 'ref'],
      highlight: ['a12'],
      moves: [
        { entity: 'a12', pos: { x: 49.2, y: 31.8 } },
        { entity: 'ball', pos: { x: 49.5, y: 32 } },
      ],
      referee: { signal: 'advantage', law: { number: 7, key: 'advantage' }, outcome: 'play-on' },
    },
    {
      id: 'gained',
      visible: ['b12', 'b13', 'a12', 'a10', 'ball', 'ref'],
      highlight: ['a12', 'ref'],
      moves: [
        { entity: 'a12', pos: { x: 58, y: 34 } },
        { entity: 'ball', pos: { x: 58.3, y: 34.2 } },
        { entity: 'b13', pos: { x: 57, y: 38 } },
        { entity: 'ref', pos: { x: 54, y: 28 } },
      ],
      referee: { law: { number: 7, key: 'advantage' }, outcome: 'advantage-played' },
    },
    {
      id: 'not-gained',
      visible: ['b12', 'b13', 'a12', 'a10', 'ball', 'ref'],
      highlight: ['ref'],
      moves: [
        { entity: 'a12', pos: { x: 50.5, y: 32 }, pose: 'ground' },
        { entity: 'b13', pos: { x: 51.3, y: 32.6 }, pose: 'ground' },
        { entity: 'ball', pos: { x: 50, y: 32.4 } },
        { entity: 'ref', pos: { x: 49, y: 28 } },
      ],
      referee: { signal: 'scrum', law: { number: 7, key: 'advantage' }, outcome: 'scrum' },
    },
    {
      id: 'free-play',
      visible: ['b12', 'b13', 'a12', 'a10', 'ball', 'ref'],
      highlight: ['a10', 'ball'],
      moves: [
        { entity: 'a12', pos: { x: 47, y: 30 }, pose: 'standing' },
        { entity: 'b13', pos: { x: 54, y: 37 }, pose: 'standing' },
        { entity: 'ball', pos: { x: 64, y: 40 }, arc: 6 },
      ],
      referee: { signal: 'advantage', law: { number: 7, key: 'advantage' }, outcome: 'play-on' },
    },
    {
      id: 'not-applied',
      visible: ['b12', 'b13', 'a12', 'a10', 'ball', 'ref'],
      highlight: ['ref'],
      moves: [{ entity: 'ref', pos: { x: 52, y: 26 } }],
      referee: { law: { number: 7, key: 'advantage' } },
    },
  ],
};

export default scene;
