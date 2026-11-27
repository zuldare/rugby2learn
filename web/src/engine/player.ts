import { figureMarkup, isPositioned } from './figures';
import { project } from './iso';
import { fitViewBox, figureTransform, itemState, visibleBoxes, type ViewBox } from './render';
import { resolveSnapshots } from './snapshots';
import { tween, type Tween } from './tween';
import type { Entity, EntityState, IsoPoint, Scene, Snapshot } from './types';

/** How long figures take to move between two steps. */
export const MOVE_MS = 700;
/** How long the camera takes to reframe between steps. */
export const ZOOM_MS = 450;
/** Height (metres) of a pass with `arc: true` at its midpoint. */
export const ARC_HEIGHT = 1.5;

export type LessonPlayerOptions = {
  onStep?: (index: number) => void;
  reducedMotion?: boolean;
  /** Step to open on (a deep link or saved progress): drawn directly, never animated from step 0. */
  startAt?: number;
};

/** Key events from inside these keep their native meaning instead of changing step. */
const NATIVE_KEYS_SELECTOR = 'input, select, textarea, [contenteditable]:not([contenteditable="false"]), form, pre';

const n = (v: number): string => String(Math.round(v * 100) / 100 + 0);
const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
const lerpPt = (a: IsoPoint, b: IsoPoint, t: number): IsoPoint => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) });

/**
 * Drives a scene rendered by `renderScene` (spec §8.2).
 *
 * Each step has a resolved snapshot. `goTo(i)` cancels whatever is moving, applies the
 * classes of step i (visibility, highlight, pose) and tweens every figure from where it
 * is drawn right now to its place in snapshot i, so an interrupted move continues from
 * the current frame and always ends exactly on the last requested snapshot. A pass with
 * `arc: true` lifts the ball, but only when stepping forward one step.
 */
export class LessonPlayer {
  private current = 0;
  private running: Tween | null = null;
  private zooming: Tween | null = null;
  private framed = false;
  /** False until the first step is drawn: the first draw snaps instead of animating. */
  private framedOnce = false;
  private readonly snapshots: Snapshot[];
  /** What is drawn right now, per entity (updated every frame). */
  private shown: Snapshot;
  private readonly svg: SVGSVGElement | null;
  private readonly reducedMotion: boolean;
  private readonly onKey = (ev: KeyboardEvent) => this.handleKey(ev);

  constructor(
    private readonly root: HTMLElement,
    private readonly scene: Scene,
    private readonly opts: LessonPlayerOptions = {},
  ) {
    if (scene.steps.length === 0) throw new Error('LessonPlayer: scene has no steps');
    this.snapshots = resolveSnapshots(scene);
    this.shown = structuredClone(this.snapshots[0]!);
    this.svg = root.querySelector('svg');
    this.reducedMotion = opts.reducedMotion ?? prefersReducedMotion();
    if (!root.hasAttribute('tabindex')) root.tabIndex = 0;
    root.addEventListener('keydown', this.onKey);
    this.goTo(opts.startAt ?? 0);
  }

  get index(): number {
    return this.current;
  }

  goTo(index: number): void {
    const last = this.scene.steps.length - 1;
    const i = Math.min(last, Math.max(0, Math.trunc(index) || 0));
    this.running?.cancel();
    this.running = null;
    const forwardOne = this.framedOnce && i === this.current + 1;
    this.current = i;
    const step = this.scene.steps[i]!;
    const target = this.snapshots[i]!;
    const arcs = new Map<string, number>(
      forwardOne ? step.moves.filter((m) => m.arc).map((m) => [m.entity, typeof m.arc === 'number' ? m.arc : ARC_HEIGHT]) : [],
    );

    for (const el of this.figures()) {
      const id = el.dataset.id ?? '';
      const { hidden, highlighted } = itemState(step, id);
      el.classList.toggle('is-hidden', hidden);
      el.classList.toggle('is-highlighted', highlighted);
    }
    this.applyPoses(target);
    this.reorder(target);
    this.root.dataset.step = step.id;
    this.svg?.setAttribute('aria-describedby', `describe-${step.id}`);
    this.reframe();
    this.opts.onStep?.(i);

    const from = structuredClone(this.shown);
    if (this.reducedMotion || !this.framedOnce) {
      this.framedOnce = true;
      this.draw(from, target, 1, arcs);
      return;
    }
    const run = tween(MOVE_MS, (t) => this.draw(from, target, t, arcs));
    this.running = run;
    void run.finished.then(() => {
      if (this.running !== run) return;
      this.running = null;
      this.draw(from, target, 1, arcs); // exact resting state regardless of the last frame
    });
  }


  next(): void {
    this.goTo(this.current + 1);
  }

  prev(): void {
    this.goTo(this.current - 1);
  }

  destroy(): void {
    this.running?.cancel();
    this.running = null;
    this.zooming?.cancel();
    this.root.removeEventListener('keydown', this.onKey);
  }

  private handleKey(ev: KeyboardEvent): void {
    // Modified keys belong to the browser (Alt+←/→ is history navigation), and
    // keys typed inside controls, forms or code keep their native behaviour
    // (radio groups move with arrows, wide <pre> blocks scroll sideways).
    if (ev.altKey || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
    const native = ev.target instanceof Element ? ev.target.closest(NATIVE_KEYS_SELECTOR) : null;
    if (native && native !== this.root && this.root.contains(native)) return;
    const target: Record<string, number> = {
      ArrowRight: this.current + 1,
      ArrowLeft: this.current - 1,
      Home: 0,
      End: this.scene.steps.length - 1,
    };
    if (!(ev.key in target)) return;
    ev.preventDefault();
    this.goTo(target[ev.key]);
  }

  private figures(): SVGGElement[] {
    return [...this.root.querySelectorAll<SVGGElement>('.iso-entity')];
  }

  private entity(id: string): Entity | undefined {
    return this.scene.entities.find((e) => e.id === id);
  }

  /** Draws every entity between `from` and `to` at progress `t`; arcing entities rise and fall. */
  private draw(from: Snapshot, to: Snapshot, t: number, arcs: Map<string, number>): void {
    for (const el of this.figures()) {
      const id = el.dataset.id ?? '';
      const e = this.entity(id);
      const a = from[id];
      const b = to[id];
      if (!e || !a || !b) continue;
      const state: EntityState = { ...b, pos: lerpPt(a.pos, b.pos, t) };
      if (isPositioned(e)) {
        const h = arcs.get(id);
        if (h !== undefined) state.pos.z = 4 * h * t * (1 - t);
        el.setAttribute('transform', figureTransform(state));
      } else if (a.to && b.to) {
        state.to = lerpPt(a.to, b.to, t);
        const path = el.querySelector('path');
        if (path) {
          const p = project(state.pos);
          const q = project(state.to);
          path.setAttribute('d', `M${n(p.sx)},${n(p.sy)} L${n(q.sx)},${n(q.sy)}`);
        } else el.innerHTML = figureMarkup(e, state);
      }
      this.shown[id] = { ...state, pos: { x: state.pos.x, y: state.pos.y } };
    }
  }

  /** Redraws figures whose pose changes at this step (a pose is a different drawing, not a tween). */
  private applyPoses(target: Snapshot): void {
    for (const el of this.figures()) {
      const id = el.dataset.id ?? '';
      const e = this.entity(id);
      const pose = target[id]?.pose;
      if (!e || (e.kind !== 'player' && e.kind !== 'referee')) continue;
      const next = `pose-${pose ?? 'standing'}`;
      if (el.classList.contains(next)) continue;
      el.classList.remove('pose-standing', 'pose-bound', 'pose-ground');
      el.classList.add(next);
      el.innerHTML = figureMarkup(e, { ...target[id]!, pos: this.shown[id]?.pos ?? target[id]!.pos });
      if (this.shown[id]) this.shown[id]!.pose = pose;
    }
  }

  /** Keeps painter's order right for where figures end up. */
  private reorder(target: Snapshot): void {
    const layer = this.root.querySelector('.iso-entities');
    if (!layer) return;
    const depth = (el: Element) => {
      const p = target[(el as HTMLElement).dataset.id ?? '']?.pos;
      return p ? p.x + p.y : 0;
    };
    const els = [...layer.children];
    const sorted = [...els].sort((a, b) => depth(a) - depth(b));
    if (sorted.some((el, k) => el !== els[k])) layer.append(...sorted);
  }

  /** Moves the camera (the svg viewBox) to frame the visible entities; snaps on the first step or with reduced motion. */
  private reframe(): void {
    const svg = this.svg;
    const full = parseView(svg?.dataset.fullView);
    if (!svg || !full) return;
    const step = this.scene.steps[this.current]!;
    const to = fitViewBox(visibleBoxes(this.scene, step, this.snapshots[this.current]!), full);
    const from = parseView(svg.getAttribute('viewBox') ?? undefined) ?? to;
    this.zooming?.cancel();
    this.zooming = null;
    const set = (v: ViewBox) => svg.setAttribute('viewBox', v.map((x) => n(x)).join(' '));
    centreStage(svg);
    if (!this.framed || this.reducedMotion || from.every((v, i) => Math.abs(v - to[i]!) < 0.5)) {
      this.framed = true;
      set(to);
      return;
    }
    this.zooming = tween(ZOOM_MS, (t) => set(from.map((v, i) => v + (to[i]! - v) * t) as ViewBox));
  }
}

/** On narrow screens the stage scrolls sideways (lesson.css): keep the framed step in the middle. */
function centreStage(svg: SVGSVGElement): void {
  const stage = svg.parentElement;
  if (stage && stage.scrollWidth > stage.clientWidth) stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2;
}

function parseView(attr: string | undefined): ViewBox | null {
  const v = (attr ?? '').split(' ').map(Number);
  return v.length === 4 && v.every(Number.isFinite) && v[2] > 0 && v[3] > 0 ? (v as ViewBox) : null;
}

function prefersReducedMotion(): boolean {
  try {
    return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}
