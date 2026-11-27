import type { Category, Scene } from '../../../engine/types';

export const category: Category = 'set-pieces';

/**
 * Scrum (Law 19). Mark at (50, 35); the middle line runs across the pitch at x = 50.
 * Red (team a) attacks towards x = 100 and throws in from the y = 38 side.
 * Front rows at x 48.95 / 51.05, locks behind, back row last; offside lines 5 m behind each number 8.
 */
const packs = ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8'];

const scene: Scene = {
  frame: { from: { x: 36, y: 27 }, to: { x: 64, y: 45 } },
  entities: [
    { id: 'a1', kind: 'player', team: 'a', number: 1, pos: { x: 46.7, y: 33.46 }, pose: 'standing', tone: 'neutral' },
    { id: 'a2', kind: 'player', team: 'a', number: 2, pos: { x: 46.7, y: 35.0 }, pose: 'standing', tone: 'neutral' },
    { id: 'a3', kind: 'player', team: 'a', number: 3, pos: { x: 46.7, y: 36.54 }, pose: 'standing', tone: 'neutral' },
    { id: 'a4', kind: 'player', team: 'a', number: 4, pos: { x: 45.2, y: 35.77 }, pose: 'standing', tone: 'neutral' },
    { id: 'a5', kind: 'player', team: 'a', number: 5, pos: { x: 45.2, y: 34.23 }, pose: 'standing', tone: 'neutral' },
    { id: 'a6', kind: 'player', team: 'a', number: 6, pos: { x: 44.0, y: 37.52 }, pose: 'standing', tone: 'neutral' },
    { id: 'a7', kind: 'player', team: 'a', number: 7, pos: { x: 44.0, y: 32.48 }, pose: 'standing', tone: 'neutral' },
    { id: 'a8', kind: 'player', team: 'a', number: 8, pos: { x: 43.7, y: 35.0 }, pose: 'standing', tone: 'neutral' },
    { id: 'b1', kind: 'player', team: 'b', number: 1, pos: { x: 53.3, y: 36.54 }, pose: 'standing', tone: 'neutral' },
    { id: 'b2', kind: 'player', team: 'b', number: 2, pos: { x: 53.3, y: 35.0 }, pose: 'standing', tone: 'neutral' },
    { id: 'b3', kind: 'player', team: 'b', number: 3, pos: { x: 53.3, y: 33.46 }, pose: 'standing', tone: 'neutral' },
    { id: 'b4', kind: 'player', team: 'b', number: 4, pos: { x: 54.8, y: 34.23 }, pose: 'standing', tone: 'neutral' },
    { id: 'b5', kind: 'player', team: 'b', number: 5, pos: { x: 54.8, y: 35.77 }, pose: 'standing', tone: 'neutral' },
    { id: 'b6', kind: 'player', team: 'b', number: 6, pos: { x: 56.0, y: 32.48 }, pose: 'standing', tone: 'neutral' },
    { id: 'b7', kind: 'player', team: 'b', number: 7, pos: { x: 56.0, y: 37.52 }, pose: 'standing', tone: 'neutral' },
    { id: 'b8', kind: 'player', team: 'b', number: 8, pos: { x: 56.3, y: 35.0 }, pose: 'standing', tone: 'neutral' },
    { id: 'a9', kind: 'player', team: 'a', number: 9, pos: { x: 50, y: 39.4 }, pose: 'standing', tone: 'neutral' },
    { id: 'b9', kind: 'player', team: 'b', number: 9, pos: { x: 51.2, y: 39.8 }, pose: 'standing', tone: 'neutral' },
    { id: 'a10', kind: 'player', team: 'a', number: 10, pos: { x: 38.5, y: 42 }, pose: 'standing', tone: 'neutral' },
    { id: 'b10', kind: 'player', team: 'b', number: 10, pos: { x: 61.5, y: 42 }, pose: 'standing', tone: 'neutral' },
    { id: 'ref', kind: 'referee', pos: { x: 50, y: 31 }, tone: 'neutral' },
    { id: 'ball', kind: 'ball', pos: { x: 50.3, y: 39.6 }, tone: 'accent' },
    { id: 'off-a', kind: 'line', pos: { x: 41, y: 28 }, to: { x: 41, y: 44 }, tone: 'warn' },
    { id: 'off-b', kind: 'line', pos: { x: 59, y: 28 }, to: { x: 59, y: 44 }, tone: 'warn' },
  ],
  steps: [
    {
      id: 'what-you-see',
      visible: [...packs, 'a9', 'ball'],
      highlight: [],
      moves: [],
    },
    {
      id: 'when',
      visible: [...packs, 'a9', 'ball', 'ref'],
      highlight: ['ref'],
      moves: [],
      referee: { signal: 'scrum', law: { number: 19, key: 'scrum' }, outcome: 'scrum' },
    },
    {
      id: 'who',
      visible: [...packs, 'a9', 'ball', 'ref'],
      highlight: ['a1', 'a2', 'a3', 'b1', 'b2', 'b3'],
      moves: [],
      referee: { law: { number: 19, key: 'scrum' } },
    },
    {
      id: 'engage',
      visible: [...packs, 'a9', 'ball', 'ref'],
      highlight: ['a1', 'a2', 'a3', 'b1', 'b2', 'b3'],
      moves: [
        { entity: 'a1', pos: { x: 48.95, y: 33.46 }, pose: 'bound' },
        { entity: 'a2', pos: { x: 48.95, y: 35.0 }, pose: 'bound' },
        { entity: 'a3', pos: { x: 48.95, y: 36.54 }, pose: 'bound' },
        { entity: 'a4', pos: { x: 47.45, y: 35.77 }, pose: 'bound' },
        { entity: 'a5', pos: { x: 47.45, y: 34.23 }, pose: 'bound' },
        { entity: 'a6', pos: { x: 46.25, y: 37.52 }, pose: 'bound' },
        { entity: 'a7', pos: { x: 46.25, y: 32.48 }, pose: 'bound' },
        { entity: 'a8', pos: { x: 45.95, y: 35.0 }, pose: 'bound' },
        { entity: 'b1', pos: { x: 51.05, y: 36.54 }, pose: 'bound' },
        { entity: 'b2', pos: { x: 51.05, y: 35.0 }, pose: 'bound' },
        { entity: 'b3', pos: { x: 51.05, y: 33.46 }, pose: 'bound' },
        { entity: 'b4', pos: { x: 52.55, y: 34.23 }, pose: 'bound' },
        { entity: 'b5', pos: { x: 52.55, y: 35.77 }, pose: 'bound' },
        { entity: 'b6', pos: { x: 53.75, y: 32.48 }, pose: 'bound' },
        { entity: 'b7', pos: { x: 53.75, y: 37.52 }, pose: 'bound' },
        { entity: 'b8', pos: { x: 54.05, y: 35.0 }, pose: 'bound' },
      ],
      referee: { signal: 'free-kick', law: { number: 19, key: 'scrum' }, outcome: 'free-kick' },
    },
    {
      id: 'throw-in',
      visible: [...packs, 'a9', 'b9', 'ball', 'ref'],
      highlight: ['a9', 'ball'],
      moves: [{ entity: 'ball', pos: { x: 50, y: 35 }, arc: 0.4 }],
      referee: { signal: 'scrum-not-straight', law: { number: 19, key: 'scrum' }, outcome: 'free-kick' },
    },
    {
      id: 'hook-and-push',
      visible: [...packs, 'a9', 'b9', 'ball', 'ref'],
      highlight: ['a2', 'ball'],
      moves: [{ entity: 'ball', pos: { x: 46.6, y: 35 } }],
      referee: { law: { number: 19, key: 'scrum' } },
    },
    {
      id: 'offside-lines',
      visible: [...packs, 'a9', 'b9', 'a10', 'b10', 'ball', 'ref', 'off-a', 'off-b'],
      highlight: ['off-a', 'off-b', 'a9', 'b9'],
      moves: [
        { entity: 'a9', pos: { x: 46.4, y: 39 } },
        { entity: 'b9', pos: { x: 50.4, y: 39.4 } },
      ],
      referee: { signal: 'offside-ruck', law: { number: 19, key: 'scrum' }, outcome: 'penalty' },
    },
    {
      id: 'ends-and-faults',
      visible: [...packs, 'a9', 'b9', 'a10', 'b10', 'ball', 'ref'],
      highlight: ['a9', 'ball'],
      moves: [
        { entity: 'ball', pos: { x: 38.8, y: 41.8 }, arc: true },
        { entity: 'a9', pos: { x: 45.8, y: 38.6 } },
      ],
      referee: { signal: 'prop-pulling-down', law: { number: 19, key: 'scrum' }, outcome: 'penalty' },
    },
  ],
};

export default scene;
