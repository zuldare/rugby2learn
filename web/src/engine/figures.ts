import { project } from './iso';
import type { Box } from './render';
import type { Entity, EntityState, Pose } from './types';

/**
 * Rugby figures in a retro sports-sprite, super-deformed style (ADR 0001).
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
const HEAD_R = 13;
const SHADOW = { rx: 15, ry: 6 };
const BALL = { rx: 8, ry: 5 };

export const isPositioned = (e: Entity): boolean => e.kind !== 'line' && e.kind !== 'zone';

/** Goal posts (Law 1): uprights 5.6 m apart, crossbar 3 m up; uprights drawn 8 m tall. */
const POSTS = { half: 2.8, bar: 3, top: 8 };

/** Skin tone token for a player: varies with the shirt number so a squad is not uniform. */
export function skinTone(number = 1): string {
  return `var(--skin-${((Math.max(1, number) - 1) % 4) + 1})`;
}

/**
 * Retro sports-sprite player (ADR 0001): big head with hair, eyes and brows, a sturdy shirt with
 * the number, shorts, socks in the team colour and boots. Drawn per pose around the feet.
 */
function spriteMarkup(pose: Pose, cls: string, fill: string, skin: string, label?: string, mirror = false): string {
  // Team b faces the other way: the body is mirrored, the shirt number is drawn after it unmirrored.
  let numAt: [number, number] | null = null;
  const num = (x: number, y: number) => {
    numAt = [x, y];
    return '';
  };
  const finish = (body: string) => {
    const wrapped = mirror ? `<g transform="scale(-1 1)">${body}</g>` : body;
    if (label === undefined || !numAt) return wrapped;
    const [x, y] = numAt;
    return wrapped + `<text class="fig-number" x="${mirror ? -x : x}" y="${y}" dy="0.35em" text-anchor="middle">${label}</text>`;
  };
  // Head facing the reader's right: hair cap on top, two eyes and brows towards the face side.
  const head = (cx: number, cy: number, r: number) =>
    `<circle class="fig-head" cx="${cx}" cy="${cy}" r="${r}" style="fill:${skin}"/>` +
    `<path class="fig-hair" d="M${cx - r},${cy - 2} Q${cx - r + 1},${cy - r - 3} ${cx},${cy - r - 2} Q${cx + r - 1},${cy - r - 3} ${cx + r},${cy - 2} Q${cx + r * 0.4},${cy - r * 0.55} ${cx - r * 0.1},${cy - r * 0.6} Q${cx - r * 0.6},${cy - r * 0.5} ${cx - r},${cy - 2} Z"/>` +
    `<path class="fig-brow" d="M${cx + r * 0.05},${cy - 4} l4,-1 M${cx + r * 0.45},${cy - 4} l4,-1"/>` +
    `<circle class="fig-eye" cx="${cx + r * 0.2}" cy="${cy}" r="1.9"/><circle class="fig-eye" cx="${cx + r * 0.6}" cy="${cy}" r="1.9"/>`;
  const shadow = `<ellipse class="fig-shadow" cx="0" cy="0" rx="${SHADOW.rx}" ry="${SHADOW.ry}"/>`;
  const arm = (d: string) => `<path class="fig-arms" d="${d}" style="stroke:${skin}"/>`;
  if (pose === 'ground') {
    return finish(
      shadow +
      `<rect class="fig-socks fig-legs" x="-22" y="-7" width="8" height="5" rx="2" style="fill:${fill}"/>` +
      `<rect class="fig-shorts" x="-14" y="-9" width="7" height="8" rx="2"/>` +
      `<rect class="fig-body ${cls}" x="-8" y="-13" width="22" height="12" rx="5" style="fill:${fill}"/>` +
      head(26, -10, 12) +
      num(3, -7)
    );
  }
  if (pose === 'bound') {
    return finish(
      shadow +
      `<path class="fig-socks fig-legs" d="M-11,-8 L-13,-1 L-9,-1 L-7,-8 Z M-3,-8 L-2,-1 L2,-1 L1,-8 Z" style="fill:${fill}"/>` +
      `<rect class="fig-shorts" x="-12" y="-14" width="14" height="7" rx="2"/>` +
      `<path class="fig-body ${cls}" d="M-12,-24 L10,-28 L12,-13 L-10,-10 Z" style="fill:${fill}"/>` +
      arm('M8,-24 L18,-16') +
      head(20, -27, 13) +
      num(0, -19)
    );
  }
  return finish(
    shadow +
    `<ellipse class="fig-boot" cx="-4" cy="-1" rx="3.5" ry="2"/><ellipse class="fig-boot" cx="4" cy="-1" rx="3.5" ry="2"/>` +
    `<path class="fig-socks fig-legs" d="M-7,-9 h5 v7 h-5 Z M2,-9 h5 v7 h-5 Z" style="fill:${fill}"/>` +
    `<rect class="fig-shorts" x="-9" y="-15" width="18" height="7" rx="2"/>` +
    arm('M-11,-26 L-15,-16 M11,-26 L15,-16') +
    `<rect class="fig-body ${cls}" x="-11" y="-30" width="22" height="16" rx="5" style="fill:${fill}"/>` +
    head(0, -42, 13) +
    num(0, -22)
  );
}

/** Inner markup of an entity. Positioned kinds are local to their feet; lines and zones use absolute coordinates. */
export function figureMarkup(e: Entity, state: EntityState): string {
  switch (e.kind) {
    case 'player': {
      const fill = e.team === 'b' ? 'url(#team-b-stripes)' : 'var(--team-a)';
      return spriteMarkup(state.pose ?? 'standing', `fig-player team-${e.team}`, fill, skinTone(e.number), String(e.number ?? ''), e.team === 'b');
    }
    case 'referee':
      return spriteMarkup(state.pose ?? 'standing', 'fig-referee', 'var(--ink)', skinTone(2));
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
