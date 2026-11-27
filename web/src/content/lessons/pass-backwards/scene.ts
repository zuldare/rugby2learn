import type { Category, Scene } from '../../../engine/types';

export const category: Category = 'basics';

/**
 * Passing backwards (Law 11 and the definition of "throw forward"). Team a (red) attacks towards x = 100.
 * The backs stand in a staircase so every pass goes sideways or back while the line runs forward.
 */
const scene: Scene = {
  frame: { from: { x: 38, y: 18 }, to: { x: 64, y: 46 } },
  entities: [
    { id: 'a9', kind: 'player', team: 'a', number: 9, pos: { x: 50, y: 23 }, pose: 'standing', tone: 'neutral' },
    { id: 'a10', kind: 'player', team: 'a', number: 10, pos: { x: 47.5, y: 27.5 }, pose: 'standing', tone: 'neutral' },
    { id: 'a12', kind: 'player', team: 'a', number: 12, pos: { x: 45.5, y: 32 }, pose: 'standing', tone: 'neutral' },
    { id: 'a13', kind: 'player', team: 'a', number: 13, pos: { x: 43.5, y: 36.5 }, pose: 'standing', tone: 'neutral' },
    { id: 'a14', kind: 'player', team: 'a', number: 14, pos: { x: 57, y: 41.5 }, pose: 'standing', tone: 'neutral' },
    { id: 'b10', kind: 'player', team: 'b', number: 10, pos: { x: 59, y: 27 }, pose: 'standing', tone: 'neutral' },
    { id: 'b12', kind: 'player', team: 'b', number: 12, pos: { x: 59, y: 32 }, pose: 'standing', tone: 'neutral' },
    { id: 'b13', kind: 'player', team: 'b', number: 13, pos: { x: 59, y: 37 }, pose: 'standing', tone: 'neutral' },
    { id: 'ref', kind: 'referee', pos: { x: 52, y: 42 }, tone: 'neutral' },
    { id: 'ball', kind: 'ball', pos: { x: 50.3, y: 23.2 }, tone: 'accent' },
    { id: 'pass-line', kind: 'line', pos: { x: 50, y: 19 }, to: { x: 50, y: 45 }, tone: 'accent' },
  ],
  steps: [
    {
      id: 'what-you-see',
      visible: ['a9', 'a10', 'a12', 'a13', 'b10', 'b12', 'b13', 'ball'],
      highlight: ['a10', 'a12', 'a13'],
      moves: [],
    },
    {
      id: 'forward-means',
      visible: ['a9', 'a10', 'a12', 'a13', 'b10', 'b12', 'b13', 'ball', 'pass-line'],
      highlight: ['pass-line'],
      moves: [],
      referee: { law: { number: 11, key: 'knock-on' } },
    },
    {
      id: 'first-pass',
      visible: ['a9', 'a10', 'a12', 'a13', 'b10', 'b12', 'b13', 'ball', 'pass-line'],
      highlight: ['a9', 'a10'],
      moves: [{ entity: 'ball', pos: { x: 47.8, y: 27.7 }, arc: true }],
    },
    {
      id: 'run-and-pass',
      visible: ['a9', 'a10', 'a12', 'a13', 'b10', 'b12', 'b13', 'ball'],
      highlight: ['a10', 'a12'],
      moves: [
        { entity: 'a10', pos: { x: 50, y: 27.5 } },
        { entity: 'a12', pos: { x: 48, y: 32 } },
        { entity: 'a13', pos: { x: 46, y: 36.5 } },
        { entity: 'ball', pos: { x: 48.3, y: 32.2 }, arc: true },
        { entity: 'b10', pos: { x: 56.5, y: 27 } },
        { entity: 'b12', pos: { x: 56.5, y: 32 } },
        { entity: 'b13', pos: { x: 56.5, y: 37 } },
      ],
    },
    {
      id: 'flat-pass',
      visible: ['a9', 'a10', 'a12', 'a13', 'b10', 'b12', 'b13', 'ball'],
      highlight: ['a12', 'a13'],
      moves: [
        { entity: 'a12', pos: { x: 50, y: 32 } },
        { entity: 'a13', pos: { x: 50, y: 36.5 } },
        { entity: 'ball', pos: { x: 50.3, y: 36.7 }, arc: true },
        { entity: 'b12', pos: { x: 55, y: 32 } },
        { entity: 'b13', pos: { x: 55, y: 37 } },
      ],
    },
    {
      id: 'gain-ground',
      visible: ['a9', 'a10', 'a12', 'a13', 'a14', 'b10', 'b12', 'b13', 'ball'],
      highlight: ['a13'],
      moves: [
        { entity: 'a13', pos: { x: 53.5, y: 37.5 } },
        { entity: 'ball', pos: { x: 53.8, y: 37.7 } },
        { entity: 'b13', pos: { x: 56, y: 36 } },
      ],
    },
    {
      id: 'if-forward',
      visible: ['a9', 'a10', 'a12', 'a13', 'a14', 'b10', 'b12', 'b13', 'ball', 'ref'],
      highlight: ['ball', 'a14'],
      moves: [{ entity: 'ball', pos: { x: 57.3, y: 41.7 }, arc: true }],
      referee: { signal: 'forward-pass', law: { number: 11, key: 'knock-on' }, outcome: 'scrum' },
    },
  ],
};

export default scene;
