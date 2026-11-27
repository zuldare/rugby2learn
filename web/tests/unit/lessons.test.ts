import { listLessons, loadLesson } from '../../src/lib/lessons';

test('listLessons returns the real lessons and never the fixtures', async () => {
  const slugs = (await listLessons()).map((l) => l.slug);
  expect([...slugs].sort()).toEqual([]); // rehecho en Task 11 (tackle-ruck)
});

test('loadLesson rejects unknown slug', async () => {
  await expect(loadLesson('nope')).rejects.toThrow(/not found/);
});

test('es and en quizzes are in parity and answers are not all in one position', async () => {
  for (const lesson of await listLessons()) {
    const { es, en } = lesson.texts;
    expect(es.quiz.map((q) => [q.options.length, q.answer])).toEqual(en.quiz.map((q) => [q.options.length, q.answer]));
    const answers = es.quiz.map((q) => q.answer);
    const most = Math.max(...answers.map((a) => answers.filter((b) => b === a).length));
    expect(most, `${lesson.slug} answers ${answers}`).toBeLessThanOrEqual(Math.ceil(answers.length / 2));
  }
});

test('resolveSteps attaches each step snapshot and the ids that move in an arc', async () => {
  const { resolveSteps } = await import('../../src/lib/lessons');
  process.env.R2L_FIXTURES = '1';
  try {
    const steps = resolveSteps(await loadLesson('demo'), 'es');
    expect(steps.map((s) => s.arcs)).toEqual([[], [], [], ['ball'], [], []]);
    expect(steps[3]!.snapshot.ball!.pos).toEqual({ x: 24.5, y: 34 });
    expect(steps[5]!.snapshot.ball!.pos).toEqual({ x: 24.5, y: 34 });
    expect(steps[5]!.snapshot.p7).toEqual({ pos: { x: 29, y: 31 }, pose: 'bound' });
  } finally {
    delete process.env.R2L_FIXTURES;
  }
});
