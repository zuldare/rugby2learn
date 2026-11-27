import { t, type Locale, type UiKey } from '../i18n';
import type { Card, Outcome } from '../engine/types';

/** World Rugby Laws of the Game numbering (spec §9). Verify against the current edition before citing a new law. */
export const LAWS = {
  ground: 1,
  advantage: 7,
  scoring: 8,
  'foul-play': 9,
  offside: 10,
  'knock-on': 11,
  restarts: 12,
  tackle: 14,
  ruck: 15,
  maul: 16,
  lineout: 18,
  scrum: 19,
  'penalty-free-kick': 20,
  'in-goal': 21,
} as const;

export type LawKey = keyof typeof LAWS;

export const OUTCOMES = ['penalty', 'free-kick', 'scrum', 'lineout', 'play-on', 'advantage-played'] as const satisfies readonly Outcome[];
export const CARDS = ['yellow', 'red'] as const satisfies readonly Card[];

/** World Rugby Passport page per law. Only verified slugs are listed; others link to the law index. */
const LAW_PAGES: Partial<Record<LawKey, string>> = {
  ground: '1-the-ground',
  scoring: '8-scoring',
  offside: '10-offside-and-onside-in-open-play',
  'foul-play': '9-foul-play',
  'knock-on': '11-knock-forward-or-throw-forward',
  maul: '16-maul',
  lineout: '18-touch-quick-throw-and-lineout',
  advantage: '7-advantage',
  restarts: '12-kick-off-and-restart-kicks',
  'penalty-free-kick': '20-penalty-and-free-kick',
  scrum: '19-scrum',
  tackle: '14-tackle',
  ruck: '15-ruck',
  'in-goal': '21-in-goal',
};
const LAW_INDEX = 'https://passport.world.rugby/laws-of-the-game/laws-by-number/';

export function lawUrl(key: LawKey): string {
  const page = LAW_PAGES[key];
  return page ? `${LAW_INDEX}${page}/` : LAW_INDEX;
}

/** Laws cited by a lesson's steps, in first-seen order. */
export function citedLaws(steps: { referee?: { law?: { key: LawKey } } }[]): LawKey[] {
  return [...new Set(steps.flatMap((s) => (s.referee?.law ? [s.referee.law.key] : [])))];
}

export function isLawKey(v: unknown): v is LawKey {
  return typeof v === 'string' && Object.hasOwn(LAWS, v);
}

const camel = (s: string): string => s.replace(/-(\w)/g, (_, c: string) => c.toUpperCase()).replace(/^\w/, (c) => c.toUpperCase());

/** UI keys are camelCase: law `foul-play` → `lawFoulPlay`, outcome `free-kick` → `outcomeFreeKick`, card `red` → `cardRed`. */
export function lawLabel(lang: Locale, key: LawKey): string {
  return t(lang, `law${camel(key)}` as UiKey);
}
export function outcomeLabel(lang: Locale, o: Outcome): string {
  return t(lang, `outcome${camel(o)}` as UiKey);
}
export function cardLabel(lang: Locale, c: Card): string {
  return t(lang, `card${camel(c)}` as UiKey);
}
