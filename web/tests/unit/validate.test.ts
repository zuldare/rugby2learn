import { validateLesson } from '../../src/lib/validate';

const CATALOG: ReadonlySet<string> = new Set(['offside', 'maul']);
import type { Locale, LessonText, Scene } from '../../src/engine/types';

function textFor(ids: string[]): LessonText {
  return {
    title: 't',
    summary: 's',
    minutes: 10,
    level: 'beginner',
    steps: ids.map((id) => ({ id, title: id, html: '<p>x</p>', describe: `d ${id}` })),
    recap: { why: 'w', who: ['a'], allowed: ['p'], notAllowed: ['c'], related: [] },
    quiz: [0, 1, 2].map(() => ({ q: 'q', options: ['a', 'b', 'c'], answer: 1, explain: 'e' })),
  };
}

function fixture(): [Scene, Record<Locale, LessonText>] {
  const ids = ['s1', 's2', 's3', 's4', 's5', 's6'];
  const scene: Scene = {
    frame: { from: { x: 0, y: 0 }, to: { x: 20, y: 20 } },
    entities: [
      { id: 'a', kind: 'player', team: 'a', number: 9, pos: { x: 2, y: 2 }, tone: 'neutral' },
      { id: 'b', kind: 'ball', pos: { x: 4, y: 2 }, tone: 'accent' },
    ],
    steps: ids.map((id) => ({
      id,
      visible: ['a', 'b'],
      highlight: ['b'],
      moves: [],
    })),
  };
  return [scene, { es: textFor(ids), en: textFor(ids) }];
}

test('valid fixture has no errors', () => expect(validateLesson('demo', ...fixture(), CATALOG)).toEqual([]));
test('en missing a step', () => {
  const [scene, texts] = fixture(); texts.en.steps.splice(2, 1);
  expect(validateLesson('demo', scene, texts, CATALOG)).toContain('demo/en.md: step "s3" missing (expected after "s2")');
});
test('steps out of order', () => {
  const [scene, texts] = fixture(); texts.es.steps.reverse();
  expect(validateLesson('demo', scene, texts, CATALOG)[0]).toMatch(/^demo\/es\.md: step order differs from scene/);
});
test('unknown entity in visible', () => {
  const [scene, texts] = fixture(); scene.steps[0].visible.push('ghost');
  expect(validateLesson('demo', scene, texts, CATALOG)).toContain('demo/scene.ts: step "s1" references unknown entity "ghost"');
});
test('step count bounds', () => {
  const [scene, texts] = fixture(); scene.steps = scene.steps.slice(0, 5);
  expect(validateLesson('demo', scene, texts, CATALOG)).toContain('demo/scene.ts: 5 steps (allowed 6..10)');
});
test('quiz bounds and answer index', () => {
  const [scene, texts] = fixture(); texts.es.quiz[0].answer = 7;
  expect(validateLesson('demo', scene, texts, CATALOG)).toContain('demo/es.md: quiz question 1 answer 7 out of range');
});
test('quiz size bounds', () => {
  const [scene, texts] = fixture(); texts.en.quiz = texts.en.quiz.slice(0, 2);
  expect(validateLesson('demo', scene, texts, CATALOG)).toContain('demo/en.md: 2 quiz questions (allowed 3..5)');
});
test('empty describe', () => {
  const [scene, texts] = fixture(); texts.en.steps[0].describe = '';
  expect(validateLesson('demo', scene, texts, CATALOG)).toContain('demo/en.md: step "s1" has no @describe');
});
test('duplicate entity, link and step ids', () => {
  const [scene, texts] = fixture();
  scene.entities.push({ ...scene.entities[0] });
  scene.steps[1] = { ...scene.steps[1], id: 's1' };
  const errors = validateLesson('demo', scene, texts, CATALOG);
  expect(errors).toContain('demo/scene.ts: duplicate entity id "a"');
  expect(errors).toContain('demo/scene.ts: duplicate step id "s1"');
});
test('duplicate step id in a text', () => {
  const [scene, texts] = fixture(); texts.en.steps[1] = { ...texts.en.steps[1], id: 's1' };
  expect(validateLesson('demo', scene, texts, CATALOG)).toContain('demo/en.md: duplicate step id "s1"');
});


// Rugby rules (spec §8.3)
const run = (patch: (scene: Scene, texts: Record<Locale, LessonText>) => void): string[] => {
  const [scene, texts] = fixture();
  patch(scene, texts);
  return validateLesson('demo', scene, texts, CATALOG);
};

test('law number must match the law key', () => {
  expect(run((s) => { s.steps[0].referee = { law: { number: 14, key: 'ruck' } }; })).toContain(
    'demo/scene.ts: step "s1" law ruck must be number 15 (got 14)',
  );
});
test('unknown law key', () => {
  expect(run((s) => { s.steps[0].referee = { law: { number: 1, key: 'foo' as never } }; })).toContain('demo/scene.ts: step "s1" has unknown law "foo"');
});
test('unknown signal', () => {
  expect(run((s) => { s.steps[0].referee = { signal: 'foo' as never }; })).toContain('demo/scene.ts: step "s1" has unknown signal "foo"');
});
test('a known law, signal and outcome are accepted', () => {
  expect(run((s) => { s.steps[0].referee = { signal: 'penalty', law: { number: 15, key: 'ruck' }, outcome: 'penalty', card: 'yellow' }; })).toEqual([]);
});
test('moving an entity that is not visible at that step', () => {
  expect(run((s) => {
    s.entities.push({ id: 'p9', kind: 'player', team: 'b', number: 9, pos: { x: 3, y: 3 }, tone: 'neutral' });
    s.steps[1].moves.push({ entity: 'p9', pos: { x: 4, y: 4 } });
  })).toContain('demo/scene.ts: step "s2" moves entity "p9" which is not visible');
});
test('moving an unknown entity', () => {
  expect(run((s) => { s.steps[1].moves.push({ entity: 'zz', pos: { x: 4, y: 4 } }); })).toContain('demo/scene.ts: step "s2" moves unknown entity "zz"');
});
test('resolved position outside the frame', () => {
  expect(run((s) => { s.steps[2].moves.push({ entity: 'a', pos: { x: 25, y: 2 } }); })).toContain(
    'demo/scene.ts: entity "a" at step "s3" is outside frame',
  );
});
test('lines need "to" and players cannot have it', () => {
  const errors = run((s) => {
    s.entities.push({ id: 'l1', kind: 'line', pos: { x: 5, y: 0 }, tone: 'warn' });
    s.entities[0].to = { x: 3, y: 3 };
  });
  expect(errors).toContain('demo/scene.ts: entity "l1" (line) needs "to"');
  expect(errors).toContain('demo/scene.ts: entity "a" (player) cannot have "to"');
});
test('players need team and number 1..15; the ball cannot have them', () => {
  const errors = run((s) => {
    s.entities[0].number = 16;
    s.entities[1].team = 'a';
  });
  expect(errors).toContain('demo/scene.ts: entity "a" (player) needs team and number 1..15');
  expect(errors).toContain('demo/scene.ts: entity "b" (ball) cannot have team/number');
});
test('duplicate shirt number within a team', () => {
  expect(run((s) => { s.entities.push({ id: 'a2', kind: 'player', team: 'a', number: 9, pos: { x: 3, y: 3 }, tone: 'neutral' }); })).toContain(
    'demo/scene.ts: duplicate number 9 in team a',
  );
});
test('the same number in different teams is fine', () => {
  expect(run((s) => { s.entities.push({ id: 'b9', kind: 'player', team: 'b', number: 9, pos: { x: 3, y: 3 }, tone: 'neutral' }); })).toEqual([]);
});
test('related lessons must exist in the catalog', () => {
  expect(run((_s, t) => { t.es.recap.related = ['offside', 'foo']; })).toContain('demo/es.md: recap.related "foo" is not in the catalog');
});
test('an empty referee block is rejected (it would show an empty panel)', () => {
  expect(run((s) => { s.steps[0].referee = {}; })).toContain('demo/scene.ts: step "s1" has an empty referee block');
});
