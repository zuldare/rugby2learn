import { project, TILE_H } from './iso';
import type { Box } from './render';
import type { Entity, EntityState, Pose } from './types';

/**
 * Provisional rugby figures (final style chosen in the figures lab, Task 9).
 * Positioned figures (player, referee, ball) are drawn around a local origin at their
 * feet and placed with `translate(project(pos))`, so the player moves them by changing
 * one transform. Every colour is a token.
 */

const n = (v: number): string => String(Math.round(v * 100) / 100 + 0);

/** Body size per pose, in screen px: width, height. A metre is TILE_H px tall. */
const BODY: Record<Pose, { w: number; h: number }> = {
  standing: { w: 20, h: 1.8 * TILE_H },
  bound: { w: 30, h: 0.95 * TILE_H },
  ground: { w: 44, h: 0.45 * TILE_H },
};
const HEAD_R = 7;
const SHADOW = { rx: 15, ry: 6 };
const BALL = { rx: 8, ry: 5 };

/** Lab candidates (Task 9): geometric pawn (default) or simplified human silhouette. */
export type FigureStyle = 'pawn' | 'silhouette';

export const isPositioned = (e: Entity): boolean => e.kind === 'player' || e.kind === 'referee' || e.kind === 'ball';

function bodyMarkup(pose: Pose, cls: string, fill: string, label?: string): string {
  const { w, h } = BODY[pose];
  const head =
    pose === 'ground'
      ? `<circle class="fig-head" cx="${n(w / 2 + HEAD_R - 2)}" cy="${n(-h / 2)}" r="${HEAD_R}" style="fill:${fill}"/>`
      : `<circle class="fig-head" cx="${pose === 'bound' ? n(w / 2 - 2) : 0}" cy="${n(-h - HEAD_R + 2)}" r="${HEAD_R}" style="fill:${fill}"/>`;
  return (
    `<ellipse class="fig-shadow" cx="0" cy="0" rx="${SHADOW.rx}" ry="${SHADOW.ry}"/>` +
    `<rect class="fig-body ${cls}" x="${n(-w / 2)}" y="${n(-h)}" width="${w}" height="${n(h)}" rx="${n(Math.min(w, h) / 2.5)}" style="fill:${fill}"/>` +
    head +
    (label === undefined ? '' : `<text class="fig-number" x="0" y="${n(-h / 2)}" dy="0.35em" text-anchor="middle">${label}</text>`)
  );
}

/** Simplified human: head, shirt (torso) carrying the number, shorts and two legs; posture per pose. */
function silhouetteMarkup(pose: Pose, cls: string, fill: string, label?: string): string {
  const num = (x: number, y: number) => (label === undefined ? '' : `<text class="fig-number" x="${x}" y="${y}" dy="0.35em" text-anchor="middle">${label}</text>`);
  const shadow = `<ellipse class="fig-shadow" cx="0" cy="0" rx="${SHADOW.rx}" ry="${SHADOW.ry}"/>`;
  if (pose === 'ground') {
    return (
      shadow +
      `<path class="fig-legs" d="M-4,-6 L-22,-4 M-4,-2 L-22,0"/>` +
      `<rect class="fig-body ${cls}" x="-6" y="-12" width="26" height="12" rx="5" style="fill:${fill}"/>` +
      `<circle class="fig-head" cx="27" cy="-7" r="${HEAD_R}" style="fill:${fill}"/>` +
      num(7, -6)
    );
  }
  if (pose === 'bound') {
    return (
      shadow +
      `<path class="fig-legs" d="M-10,-18 L-14,0 M-4,-18 L-2,0"/>` +
      `<path class="fig-body ${cls}" d="M-14,-30 L14,-34 L16,-20 L-12,-16 Z" style="fill:${fill}"/>` +
      `<circle class="fig-head" cx="22" cy="-30" r="${HEAD_R}" style="fill:${fill}"/>` +
      num(1, -25)
    );
  }
  return (
    shadow +
    `<path class="fig-legs" d="M-5,-26 L-6,0 M5,-26 L6,0"/>` +
    `<path class="fig-body ${cls}" d="M-11,-54 L11,-54 L9,-24 L-9,-24 Z" style="fill:${fill}"/>` +
    `<path class="fig-arms" d="M-11,-52 L-15,-30 M11,-52 L15,-30"/>` +
    `<circle class="fig-head" cx="0" cy="-${54 + HEAD_R - 1}" r="${HEAD_R}" style="fill:${fill}"/>` +
    num(0, -40)
  );
}

/** Inner markup of an entity. Positioned kinds are local to their feet; lines and zones use absolute coordinates. */
export function figureMarkup(e: Entity, state: EntityState, style: FigureStyle = 'pawn'): string {
  const body = style === 'silhouette' ? silhouetteMarkup : bodyMarkup;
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
