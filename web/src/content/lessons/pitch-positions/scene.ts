import type { Category, Scene } from '../../../engine/types';

export const category: Category = 'basics';

/**
 * The pitch and positions (Law 1; positions by shirt number). Red (team a) attacks towards x = 100,
 * set up as for a scrum at (55, 35): forwards 1–8 bound, then halves, centres, wings and full-back.
 */
const all = ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8', 'a9', 'a10', 'a12', 'a13', 'a11', 'a14', 'a15'];
const forwards = ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8'];

const scene: Scene = {
  frame: { from: { x: 34, y: 6 }, to: { x: 64, y: 64 } },
  entities: [
    { id: 'a1', kind: 'player', team: 'a', number: 1, pos: { x: 54.2, y: 33.6 }, pose: 'bound', tone: 'neutral' },
    { id: 'a2', kind: 'player', team: 'a', number: 2, pos: { x: 54.2, y: 35 }, pose: 'bound', tone: 'neutral' },
    { id: 'a3', kind: 'player', team: 'a', number: 3, pos: { x: 54.2, y: 36.4 }, pose: 'bound', tone: 'neutral' },
    { id: 'a4', kind: 'player', team: 'a', number: 4, pos: { x: 53, y: 34.3 }, pose: 'bound', tone: 'neutral' },
    { id: 'a5', kind: 'player', team: 'a', number: 5, pos: { x: 53, y: 35.7 }, pose: 'bound', tone: 'neutral' },
    { id: 'a6', kind: 'player', team: 'a', number: 6, pos: { x: 52, y: 33 }, pose: 'bound', tone: 'neutral' },
    { id: 'a7', kind: 'player', team: 'a', number: 7, pos: { x: 52, y: 37 }, pose: 'bound', tone: 'neutral' },
    { id: 'a8', kind: 'player', team: 'a', number: 8, pos: { x: 51.7, y: 35 }, pose: 'bound', tone: 'neutral' },
    { id: 'a9', kind: 'player', team: 'a', number: 9, pos: { x: 52.5, y: 39 }, pose: 'standing', tone: 'neutral' },
    { id: 'a10', kind: 'player', team: 'a', number: 10, pos: { x: 48, y: 42 }, pose: 'standing', tone: 'neutral' },
    { id: 'a12', kind: 'player', team: 'a', number: 12, pos: { x: 46, y: 47 }, pose: 'standing', tone: 'neutral' },
    { id: 'a13', kind: 'player', team: 'a', number: 13, pos: { x: 44, y: 52 }, pose: 'standing', tone: 'neutral' },
    { id: 'a11', kind: 'player', team: 'a', number: 11, pos: { x: 41, y: 15 }, pose: 'standing', tone: 'neutral' },
    { id: 'a14', kind: 'player', team: 'a', number: 14, pos: { x: 42, y: 59 }, pose: 'standing', tone: 'neutral' },
    { id: 'a15', kind: 'player', team: 'a', number: 15, pos: { x: 38, y: 35 }, pose: 'standing', tone: 'neutral' },
    { id: 'ten', kind: 'line', pos: { x: 60, y: 7 }, to: { x: 60, y: 63 }, tone: 'accent' },
    { id: 'half', kind: 'line', pos: { x: 50, y: 7 }, to: { x: 50, y: 63 }, tone: 'accent' },
  ],
  steps: [
    { id: 'what-you-see', visible: [], highlight: [], moves: [], referee: { law: { number: 1, key: 'ground' } } },
    { id: 'lines', visible: ['half', 'ten'], highlight: ['half', 'ten'], moves: [], referee: { law: { number: 1, key: 'ground' } } },
    { id: 'fifteen', visible: [...all], highlight: [], moves: [] },
    { id: 'front-row', visible: [...forwards, 'a9'], highlight: ['a1', 'a2', 'a3'], moves: [] },
    { id: 'pack', visible: [...forwards, 'a9'], highlight: ['a4', 'a5', 'a6', 'a7', 'a8'], moves: [] },
    { id: 'halves', visible: [...forwards, 'a9', 'a10', 'a12'], highlight: ['a9', 'a10'], moves: [] },
    { id: 'backs', visible: [...all], highlight: ['a11', 'a12', 'a13', 'a14', 'a15'], moves: [] },
    { id: 'forwards-backs', visible: [...all], highlight: [...forwards], moves: [] },
  ],
};

export default scene;
