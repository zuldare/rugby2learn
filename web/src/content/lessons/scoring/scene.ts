import type { Category, Scene } from '../../../engine/types';

export const category: Category = 'basics';

/**
 * How scoring works (Law 8, Law 21). Team a (red) attacks towards team b's try line at x = 100;
 * the in-goal runs to the dead-ball line at x = 110. Posts on the try line at y = 35.
 */
const scene: Scene = {
  frame: { from: { x: 84, y: 24 }, to: { x: 111, y: 52 } },
  entities: [
    { id: 'in-goal', kind: 'zone', pos: { x: 100, y: 25 }, to: { x: 110, y: 51 }, tone: 'accent' },
    { id: 'dead', kind: 'line', pos: { x: 110, y: 25 }, to: { x: 110, y: 51 }, tone: 'neutral' },
    { id: 'posts', kind: 'posts', pos: { x: 100, y: 35 }, tone: 'neutral' },
    { id: 'a14', kind: 'player', team: 'a', number: 14, pos: { x: 88, y: 46 }, pose: 'standing', tone: 'neutral' },
    { id: 'b15', kind: 'player', team: 'b', number: 15, pos: { x: 99, y: 38 }, pose: 'standing', tone: 'neutral' },
    { id: 'a10', kind: 'player', team: 'a', number: 10, pos: { x: 86, y: 40 }, pose: 'standing', tone: 'neutral' },
    { id: 'ref', kind: 'referee', pos: { x: 95, y: 50 }, tone: 'neutral' },
    { id: 'ball', kind: 'ball', pos: { x: 88.3, y: 46.2 }, tone: 'accent' },
  ],
  steps: [
    {
      id: 'what-you-see',
      visible: ['posts', 'a14', 'b15', 'ball'],
      highlight: ['a14'],
      moves: [
        { entity: 'a14', pos: { x: 94, y: 45 } },
        { entity: 'ball', pos: { x: 94.3, y: 45.2 } },
      ],
    },
    {
      id: 'in-goal',
      visible: ['in-goal', 'dead', 'posts', 'a14', 'b15', 'ball'],
      highlight: ['in-goal'],
      moves: [],
      referee: { law: { number: 21, key: 'in-goal' } },
    },
    {
      id: 'try',
      visible: ['in-goal', 'dead', 'posts', 'a14', 'b15', 'ball', 'ref'],
      highlight: ['a14', 'ball'],
      moves: [
        { entity: 'a14', pos: { x: 102, y: 44 }, pose: 'ground' },
        { entity: 'ball', pos: { x: 103.5, y: 44 } },
        { entity: 'b15', pos: { x: 101, y: 41 } },
        { entity: 'ref', pos: { x: 104, y: 50 } },
      ],
      referee: { signal: 'try', law: { number: 8, key: 'scoring' } },
    },
    {
      id: 'grounding',
      visible: ['in-goal', 'dead', 'posts', 'a14', 'b15', 'ball', 'ref'],
      highlight: ['ball'],
      moves: [],
      referee: { law: { number: 21, key: 'in-goal' } },
    },
    {
      id: 'conversion',
      visible: ['in-goal', 'dead', 'posts', 'a10', 'ball'],
      highlight: ['a10', 'posts'],
      moves: [
        { entity: 'a10', pos: { x: 86, y: 44.5 } },
        { entity: 'ball', pos: { x: 87, y: 44 } },
      ],
      referee: { law: { number: 8, key: 'scoring' } },
    },
    {
      id: 'over-the-bar',
      visible: ['in-goal', 'dead', 'posts', 'a10', 'ball'],
      highlight: ['ball', 'posts'],
      moves: [{ entity: 'ball', pos: { x: 104, y: 35 }, arc: 7 }],
      referee: { law: { number: 8, key: 'scoring' } },
    },
    {
      id: 'penalty-and-drop',
      visible: ['dead', 'posts', 'a10', 'ball', 'ref'],
      highlight: ['a10'],
      moves: [
        { entity: 'a10', pos: { x: 87, y: 30 } },
        { entity: 'ball', pos: { x: 87.8, y: 30.3 } },
        { entity: 'ref', pos: { x: 90, y: 27 } },
      ],
      referee: { signal: 'penalty', law: { number: 8, key: 'scoring' } },
    },
    {
      id: 'penalty-try',
      visible: ['in-goal', 'dead', 'posts', 'a14', 'b15', 'ball', 'ref'],
      highlight: ['ref', 'posts'],
      moves: [
        { entity: 'a14', pos: { x: 97, y: 42 }, pose: 'ground' },
        { entity: 'b15', pos: { x: 97.6, y: 43 }, pose: 'ground' },
        { entity: 'ball', pos: { x: 96.5, y: 42.5 } },
        { entity: 'ref', pos: { x: 101.5, y: 35.5 } },
      ],
      referee: { signal: 'try', law: { number: 8, key: 'scoring' }, card: 'yellow' },
    },
  ],
};

export default scene;
