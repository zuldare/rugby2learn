import { FIGURE_DEFS, figureBox, figureMarkup, isPositioned, type FigureStyle } from './figures';
import { project } from './iso';
import { pitchMarkup } from './pitch';
import { resolveSnapshots } from './snapshots';
import type { Entity, EntityState, Scene, SceneStep, Snapshot } from './types';

/**
 * Pure SVG string renderer for a rugby scene (spec §7.3).
 *
 * Layers, back to front: pitch (grass + painted lines), ground marks (lines and zones),
 * figures (players, referee, ball) in painter's order. Every colour is a `var(--…)` token;
 * state (`is-hidden`, `is-highlighted`) lives in engine.css so the player only toggles
 * classes, transforms and line ends. The resolved snapshots travel in `data-snapshots`.
 */

export const MARGIN = 32;

const n = (v: number): string => String(Math.round(v * 100) / 100 + 0);

export function escapeXml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export type Box = { minX: number; minY: number; maxX: number; maxY: number };
export type ViewBox = [number, number, number, number];

/** The canvas is never wider than this times its height. */
export const MAX_ASPECT = 2;

/** A step never zooms in further than this share of the whole scene's width. */
export const MIN_ZOOM = 0.55;

/** Visibility and highlight of one entity at a step. Shared by the static render and the player. */
export function itemState(step: Pick<SceneStep, 'visible' | 'highlight'>, id: string): { hidden: boolean; highlighted: boolean } {
  return { hidden: !step.visible.includes(id), highlighted: step.highlight.includes(id) };
}

/**
 * The viewBox that frames a step: the union of its visible entities plus the margin, grown to the whole
 * scene's aspect ratio and to at least MIN_ZOOM of its width. Shared by the static render and the player.
 */
export function fitViewBox(visible: Box[], full: ViewBox): ViewBox {
  if (visible.length === 0) return full;
  const u: Box = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
  for (const b of visible) {
    u.minX = Math.min(u.minX, b.minX);
    u.minY = Math.min(u.minY, b.minY);
    u.maxX = Math.max(u.maxX, b.maxX);
    u.maxY = Math.max(u.maxY, b.maxY);
  }
  const aspect = full[2] / full[3];
  let w = Math.max(u.maxX - u.minX + 2 * MARGIN, full[2] * MIN_ZOOM);
  let h = u.maxY - u.minY + 2 * MARGIN;
  if (w / h < aspect) w = h * aspect;
  else h = w / aspect;
  if (w >= full[2] || h >= full[3]) return full;
  const cx = (u.minX + u.maxX) / 2;
  const cy = (u.minY + u.maxY) / 2;
  return [cx - w / 2, cy - h / 2, w, h];
}

/** Parses a `data-bbox` attribute ("minX minY maxX maxY"). */
export function parseBox(attr: string | undefined): Box | null {
  const v = (attr ?? '').split(' ').map(Number);
  return v.length === 4 && v.every(Number.isFinite) ? { minX: v[0]!, minY: v[1]!, maxX: v[2]!, maxY: v[3]! } : null;
}

/** The whole pitch window of a scene, plus margin, never flatter than MAX_ASPECT. */
export function fullViewBox(scene: Scene): ViewBox {
  const { from, to } = scene.frame;
  const corners = [from, { x: to.x, y: from.y }, to, { x: from.x, y: to.y }].map((c) => project(c));
  const minX = Math.min(...corners.map((c) => c.sx));
  const maxX = Math.max(...corners.map((c) => c.sx));
  // Leave headroom above the back corner for standing figures.
  const minY = Math.min(...corners.map((c) => c.sy)) - 80;
  const maxY = Math.max(...corners.map((c) => c.sy));
  const full: ViewBox = [minX - MARGIN, minY - MARGIN, maxX - minX + 2 * MARGIN, maxY - minY + 2 * MARGIN];
  if (full[2] / full[3] > MAX_ASPECT) {
    const h = full[2] / MAX_ASPECT;
    full[1] -= (h - full[3]) / 2;
    full[3] = h;
  }
  return full;
}

/** Screen boxes of the entities visible at a step, for framing. */
export function visibleBoxes(scene: Scene, step: SceneStep, snapshot: Snapshot): Box[] {
  return scene.entities.filter((e) => step.visible.includes(e.id)).map((e) => figureBox(e, snapshot[e.id]!));
}

/** `translate(sx sy)` for a positioned figure at a state (z lifts the ball in flight). */
export function figureTransform(state: EntityState): string {
  const p = project(state.pos);
  return `translate(${n(p.sx)} ${n(p.sy)})`;
}

function entityMarkup(e: Entity, state: EntityState, step?: SceneStep, style?: FigureStyle): string {
  const s = step ? itemState(step, e.id) : { hidden: false, highlighted: false };
  const cls =
    `iso-entity kind-${e.kind} tone-${e.tone}` +
    (e.team ? ` team-${e.team}` : '') +
    (e.kind === 'player' || e.kind === 'referee' ? ` pose-${state.pose ?? 'standing'}` : '') +
    (s.hidden ? ' is-hidden' : '') +
    (s.highlighted ? ' is-highlighted' : '');
  const transform = isPositioned(e) ? ` transform="${figureTransform(state)}"` : '';
  return `<g class="${cls}" data-id="${escapeXml(e.id)}"${transform}>${figureMarkup(e, state, style)}</g>`;
}

const DEFS = `<defs>${FIGURE_DEFS}</defs>`;

export type RenderOptions = {
  /** Bake this step (index) into the markup: visibility, highlight, positions and framing. */
  step?: number;
  /** Accessible name of the diagram (`aria-label`). */
  label?: string;
  /** Id of the element describing the diagram (`aria-describedby`). */
  describedBy?: string;
  /** Figure drawing style (lab comparison); defaults to the pawn. */
  figureStyle?: FigureStyle;
};

export function renderScene(scene: Scene, opts: RenderOptions = {}): string {
  const { label, describedBy, figureStyle } = opts;
  const snapshots = resolveSnapshots(scene);
  const index = opts.step === undefined ? undefined : Math.min(Math.max(0, opts.step), scene.steps.length - 1);
  const step = index === undefined ? undefined : scene.steps[index];
  const snap: Snapshot = snapshots[index ?? 0] ?? Object.fromEntries(scene.entities.map((e) => [e.id, { pos: e.pos, to: e.to, pose: e.pose }]));

  const ground = scene.entities.filter((e) => !isPositioned(e));
  const figures = scene.entities
    .map((e, i) => ({ e, i }))
    .filter(({ e }) => isPositioned(e))
    .sort((a, b) => {
      const pa = snap[a.e.id]!.pos;
      const pb = snap[b.e.id]!.pos;
      return pa.x + pa.y - (pb.x + pb.y) || a.i - b.i;
    })
    .map(({ e }) => e);

  const full = fullViewBox(scene);
  const vb = step ? fitViewBox(visibleBoxes(scene, step, snap), full) : full;
  // Snapshots go to the player as compact JSON (pos / to / pose only).
  const data = escapeXml(JSON.stringify(snapshots));
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" class="iso-scene" role="img"` +
    (label !== undefined ? ` aria-label="${escapeXml(label)}"` : '') +
    (describedBy !== undefined ? ` aria-describedby="${escapeXml(describedBy)}"` : '') +
    ` viewBox="${vb.map(n).join(' ')}" data-full-view="${full.map(n).join(' ')}" data-snapshots="${data}">` +
    DEFS +
    pitchMarkup(scene.frame) +
    `<g class="iso-ground">${ground.map((e) => entityMarkup(e, snap[e.id]!, step)).join('')}</g>` +
    `<g class="iso-entities">${figures.map((e) => entityMarkup(e, snap[e.id]!, step, figureStyle)).join('')}</g>` +
    `</svg>`
  );
}
