import type { Category, Lesson, Locale } from '../engine/types';

export interface CatalogEntry {
  slug: string;
  category: Category;
  name: Record<Locale, string>;
}

const entry = (slug: string, category: Category, es: string, en: string): CatalogEntry => ({ slug, category, name: { es, en } });

/** Every rule in the course (spec §3.1), grouped by what you see on screen. */
export const CATALOG: readonly CatalogEntry[] = [
  entry('scoring', 'basics', 'Cómo se puntúa', 'How scoring works'),
  entry('pitch-positions', 'basics', 'El campo y las posiciones', 'The pitch and positions'),
  entry('pass-backwards', 'basics', 'El pase hacia atrás', 'Passing backwards'),
  entry('knock-on', 'common-fouls', 'Avant', 'Knock-on'),
  entry('forward-pass', 'common-fouls', 'Pase adelantado', 'Forward pass'),
  entry('offside', 'common-fouls', 'Fuera de juego', 'Offside'),
  entry('high-tackle', 'common-fouls', 'Placaje alto y juego peligroso', 'High tackles and dangerous play'),
  entry('tackle-ruck', 'ground', 'Placaje y ruck', 'Tackle and ruck'),
  entry('maul', 'ground', 'Maul', 'Maul'),
  entry('scrum', 'set-pieces', 'Melé', 'Scrum'),
  entry('lineout', 'set-pieces', 'Touche', 'Lineout'),
  entry('restarts', 'set-pieces', 'Saque inicial y de 22', 'Kick-offs and restarts'),
  entry('penalty-free-kick', 'referee', 'Golpe de castigo y free kick', 'Penalty and free kick'),
  entry('advantage', 'referee', 'Ventaja', 'Advantage'),
  entry('cards-tmo', 'referee', 'Tarjetas y TMO', 'Cards and TMO'),
];

/** Recommended order for the first six lessons (spec §3.2 and §5.1). */
export const START_HERE: readonly string[] = ['scoring', 'pass-backwards', 'knock-on', 'tackle-ruck', 'offside', 'scrum'];

/** Every catalog slug, for validating `recap.related`. */
export const catalogSlugs: ReadonlySet<string> = new Set(CATALOG.map((p) => p.slug));

export interface CatalogItem {
  slug: string;
  name: string;
  /** Present once the lesson exists; absent means "coming soon". */
  lesson?: Lesson;
}

export const CATEGORIES: readonly Category[] = ['basics', 'common-fouls', 'ground', 'set-pieces', 'referee'];

/** Course tree groups: every catalog entry, plus lessons outside the catalog (fixtures) in their category. */
export function catalogGroups(lessons: Lesson[], lang: Locale): { cat: Category; items: CatalogItem[] }[] {
  const bySlug = new Map(lessons.map((l) => [l.slug, l]));
  return CATEGORIES.map((cat) => ({
    cat,
    items: [
      ...CATALOG.filter((p) => p.category === cat).map((p) => ({ slug: p.slug, name: p.name[lang], lesson: bySlug.get(p.slug) })),
      ...lessons
        .filter((l) => l.category === cat && !catalogSlugs.has(l.slug))
        .map((l) => ({ slug: l.slug, name: l.texts[lang].title, lesson: l })),
    ],
  })).filter((g) => g.items.length > 0);
}

/** Localised catalog name of a slug, or the slug itself if unknown. */
export function catalogName(slug: string, lang: Locale): string {
  return CATALOG.find((p) => p.slug === slug)?.name[lang] ?? slug;
}
