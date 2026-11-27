import { project } from './iso';
import type { Box } from './render';
import type { Entity, EntityState, Pose } from './types';

/**
 * Rugby figures in the «super deformed» style (ADR 0001): big round head, small shirt, stubby legs.
 * Positioned figures (player, referee, ball) are drawn around a local origin at their
 * feet and placed with `translate(project(pos))`, so the player moves them by changing
 * one transform. Every colour is a token.
 */

const n = (v: number): string => String(Math.round(v * 100) / 100 + 0);

/** Bounding size per pose, in screen px (for camera framing): width, height. A metre is TILE_H px tall. */
const BODY: Record<Pose, { w: number; h: number }> = {
  standing: { w: 30, h: 27 },
  bound: { w: 66, h: 13 },
  ground: { w: 20, h: 16 },
};
const HEAD_R = 14;
const SHADOW = { rx: 15, ry: 6 };
const BALL = { rx: 8, ry: 5 };

export const isPositioned = (e: Entity): boolean => e.kind !== 'line' && e.kind !== 'zone';

/** Goal posts (Law 1): uprights 5.6 m apart, crossbar 3 m up; uprights drawn 8 m tall. */
const POSTS = { half: 2.8, bar: 3, top: 8 };

/** Super-deformed player: oversized head with eyes looking ahead, small shirt with the number, stubby legs. */
function chibiMarkup(pose: Pose, cls: string, fill: string, label?: string): string {
  const num = (x: number, y: number) => (label === undefined ? '' : `<text class="fig-number" x="${x}" y="${y}" dy="0.35em" text-anchor="middle">${label}</text>`);
  const head = (cx: number, cy: number, r: number) =>
    `<circle class="fig-head" cx="${cx}" cy="${cy}" r="${r}" style="fill:${fill}"/>` +
    `<circle class="fig-eye" cx="${cx + r * 0.2}" cy="${cy - 1}" r="1.8"/><circle class="fig-eye" cx="${cx + r * 0.55}" cy="${cy - 1}" r="1.8"/>`;
  const shadow = `<ellipse class="fig-shadow" cx="0" cy="0" rx="${SHADOW.rx}" ry="${SHADOW.ry}"/>`;
  if (pose === 'ground') {
    return (
      shadow +
      `<path class="fig-legs" d="M-6,-4 L-18,-3 M-6,-1 L-18,0"/>` +
      `<rect class="fig-body ${cls}" x="-8" y="-12" width="22" height="11" rx="5" style="fill:${fill}"/>` +
      head(26, -10, 12) +
      num(3, -6)
    );
  }
  if (pose === 'bound') {
    return (
      shadow +
      `<path class="fig-legs" d="M-8,-10 L-11,0 M-2,-10 L0,0"/>` +
      `<path class="fig-body ${cls}" d="M-12,-22 L10,-26 L12,-12 L-10,-8 Z" style="fill:${fill}"/>` +
      head(20, -26, 13) +
      num(0, -17)
    );
  }
  return (
    shadow +
    `<path class="fig-legs" d="M-4,-9 L-4,0 M4,-9 L4,0"/>` +
    `<rect class="fig-body ${cls}" x="-11" y="-27" width="22" height="18" rx="7" style="fill:${fill}"/>` +
    `<path class="fig-arms" d="M-11,-24 L-15,-14 M11,-24 L15,-14"/>` +
    head(0, -38, HEAD_R) +
    num(0, -18)
  );
}

/** Inner markup of an entity. Positioned kinds are local to their feet; lines and zones use absolute coordinates. */
export function figureMarkup(e: Entity, state: EntityState): string {
  const body = chibiMarkup;
  switch (e.kind) {
    case 'player': {
      const fill = e.team === 'b' ? 'url(#team-b-stripes)' : 'var(--team-a)';
      return body(state.pose ?? 'standing', `fig-player team-${e.team}`, fill, String(e.number ?? ''));
    }
    case 'referee':
      return body(state.pose ?? 'standing', 'fig-referee', 'var(--ink)');
    case 'ball':
      return (
        `<ellipse class="fig-shadow fig-ball-shadow" cx="0" cy="0" rx="${BALL.rx}" ry="${n(BALL.ry / 2)}"/>` +
        `<ellipse class="fig-ball" cx="0" cy="${-BALL.ry}" rx="${BALL.rx}" ry="${BALL.ry}"/>`
      );
    case 'posts': {
      const pt = (y: number, z: number) => { const p = project({ x: 0, y, z }); return `${n(p.sx)},${n(p.sy)}`; };
      return (
        `<path class="fig-post" d="M${pt(-POSTS.half, 0)} L${pt(-POSTS.half, POSTS.top)}"/>` +
        `<path class="fig-post" d="M${pt(POSTS.half, 0)} L${pt(POSTS.half, POSTS.top)}"/>` +
        `<path class="fig-crossbar" d="M${pt(-POSTS.half, POSTS.bar)} L${pt(POSTS.half, POSTS.bar)}"/>`
      );
    }
    case 'line': {
      const a = project(state.pos);
      const b = project(state.to ?? state.pos);
      return `<path class="fig-line" d="M${n(a.sx)},${n(a.sy)} L${n(b.sx)},${n(b.sy)}"/>`;
    }
    case 'zone': {
      const p = state.pos;
      const q = state.to ?? state.pos;
      const pts = [p, { x: q.x, y: p.y }, q, { x: p.x, y: q.y }].map((c) => project(c)).map((c) => `${n(c.sx)},${n(c.sy)}`);
      return `<polygon class="fig-zone" points="${pts.join(' ')}"/>`;
    }
  }
}

/** Screen-space bounds of an entity at a given state, for camera framing. */
export function figureBox(e: Entity, state: EntityState): Box {
  if (e.kind === 'line' || e.kind === 'zone') {
    const pts = e.kind === 'line'
      ? [state.pos, state.to ?? state.pos]
      : [state.pos, { x: (state.to ?? state.pos).x, y: state.pos.y }, state.to ?? state.pos, { x: state.pos.x, y: (state.to ?? state.pos).y }];
    const sp = pts.map((c) => project(c));
    return {
      minX: Math.min(...sp.map((c) => c.sx)),
      minY: Math.min(...sp.map((c) => c.sy)),
      maxX: Math.max(...sp.map((c) => c.sx)),
      maxY: Math.max(...sp.map((c) => c.sy)),
    };
  }
  const o = project(state.pos);
  if (e.kind === 'posts') {
    const pts = [-POSTS.half, POSTS.half].flatMap((y) => [project({ ...state.pos, y: state.pos.y + y }), project({ ...state.pos, y: state.pos.y + y, z: POSTS.top })]);
    return { minX: Math.min(...pts.map((p) => p.sx)) - 3, minY: Math.min(...pts.map((p) => p.sy)), maxX: Math.max(...pts.map((p) => p.sx)) + 3, maxY: Math.max(...pts.map((p) => p.sy)) };
  }
  if (e.kind === 'ball') return { minX: o.sx - BALL.rx, minY: o.sy - 2 * BALL.ry, maxX: o.sx + BALL.rx, maxY: o.sy + BALL.ry };
  const { w, h } = BODY[state.pose ?? 'standing'];
  const half = Math.max(w / 2 + (state.pose === 'ground' ? 2 * HEAD_R : 0), SHADOW.rx);
  const top = state.pose === 'ground' ? h / 2 + HEAD_R : h + 2 * HEAD_R;
  return { minX: o.sx - half, minY: o.sy - top, maxX: o.sx + half, maxY: o.sy + SHADOW.ry };
}

/** Shared SVG defs: the stripe pattern that tells team b apart without colour. */
export const FIGURE_DEFS =
  '<pattern id="team-b-stripes" patternUnits="userSpaceOnUse" width="6" height="6">' +
  '<rect width="6" height="6" style="fill:var(--team-b)"/>' +
  '<rect y="4" width="6" height="2" style="fill:var(--team-ink);fill-opacity:0.35"/>' +
  '</pattern>';
