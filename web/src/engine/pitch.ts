import { project } from './iso';
import type { PitchFrame } from './types';

/**
 * Painted lines of a rugby union pitch, in metres (spec §7.3): x runs from team a's try line (0)
 * to team b's (100); y runs across (0–70). Dashed lines are the 5 m, 10 m and 15 m markings.
 */
const X_LINES: { at: number; dashed?: boolean }[] = [
  { at: 0 }, { at: 5, dashed: true }, { at: 22 }, { at: 40, dashed: true }, { at: 50 },
  { at: 60, dashed: true }, { at: 78 }, { at: 95, dashed: true }, { at: 100 },
];
const Y_LINES: { at: number; dashed?: boolean }[] = [
  { at: 0 }, { at: 5, dashed: true }, { at: 15, dashed: true }, { at: 55, dashed: true }, { at: 65, dashed: true }, { at: 70 },
];

const n = (v: number): string => String(Math.round(v * 100) / 100 + 0);

/** Grass for the frame plus every painted line that falls inside it, clipped to the frame. */
export function pitchMarkup(frame: PitchFrame): string {
  const x0 = Math.min(frame.from.x, frame.to.x);
  const x1 = Math.max(frame.from.x, frame.to.x);
  const y0 = Math.min(frame.from.y, frame.to.y);
  const y1 = Math.max(frame.from.y, frame.to.y);
  const pt = (x: number, y: number) => {
    const p = project({ x, y });
    return `${n(p.sx)},${n(p.sy)}`;
  };
  const grass = `<polygon class="pitch-grass" points="${[pt(x0, y0), pt(x1, y0), pt(x1, y1), pt(x0, y1)].join(' ')}"/>`;
  // Mowing stripes: every other 5 m band across the pitch.
  const stripes: string[] = [];
  for (let k = Math.floor(x0 / 5); k * 5 < x1; k++) {
    if (k % 2 !== 0) continue;
    const a = Math.max(x0, k * 5);
    const b = Math.min(x1, k * 5 + 5);
    if (b > a) stripes.push(`<polygon class="pitch-stripe" points="${[pt(a, y0), pt(b, y0), pt(b, y1), pt(a, y1)].join(' ')}"/>`);
  }
  const line = (id: string, a: string, b: string, dashed?: boolean) =>
    `<path class="pitch-line${dashed ? ' pitch-line--dashed' : ''}" data-pitch-line="${id}" d="M${a} L${b}"/>`;
  const xs = X_LINES.filter((l) => l.at >= x0 && l.at <= x1).map((l) => line(`x${l.at}`, pt(l.at, y0), pt(l.at, y1), l.dashed));
  const ys = Y_LINES.filter((l) => l.at >= y0 && l.at <= y1).map((l) => line(`y${l.at}`, pt(x0, l.at), pt(x1, l.at), l.dashed));
  return `<g class="pitch" aria-hidden="true">${grass}${stripes.join('')}${xs.join('')}${ys.join('')}</g>`;
}
