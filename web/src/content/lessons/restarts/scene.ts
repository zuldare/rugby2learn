import type { Category, Scene } from '../../../engine/types';

export const category: Category = 'set-pieces';

/**
 * Kick-offs and restarts (Law 12). Halfway line at x = 50; red (team a) kicks off towards blue, who must
 * stand behind the 10 m line (x = 60). Blue's 22 m line is at x = 78.
 */
const scene: Scene = {
  frame: { from: { x: 44, y: 22 }, to: { x: 84, y: 48 } },
  entities: [
    { id: 'a10', kind: 'player', team: 'a', number: 10, pos: { x: 49, y: 35 }, pose: 'standing', tone: 'neutral' },
    { id: 'a6', kind: 'player', team: 'a', number: 6, pos: { x: 48, y: 28 }, pose: 'standing', tone: 'neutral' },
    { id: 'a7', kind: 'player', team: 'a', number: 7, pos: { x: 48, y: 42 }, pose: 'standing', tone: 'neutral' },
    { id: 'b4', kind: 'player', team: 'b', number: 4, pos: { x: 63, y: 30 }, pose: 'standing', tone: 'neutral' },
    { id: 'b5', kind: 'player', team: 'b', number: 5, pos: { x: 63, y: 40 }, pose: 'standing', tone: 'neutral' },
    { id: 'b15', kind: 'player', team: 'b', number: 15, pos: { x: 80, y: 35 }, pose: 'standing', tone: 'neutral' },
    { id: 'ref', kind: 'referee', pos: { x: 54, y: 24 }, tone: 'neutral' },
    { id: 'ball', kind: 'ball', pos: { x: 49.5, y: 35.2 }, tone: 'accent' },
    { id: 'ten', kind: 'line', pos: { x: 60, y: 23 }, to: { x: 60, y: 47 }, tone: 'accent' },
  ],
  steps: [
    {
      id: 'what-you-see',
      visible: ['a10', 'a6', 'a7', 'b4', 'b5', 'ball', 'ref'],
      highlight: ['a10'],
      moves: [],
    },
    {
      id: 'kick-off',
      visible: ['a10', 'a6', 'a7', 'b4', 'b5', 'ball', 'ref'],
      highlight: ['a10', 'ball'],
      moves: [
        { entity: 'ball', pos: { x: 63, y: 31.5 }, arc: 9 },
        { entity: 'a6', pos: { x: 58, y: 29 } },
        { entity: 'a7', pos: { x: 57, y: 41 } },
      ],
      referee: { law: { number: 12, key: 'restarts' } },
    },
    {
      id: 'ten-metres',
      visible: ['a10', 'a6', 'a7', 'b4', 'b5', 'ball', 'ref', 'ten'],
      highlight: ['ten'],
      moves: [],
      referee: { law: { number: 12, key: 'restarts' }, outcome: 'scrum' },
    },
    {
      id: 'contest',
      visible: ['a10', 'a6', 'a7', 'b4', 'b5', 'ball', 'ref'],
      highlight: ['a6', 'b4'],
      moves: [
        { entity: 'b4', pos: { x: 63, y: 31.5, z: 1.4 } },
        { entity: 'a6', pos: { x: 62, y: 30.5, z: 1 } },
        { entity: 'ball', pos: { x: 63.2, y: 31.6, z: 3.2 } },
      ],
      referee: { law: { number: 12, key: 'restarts' }, outcome: 'play-on' },
    },
    {
      id: 'into-touch',
      visible: ['a10', 'a6', 'a7', 'b4', 'b5', 'ball', 'ref'],
      highlight: ['ref'],
      moves: [
        { entity: 'b4', pos: { x: 63, y: 31.5 } },
        { entity: 'a6', pos: { x: 61, y: 30 } },
        { entity: 'ball', pos: { x: 63.3, y: 31.7 } },
      ],
      referee: { law: { number: 12, key: 'restarts' }, outcome: 'lineout' },
    },
    {
      id: 'twenty-two',
      visible: ['b15', 'b4', 'b5', 'a6', 'a7', 'ball', 'ref'],
      highlight: ['b15', 'ball'],
      moves: [
        { entity: 'ball', pos: { x: 80.3, y: 35.2 } },
        { entity: 'ref', pos: { x: 76, y: 26 } },
        { entity: 'a6', pos: { x: 72, y: 30 } },
        { entity: 'a7', pos: { x: 72, y: 40 } },
      ],
      referee: { signal: 'drop-out', law: { number: 12, key: 'restarts' } },
    },
    {
      id: 'drop-out-kick',
      visible: ['b15', 'b4', 'b5', 'a6', 'a7', 'ball', 'ref'],
      highlight: ['ball'],
      moves: [{ entity: 'ball', pos: { x: 66, y: 33 }, arc: 8 }],
      referee: { law: { number: 12, key: 'restarts' } },
    },
  ],
};

export default scene;
