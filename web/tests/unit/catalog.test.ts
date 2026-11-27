import { CATALOG, catalogGroups, catalogSlugs, START_HERE } from '../../src/lib/catalog';
import { listLessons } from '../../src/lib/lessons';

test('catalog holds 15 rules with unique slugs and names in both languages', () => {
  expect(CATALOG).toHaveLength(15);
  expect(catalogSlugs.size).toBe(15);
  for (const e of CATALOG) {
    expect(e.name.es, e.slug).toMatch(/\S/);
    expect(e.name.en, e.slug).toMatch(/\S/);
  }
});

test('start-here path is the v1 order and every slug is in the catalog', () => {
  expect(START_HERE).toEqual(['scoring', 'pass-backwards', 'knock-on', 'tackle-ruck', 'offside', 'scrum']);
  for (const s of START_HERE) expect(catalogSlugs.has(s), s).toBe(true);
});

test('every real lesson is in the catalog under the same category', async () => {
  for (const lesson of await listLessons()) {
    const entry = CATALOG.find((p) => p.slug === lesson.slug);
    expect(entry, lesson.slug).toBeDefined();
    expect(entry?.category, lesson.slug).toBe(lesson.category);
  }
});

test('catalogGroups with no lessons: 5 groups in order, everything coming soon, names localised', () => {
  const groups = catalogGroups([], 'es');
  expect(groups.map((g) => g.cat)).toEqual(['basics', 'common-fouls', 'ground', 'set-pieces', 'referee']);
  expect(groups.map((g) => g.items.length)).toEqual([3, 4, 2, 3, 3]);
  expect(groups.flatMap((g) => g.items).every((i) => !i.lesson)).toBe(true);
  expect(groups[2]!.items.map((i) => i.name)).toEqual(['Placaje y ruck', 'Maul']);
  expect(catalogGroups([], 'en')[2]!.items[0]!.name).toBe('Tackle and ruck');
});

test('catalogGroups keeps lessons outside the catalog in their category', async () => {
  process.env.R2L_FIXTURES = '1';
  try {
    const lessons = await listLessons();
    const demo = lessons.find((l) => l.slug === 'demo')!;
    const groups = catalogGroups([demo], 'en');
    const basics = groups.find((g) => g.cat === demo.category)!;
    expect(basics.items.map((i) => i.slug)).toContain('demo');
  } finally {
    delete process.env.R2L_FIXTURES;
  }
});
