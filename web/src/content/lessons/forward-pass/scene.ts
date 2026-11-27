import type { Category, Scene } from '../../../engine/types';

export const category: Category = 'common-fouls';

/** Forward pass, "throw forward" (Law 11). Red (team a) attacks towards x = 100. */
const scene: Scene = {
  frame: { from: { x: 38, y: 22 }, to: { x: 64, y: 44 } },
  entities: [
    { id: 'a12', kind: 'player', team: 'a', number: 12, pos: { x: 44, y: 29 }, pose: 'standing', tone: 'neutral' },
    { id: 'a13', kind: 'player', team: 'a', number: 13, pos: { x: 42.5, y: 34 }, pose: 'standing', tone: 'neutral' },
    { id: 'b12', kind: 'player', team: 'b', number: 12, pos: { x: 57, y: 29 }, pose: 'standing', tone: 'neutral' },
    { id: 'b13', kind: 'player', team: 'b', number: 13, pos: { x: 57, y: 35 }, pose: 'standing', tone: 'neutral' },
    { id: 'ref', kind: 'referee', pos: { x: 50, y: 24 }, tone: 'neutral' },
    { id: 'ball', kind: 'ball', pos: { x: 44.3, y: 29.2 }, tone: 'accent' },
  ],
  steps: [
    {
      id: 'what-you-see',
      visible: ['a12', 'a13', 'b12', 'b13', 'ball', 'ref'],
      highlight: ['ball'],
      moves: [
        { entity: 'a12', pos: { x: 47, y: 29 } },
        { entity: 'a13', pos: { x: 48.5, y: 34 } },
        { entity: 'ball', pos: { x: 48.8, y: 34.2 }, arc: true },
      ],
      referee: { signal: 'forward-pass', law: { number: 11, key: 'knock-on' }, outcome: 'scrum' },
    },
    {
      id: 'definition',
      visible: ['a12', 'a13', 'b12', 'b13', 'ball', 'ref'],
      highlight: ['a12'],
      moves: [
        { entity: 'a12', pos: { x: 46, y: 29 } },
        { entity: 'a13', pos: { x: 44.5, y: 34 } },
        { entity: 'ball', pos: { x: 46.3, y: 29.2 } },
      ],
      referee: { law: { number: 11, key: 'knock-on' } },
    },
    {
      id: 'momentum',
      visible: ['a12', 'a13', 'b12', 'b13', 'ball', 'ref'],
      highlight: ['a13', 'ball'],
      moves: [
        { entity: 'a12', pos: { x: 50, y: 29 } },
        { entity: 'a13', pos: { x: 49, y: 34 } },
        { entity: 'ball', pos: { x: 49.3, y: 34.2 }, arc: true },
      ],
      referee: { law: { number: 11, key: 'knock-on' }, outcome: 'play-on' },
    },
    {
      id: 'clearly-forward',
      visible: ['a12', 'a13', 'b12', 'b13', 'ball', 'ref'],
      highlight: ['a12', 'ball'],
      moves: [
        { entity: 'a13', pos: { x: 53, y: 34 } },
        { entity: 'ball', pos: { x: 53.3, y: 34.2 }, arc: true },
      ],
      referee: { signal: 'forward-pass', law: { number: 11, key: 'knock-on' }, outcome: 'scrum' },
    },
    {
      id: 'advantage',
      visible: ['a12', 'a13', 'b12', 'b13', 'ball', 'ref'],
      highlight: ['b13', 'ref'],
      moves: [
        { entity: 'b13', pos: { x: 53.6, y: 34.5 } },
        { entity: 'ball', pos: { x: 53.4, y: 34.7 } },
      ],
      referee: { signal: 'advantage', law: { number: 7, key: 'advantage' }, outcome: 'play-on' },
    },
    {
      id: 'scrum',
      visible: ['a12', 'a13', 'b12', 'b13', 'ball', 'ref'],
      highlight: ['ref'],
      moves: [
        { entity: 'b13', pos: { x: 55, y: 35 } },
        { entity: 'ref', pos: { x: 53, y: 30 } },
      ],
      referee: { signal: 'scrum', law: { number: 11, key: 'knock-on' }, outcome: 'scrum' },
    },
    {
      id: 'deliberate',
      visible: ['a12', 'a13', 'b12', 'b13', 'ball', 'ref'],
      highlight: ['a12'],
      moves: [],
      referee: { signal: 'penalty', law: { number: 11, key: 'knock-on' }, outcome: 'penalty' },
    },
  ],
};

export default scene;
