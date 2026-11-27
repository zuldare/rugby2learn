import type { Category, Scene } from '../../../engine/types';

export const category: Category = 'common-fouls';

/**
 * Knock-on, now "knock forward" (Law 11). Team a (red) attacks towards x = 100, so forward for red is +x;
 * team b (blue) attacks towards x = 0.
 */
const scene: Scene = {
  frame: { from: { x: 38, y: 22 }, to: { x: 62, y: 42 } },
  entities: [
    { id: 'a11', kind: 'player', team: 'a', number: 11, pos: { x: 45, y: 32 }, pose: 'standing', tone: 'neutral' },
    { id: 'a12', kind: 'player', team: 'a', number: 12, pos: { x: 42, y: 27 }, pose: 'standing', tone: 'neutral' },
    { id: 'b10', kind: 'player', team: 'b', number: 10, pos: { x: 58, y: 30 }, pose: 'standing', tone: 'neutral' },
    { id: 'b14', kind: 'player', team: 'b', number: 14, pos: { x: 54, y: 35 }, pose: 'standing', tone: 'neutral' },
    { id: 'ref', kind: 'referee', pos: { x: 51, y: 25 }, tone: 'neutral' },
    { id: 'ball', kind: 'ball', pos: { x: 58.3, y: 30.2 }, tone: 'accent' },
  ],
  steps: [
    {
      id: 'what-you-see',
      visible: ['a11', 'b10', 'b14', 'ball'],
      highlight: ['ball'],
      moves: [
        { entity: 'ball', pos: { x: 45.3, y: 32.2 }, arc: 8 },
        { entity: 'b14', pos: { x: 50, y: 34 } },
      ],
    },
    {
      id: 'definition',
      visible: ['a11', 'b10', 'b14', 'ball'],
      highlight: ['a11'],
      moves: [],
      referee: { law: { number: 11, key: 'knock-on' } },
    },
    {
      id: 'knock',
      visible: ['a11', 'b10', 'b14', 'ball', 'ref'],
      highlight: ['ball'],
      moves: [{ entity: 'ball', pos: { x: 48, y: 32.6 }, arc: 1 }],
      referee: { signal: 'knock-forward', law: { number: 11, key: 'knock-on' }, outcome: 'scrum' },
    },
    {
      id: 'regather',
      visible: ['a11', 'b10', 'b14', 'ball', 'ref'],
      highlight: ['a11', 'ball'],
      moves: [
        { entity: 'a11', pos: { x: 46.5, y: 32 } },
        { entity: 'ball', pos: { x: 46.8, y: 32.2 } },
      ],
      referee: { law: { number: 11, key: 'knock-on' }, outcome: 'play-on' },
    },
    {
      id: 'backwards',
      visible: ['a11', 'b10', 'b14', 'ball', 'ref'],
      highlight: ['ball'],
      moves: [{ entity: 'ball', pos: { x: 44.5, y: 32.8 }, arc: 0.6 }],
      referee: { law: { number: 11, key: 'knock-on' }, outcome: 'play-on' },
    },
    {
      id: 'charge-down',
      visible: ['a11', 'b10', 'b14', 'ball', 'ref'],
      highlight: ['b14', 'ball'],
      moves: [
        { entity: 'a11', pos: { x: 44.5, y: 32.5 } },
        { entity: 'b14', pos: { x: 46, y: 33 } },
        { entity: 'ball', pos: { x: 42, y: 33.5 }, arc: 1.5 },
      ],
      referee: { law: { number: 11, key: 'knock-on' }, outcome: 'play-on' },
    },
    {
      id: 'rip',
      visible: ['a11', 'a12', 'b10', 'b14', 'ball', 'ref'],
      highlight: ['a12', 'b10', 'ball'],
      moves: [
        { entity: 'a12', pos: { x: 47, y: 28 } },
        { entity: 'b10', pos: { x: 48.5, y: 28.3 } },
        { entity: 'ball', pos: { x: 49.5, y: 29 }, arc: 0.8 },
      ],
      referee: { law: { number: 11, key: 'knock-on' }, outcome: 'play-on' },
    },
    {
      id: 'sanction',
      visible: ['a11', 'a12', 'b10', 'b14', 'ball', 'ref'],
      highlight: ['ref'],
      moves: [{ entity: 'ref', pos: { x: 50, y: 31 } }],
      referee: { signal: 'scrum', law: { number: 11, key: 'knock-on' }, outcome: 'scrum' },
    },
  ],
};

export default scene;
