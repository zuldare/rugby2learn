import { validateLesson } from '../../src/lib/validate';
import type { Locale, LessonText, Scene } from '../../src/engine/types';

function textFor(ids: string[]): LessonText {
  return {
    title: 't',
    summary: 's',
    minutes: 10,
    level: 'beginner',
    steps: ids.map((id) => ({ id, title: id, html: '<p>x</p>', describe: `d ${id}` })),
    recap: { intent: 'i', participants: ['a'], pros: ['p'], cons: ['c'], related: [] },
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

test('valid fixture has no errors', () => expect(validateLesson('demo', ...fixture())).toEqual([]));
test('en missing a step', () => {
  const [scene, texts] = fixture(); texts.en.steps.splice(2, 1);
  expect(validateLesson('demo', scene, texts)).toContain('demo/en.md: step "s3" missing (expected after "s2")');
});
test('steps out of order', () => {
  const [scene, texts] = fixture(); texts.es.steps.reverse();
  expect(validateLesson('demo', scene, texts)[0]).toMatch(/^demo\/es\.md: step order differs from scene/);
});
test('unknown entity in visible', () => {
  const [scene, texts] = fixture(); scene.steps[0].visible.push('ghost');
  expect(validateLesson('demo', scene, texts)).toContain('demo/scene.ts: step "s1" references unknown entity "ghost"');
});
test('step count bounds', () => {
  const [scene, texts] = fixture(); scene.steps = scene.steps.slice(0, 5);
  expect(validateLesson('demo', scene, texts)).toContain('demo/scene.ts: 5 steps (allowed 6..10)');
});
test('quiz bounds and answer index', () => {
  const [scene, texts] = fixture(); texts.es.quiz[0].answer = 7;
  expect(validateLesson('demo', scene, texts)).toContain('demo/es.md: quiz question 1 answer 7 out of range');
});
test('quiz size bounds', () => {
  const [scene, texts] = fixture(); texts.en.quiz = texts.en.quiz.slice(0, 2);
  expect(validateLesson('demo', scene, texts)).toContain('demo/en.md: 2 quiz questions (allowed 3..5)');
});
test('empty describe', () => {
  const [scene, texts] = fixture(); texts.en.steps[0].describe = '';
  expect(validateLesson('demo', scene, texts)).toContain('demo/en.md: step "s1" has no @describe');
});
test('duplicate entity, link and step ids', () => {
  const [scene, texts] = fixture();
  scene.entities.push({ ...scene.entities[0] });
  scene.steps[1] = { ...scene.steps[1], id: 's1' };
  const errors = validateLesson('demo', scene, texts);
  expect(errors).toContain('demo/scene.ts: duplicate entity id "a"');
  expect(errors).toContain('demo/scene.ts: duplicate step id "s1"');
});
test('duplicate step id in a text', () => {
  const [scene, texts] = fixture(); texts.en.steps[1] = { ...texts.en.steps[1], id: 's1' };
  expect(validateLesson('demo', scene, texts)).toContain('demo/en.md: duplicate step id "s1"');
});

