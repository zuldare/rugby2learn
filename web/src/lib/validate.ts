import { locales } from '../i18n';
import { isSignalName } from '../engine/signals';
import { resolveSnapshots } from '../engine/snapshots';
import type { Locale, LessonText, Scene } from '../engine/types';
import { CARDS, isLawKey, LAWS, OUTCOMES } from './laws';

const LEVELS = ['beginner', 'intermediate', 'advanced'];

function duplicates(ids: string[]): string[] {
  const seen = new Set<string>();
  const dup = new Set<string>();
  for (const id of ids) (seen.has(id) ? dup : seen).add(id);
  return [...dup];
}

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const isText = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const isTextList = (v: unknown): v is string[] => Array.isArray(v) && v.every((x) => typeof x === 'string');

/**
 * Checks the shape of a lesson's YAML frontmatter so a typo yields a clear
 * message (`es.md: frontmatter "recap.pros" must be …`) instead of a TypeError
 * later in the build. Returns every problem found.
 */
export function validateFrontmatter(meta: Record<string, unknown>, file: string): string[] {
  const errors: string[] = [];
  const err = (key: string, msg: string) => errors.push(`${file}: frontmatter "${key}" ${msg}`);
  const missing = (key: string) => err(key, 'is missing');

  for (const key of ['title', 'summary'] as const) {
    if (meta[key] === undefined) missing(key);
    else if (!isText(meta[key])) err(key, 'must be a non-empty string');
  }
  if (meta.minutes === undefined) missing('minutes');
  else if (typeof meta.minutes !== 'number' || !(meta.minutes > 0)) err('minutes', 'must be a positive number');
  if (meta.level === undefined) missing('level');
  else if (!LEVELS.includes(meta.level as string)) err('level', `must be one of ${LEVELS.join(', ')}`);

  if (meta.recap === undefined) missing('recap');
  else if (!isObject(meta.recap)) err('recap', 'must be an object with why, who, allowed, notAllowed, related');
  else {
    if (!isText(meta.recap.why)) err('recap.why', 'must be a non-empty string');
    for (const key of ['who', 'allowed', 'notAllowed', 'related'] as const) {
      if (!isTextList(meta.recap[key])) err(`recap.${key}`, 'must be a list of strings');
    }
  }

  if (meta.quiz === undefined) missing('quiz');
  else if (!Array.isArray(meta.quiz)) err('quiz', 'must be a list of questions');
  else {
    meta.quiz.forEach((q: unknown, i) => {
      const at = `quiz[${i + 1}]`; // 1-based, like "quiz question 1" in validateLesson
      if (!isObject(q)) return err(at, 'must be an object with q, options, answer, explain');
      if (!isText(q.q)) err(`${at}.q`, 'must be a non-empty string');
      if (!isTextList(q.options) || q.options.length < 2) err(`${at}.options`, 'must be a list of at least 2 strings');
      if (!Number.isInteger(q.answer)) err(`${at}.answer`, 'must be an integer');
      if (!isText(q.explain)) err(`${at}.explain`, 'must be a non-empty string');
    });
  }
  return errors;
}

export function validateLesson(
  slug: string,
  scene: Scene,
  texts: Record<Locale, LessonText>,
  catalogSlugs: ReadonlySet<string>,
): string[] {
  const errors: string[] = [];
  const sceneFile = `${slug}/scene.ts`;
  const entityIds = new Set(scene.entities.map((e) => e.id));

  // Unique ids: the player and the DOM address items by id.
  for (const [what, ids] of [
    ['entity', scene.entities.map((e) => e.id)],
    ['step', scene.steps.map((s) => s.id)],
  ] as const) {
    for (const id of duplicates([...ids])) errors.push(`${sceneFile}: duplicate ${what} id "${id}"`);
  }

  // Rule 4: step count
  if (scene.steps.length < 6 || scene.steps.length > 10) {
    errors.push(`${sceneFile}: ${scene.steps.length} steps (allowed 6..10)`);
  }

  // Rule 2: references
  for (const step of scene.steps) {
    for (const id of [...step.visible, ...step.highlight]) {
      if (!entityIds.has(id)) {
        errors.push(`${sceneFile}: step "${step.id}" references unknown entity "${id}"`);
      }
    }
  }

  errors.push(...validateRugby(sceneFile, scene));

  // Rules 1, 4, 5: texts
  const sceneIds = scene.steps.map((s) => s.id);
  for (const locale of locales) {
    const file = `${slug}/${locale}.md`;
    const text = texts[locale];
    const textIds = text.steps.map((s) => s.id);
    for (const id of duplicates(textIds)) errors.push(`${file}: duplicate step id "${id}"`);

    let structural = false;
    sceneIds.forEach((id, i) => {
      if (!textIds.includes(id)) {
        structural = true;
        const prev = i > 0 ? `after "${sceneIds[i - 1]}"` : 'as first step';
        errors.push(`${file}: step "${id}" missing (expected ${prev})`);
      }
    });
    for (const id of textIds) {
      if (!sceneIds.includes(id)) {
        structural = true;
        errors.push(`${file}: step "${id}" not in scene`);
      }
    }
    if (!structural && textIds.join(',') !== sceneIds.join(',')) {
      errors.push(
        `${file}: step order differs from scene (expected ${sceneIds.join(', ')}; found ${textIds.join(', ')})`,
      );
    }

    for (const s of text.steps) {
      if (!s.describe || s.describe.trim() === '') {
        errors.push(`${file}: step "${s.id}" has no @describe`);
      }
    }

    if (text.quiz.length < 3 || text.quiz.length > 5) {
      errors.push(`${file}: ${text.quiz.length} quiz questions (allowed 3..5)`);
    }
    for (const r of text.recap.related) {
      if (!catalogSlugs.has(r)) errors.push(`${file}: recap.related "${r}" is not in the catalog`);
    }

    text.quiz.forEach((q, i) => {
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) {
        errors.push(`${file}: quiz question ${i + 1} answer ${q.answer} out of range`);
      }
    });
  }

  return errors;
}

const inside = (p: { x: number; y: number }, scene: Scene): boolean => {
  const { from, to } = scene.frame;
  return p.x >= Math.min(from.x, to.x) && p.x <= Math.max(from.x, to.x) && p.y >= Math.min(from.y, to.y) && p.y <= Math.max(from.y, to.y);
};

/** Spec §8.3: entities, moves, frame and referee references. */
function validateRugby(sceneFile: string, scene: Scene): string[] {
  const errors: string[] = [];
  const byId = new Map(scene.entities.map((e) => [e.id, e]));

  const numbers = new Map<string, number>();
  for (const e of scene.entities) {
    const shaped = e.kind === 'line' || e.kind === 'zone';
    if (shaped && !e.to) errors.push(`${sceneFile}: entity "${e.id}" (${e.kind}) needs "to"`);
    if (!shaped && e.to) errors.push(`${sceneFile}: entity "${e.id}" (${e.kind}) cannot have "to"`);
    if (e.kind === 'player') {
      const ok = (e.team === 'a' || e.team === 'b') && Number.isInteger(e.number) && e.number! >= 1 && e.number! <= 15;
      if (!ok) errors.push(`${sceneFile}: entity "${e.id}" (player) needs team and number 1..15`);
      else {
        const key = `${e.number} in team ${e.team}`;
        numbers.set(key, (numbers.get(key) ?? 0) + 1);
      }
    } else if (e.team !== undefined || e.number !== undefined) {
      errors.push(`${sceneFile}: entity "${e.id}" (${e.kind}) cannot have team/number`);
    }
  }
  for (const [key, count] of numbers) if (count > 1) errors.push(`${sceneFile}: duplicate number ${key}`);

  for (const step of scene.steps) {
    const at = `${sceneFile}: step "${step.id}"`;
    for (const m of step.moves) {
      if (!byId.has(m.entity)) errors.push(`${at} moves unknown entity "${m.entity}"`);
      else if (!step.visible.includes(m.entity)) errors.push(`${at} moves entity "${m.entity}" which is not visible`);
    }
    const ref = step.referee;
    if (!ref) continue;
    if (ref.signal === undefined && ref.law === undefined && ref.outcome === undefined && ref.card === undefined) {
      errors.push(`${at} has an empty referee block`);
      continue;
    }
    if (ref.signal !== undefined && !isSignalName(ref.signal)) errors.push(`${at} has unknown signal "${String(ref.signal)}"`);
    if (ref.law !== undefined) {
      if (!isLawKey(ref.law.key)) errors.push(`${at} has unknown law "${String(ref.law.key)}"`);
      else if (ref.law.number !== LAWS[ref.law.key]) errors.push(`${at} law ${ref.law.key} must be number ${LAWS[ref.law.key]} (got ${ref.law.number})`);
    }
    if (ref.outcome !== undefined && !(OUTCOMES as readonly string[]).includes(ref.outcome)) errors.push(`${at} has unknown outcome "${String(ref.outcome)}"`);
    if (ref.card !== undefined && !(CARDS as readonly string[]).includes(ref.card)) errors.push(`${at} has unknown card "${String(ref.card)}"`);
  }

  const snapshots = resolveSnapshots(scene);
  scene.steps.forEach((step, i) => {
    for (const id of step.visible) {
      const state = snapshots[i]![id];
      if (!state) continue;
      if (!inside(state.pos, scene) || (state.to && !inside(state.to, scene))) {
        errors.push(`${sceneFile}: entity "${id}" at step "${step.id}" is outside frame`);
      }
    }
  });
  return errors;
}
