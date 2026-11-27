import { t, type Locale, type UiKey } from '../i18n';
import type { Card, Outcome } from '../engine/types';

/** World Rugby Laws of the Game numbering (spec §9). Verify against the current edition before citing a new law. */
export const LAWS = {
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
