import type { Category, Scene } from '../../../engine/types';

export const category: Category = 'common-fouls';

/**
 * Offside in open play (Law 10). Team a (red) attacks towards x = 100. The offside line runs through
 * the red player with the ball (or who last played it, e.g. the kicker's foot).
 */
const scene: Scene = {
  frame: { from: { x: 42, y: 20 }, to: { x: 70, y: 44 } },
  entities: [
    { id: 'a10', kind: 'player', team: 'a', number: 10, pos: { x: 46, y: 32 }, pose: 'standing', tone: 'neutral' },
    { id: 'a13', kind: 'player', team: 'a', number: 13, pos: { x: 57, y: 36 }, pose: 'standing', tone: 'neutral' },
    { id: 'a11', kind: 'player', team: 'a', number: 11, pos: { x: 45, y: 25 }, pose: 'standing', tone: 'neutral' },
    { id: 'b15', kind: 'player', team: 'b', number: 15, pos: { x: 66, y: 32 }, pose: 'standing', tone: 'neutral' },
    { id: 'b11', kind: 'player', team: 'b', number: 11, pos: { x: 63, y: 25 }, pose: 'standing', tone: 'neutral' },
    { id: 'ref', kind: 'referee', pos: { x: 55, y: 41 }, tone: 'neutral' },
    { id: 'ball', kind: 'ball', pos: { x: 46.3, y: 32.2 }, tone: 'accent' },
    { id: 'off', kind: 'line', pos: { x: 48, y: 21 }, to: { x: 48, y: 43 }, tone: 'warn' },
    { id: 'ten', kind: 'line', pos: { x: 56, y: 21 }, to: { x: 56, y: 43 }, tone: 'accent' },
  ],
  steps: [
    {
      id: 'what-you-see',
      visible: ['a10', 'a13', 'a11', 'b15', 'b11', 'ball'],
      highlight: ['a13'],
      moves: [
        { entity: 'a10', pos: { x: 48, y: 32 } },
        { entity: 'ball', pos: { x: 48.3, y: 32.2 } },
      ],
    },
    {
      id: 'the-rule',
      visible: ['a10', 'a13', 'a11', 'b15', 'b11', 'ball', 'off'],
      highlight: ['off', 'a13'],
      moves: [],
      referee: { law: { number: 10, key: 'offside' } },
    },
    {
      id: 'not-a-foul-yet',
      visible: ['a10', 'a13', 'a11', 'b15', 'b11', 'ball', 'off'],
      highlight: ['a13'],
      moves: [{ entity: 'a13', pos: { x: 56, y: 37 } }],
      referee: { law: { number: 10, key: 'offside' } },
    },
    {
      id: 'kick',
      visible: ['a10', 'a13', 'a11', 'b15', 'b11', 'ball', 'off'],
      highlight: ['ball', 'off'],
      moves: [{ entity: 'ball', pos: { x: 66, y: 32.4 }, arc: 9 }],
      referee: { law: { number: 10, key: 'offside' } },
    },
    {
      id: 'ten-metres',
      visible: ['a10', 'a13', 'a11', 'b15', 'b11', 'ball', 'off', 'ten', 'ref'],
      highlight: ['ten', 'a13'],
      moves: [{ entity: 'a13', pos: { x: 58, y: 36 } }],
      referee: { signal: 'offside-10m', law: { number: 10, key: 'offside' }, outcome: 'penalty' },
    },
    {
      id: 'retire',
      visible: ['a10', 'a13', 'a11', 'b15', 'b11', 'ball', 'off', 'ten', 'ref'],
      highlight: ['a13'],
      moves: [{ entity: 'a13', pos: { x: 54, y: 36.5 } }],
      referee: { law: { number: 10, key: 'offside' } },
    },
    {
      id: 'put-onside',
      visible: ['a10', 'a13', 'a11', 'b15', 'b11', 'ball', 'ref'],
      highlight: ['a10', 'a13'],
      moves: [
        { entity: 'a10', pos: { x: 55.5, y: 33 } },
        { entity: 'a11', pos: { x: 52, y: 26 } },
      ],
      referee: { law: { number: 10, key: 'offside' } },
    },
    {
      id: 'sanction',
      visible: ['a10', 'a13', 'a11', 'b15', 'b11', 'ball', 'ref'],
      highlight: ['ref'],
      moves: [{ entity: 'ref', pos: { x: 58, y: 40 } }],
      referee: { signal: 'penalty', law: { number: 10, key: 'offside' }, outcome: 'penalty' },
    },
  ],
};

export default scene;
