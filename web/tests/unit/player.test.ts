import { project } from '../../src/engine/iso';
import { ARC_HEIGHT, LessonPlayer, MOVE_MS } from '../../src/engine/player';
import { renderScene } from '../../src/engine/render';
import { resolveSnapshots } from '../../src/engine/snapshots';
import { arcStep, scene } from './fixtures/scene';

let players: LessonPlayer[] = [];
function mount(reducedMotion = false, onStep?: (i: number) => void) {
  const root = document.createElement('div'); root.innerHTML = renderScene(scene, { step: 0 });
  document.body.append(root);
  const p = new LessonPlayer(root, scene, { reducedMotion, onStep });
  players.push(p);
  return { root, p };
}
const visibleIds = (root: HTMLElement) =>
  [...root.querySelectorAll('.iso-entity:not(.is-hidden)')].map(e => (e as HTMLElement).dataset.id).sort();
const snaps = resolveSnapshots(scene);
/** Screen position encoded in a figure's transform. */
const at = (root: HTMLElement, id: string) => {
  const m = root.querySelector(`[data-id="${id}"]`)!.getAttribute('transform')!.match(/translate\(([-\d.]+) ([-\d.]+)\)/)!;
  return { sx: Number(m[1]), sy: Number(m[2]) };
};
const expectAtSnapshot = (root: HTMLElement, i: number) => {
  for (const id of ['a9', 'a10', 'b7', 'ref', 'ball']) {
    const p = project(snaps[i]![id]!.pos);
    expect(at(root, id).sx, `${id} sx at step ${i}`).toBeCloseTo(p.sx, 1);
    expect(at(root, id).sy, `${id} sy at step ${i}`).toBeCloseTo(p.sy, 1);
  }
};

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'requestAnimationFrame', 'cancelAnimationFrame', 'performance', 'Date'] });
});
afterEach(() => {
  players.forEach(p => p.destroy()); players = [];
  document.body.innerHTML = '';
  vi.useRealTimers();
});

test('mount applies step 0', () => {
  const { root, p } = mount();
  expect(p.index).toBe(0);
  expect(visibleIds(root)).toEqual([...scene.steps[0].visible].sort());
  expect(root.dataset.step).toBe(scene.steps[0].id);
});
test('goTo applies visibility, highlight and the description', () => {
  const { root, p } = mount(true); p.goTo(2);
  expect(visibleIds(root)).toEqual([...scene.steps[2].visible].sort());
  expect([...root.querySelectorAll('.is-highlighted')].map(e => (e as HTMLElement).dataset.id)).toEqual(['b7']);
  expect(root.querySelector('svg')!.getAttribute('aria-describedby')).toBe('describe-contest');
});
test('goTo clamps out-of-range indices', () => {
  const { p } = mount(true); p.goTo(99); expect(p.index).toBe(scene.steps.length - 1); p.goTo(-3); expect(p.index).toBe(0);
});
test('next and prev move one step and clamp', () => {
  const { p } = mount(true);
  p.prev(); expect(p.index).toBe(0);
  p.next(); p.next(); expect(p.index).toBe(2);
  p.prev(); expect(p.index).toBe(1);
});
test('onStep fires after each applied step with the index', () => {
  const calls: number[] = [];
  const { p } = mount(true, i => calls.push(i));
  p.goTo(2); p.next();
  expect(calls).toEqual([0, 2, 3]);
});

// Movement (Review Focus 1–3)
test('goTo(3) with reducedMotion places every figure at snapshot 3 immediately', () => {
  const raf = vi.spyOn(window, 'requestAnimationFrame');
  const { root, p } = mount(true);
  raf.mockClear();
  p.goTo(3);
  expectAtSnapshot(root, 3);
  expect(raf).not.toHaveBeenCalled();
});
test('jumping from 0 to 5 ends exactly at snapshot 5, with poses and line ends', async () => {
  const { root, p } = mount();
  p.goTo(5);
  await vi.advanceTimersByTimeAsync(MOVE_MS + 100);
  expectAtSnapshot(root, 5);
  expect(root.querySelector('[data-id="b7"]')!.classList.contains('pose-bound')).toBe(true);
  expect(root.querySelector('[data-id="a10"]')!.classList.contains('pose-ground')).toBe(true);
  const b = project({ x: 28, y: 39 });
  expect(root.querySelector('[data-id="off"] path')!.getAttribute('d')).toContain(`L${b.sx},${b.sy}`);
});
test('next(); next(); prev() mid-animation leaves the DOM at snapshot 1 with no running tween', async () => {
  const { root, p } = mount();
  p.next(); await vi.advanceTimersByTimeAsync(100);
  p.next(); await vi.advanceTimersByTimeAsync(100);
  p.prev();
  await vi.advanceTimersByTimeAsync(MOVE_MS + 100);
  expectAtSnapshot(root, 1);
  const before = at(root, 'b7');
  await vi.advanceTimersByTimeAsync(MOVE_MS * 2);
  expect(at(root, 'b7')).toEqual(before);
});
test('ball with arc rises mid-flight and lands at its destination', async () => {
  const { root, p } = mount();
  p.goTo(arcStep - 1); await vi.advanceTimersByTimeAsync(MOVE_MS + 100);
  p.goTo(arcStep);
  await vi.advanceTimersByTimeAsync(MOVE_MS / 2);
  const mid = at(root, 'ball');
  const from = project(snaps[arcStep - 1]!.ball!.pos);
  const to = project(snaps[arcStep]!.ball!.pos);
  expect(mid.sy).toBeLessThan((from.sy + to.sy) / 2 - ARC_HEIGHT * 16); // lifted above the straight path
  await vi.advanceTimersByTimeAsync(MOVE_MS);
  expect(at(root, 'ball').sx).toBeCloseTo(to.sx, 1);
  expect(at(root, 'ball').sy).toBeCloseTo(to.sy, 1);
});
test('a non-adjacent jump into an arc step moves the ball in a straight line', async () => {
  const { root, p } = mount();
  p.goTo(arcStep);
  await vi.advanceTimersByTimeAsync(MOVE_MS / 2);
  const mid = at(root, 'ball');
  const from = project(snaps[0]!.ball!.pos);
  const to = project(snaps[arcStep]!.ball!.pos);
  expect(mid.sy).toBeGreaterThan(Math.min(from.sy, to.sy) - 1);
});
test('keyboard navigation', () => {
  const { root, p } = mount();
  root.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' })); expect(p.index).toBe(1);
  root.dispatchEvent(new KeyboardEvent('keydown', { key: 'End' })); expect(p.index).toBe(scene.steps.length - 1);
  root.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' })); expect(p.index).toBe(scene.steps.length - 2);
  root.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home' })); expect(p.index).toBe(0);
});
test('keys with modifiers are left to the browser', () => {
  const { root, p } = mount();
  for (const mod of ['altKey', 'ctrlKey', 'metaKey', 'shiftKey'] as const) {
    const ev = new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true, [mod]: true });
    root.dispatchEvent(ev);
    expect(p.index).toBe(0);
    expect(ev.defaultPrevented).toBe(false);
  }
});
test('keys typed inside form controls, forms and code are left alone', () => {
  const { root, p } = mount();
  root.insertAdjacentHTML(
    'beforeend',
    '<form><fieldset><input type="radio" name="q" id="r1"><input type="radio" name="q"></fieldset></form>' +
      '<textarea></textarea><select><option>a</option></select><div contenteditable="true"><span id="ce">x</span></div>' +
      '<pre><code id="code">x</code></pre>',
  );
  const targets = ['#r1', 'textarea', 'select', '#ce', '#code', 'form'];
  for (const sel of targets) {
    const ev = new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true });
    root.querySelector(sel)!.dispatchEvent(ev);
    expect(p.index, sel).toBe(0);
    expect(ev.defaultPrevented, sel).toBe(false);
  }
  // A key on the lesson itself still navigates.
  root.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }));
  expect(p.index).toBe(1);
});
test('destroy removes keyboard handling and stops movement', async () => {
  const { root, p } = mount(); p.goTo(5);
  p.destroy();
  const frozen = at(root, 'b7');
  await vi.runAllTimersAsync();
  expect(at(root, 'b7')).toEqual(frozen);
  root.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
  expect(p.index).toBe(5);
});

test('startAt resumes on a step without animating from step 0, even with motion on', () => {
  const raf = vi.spyOn(window, 'requestAnimationFrame');
  const root = document.createElement('div'); root.innerHTML = renderScene(scene, { step: 0 });
  document.body.append(root);
  const calls: number[] = [];
  const p = new LessonPlayer(root, scene, { reducedMotion: false, startAt: 4, onStep: (i) => calls.push(i) });
  players.push(p);
  expect(p.index).toBe(4);
  expect(calls).toEqual([4]);
  expectAtSnapshot(root, 4);
  expect(raf.mock.calls.length).toBe(0);
});

test('a numeric arc lifts the ball that many metres at mid-flight (kicks)', async () => {
  const kick = structuredClone(scene);
  kick.steps[arcStep]!.moves = [{ entity: 'ball', pos: { x: 24.5, y: 34 }, arc: 6 }];
  const root = document.createElement('div'); root.innerHTML = renderScene(kick, { step: 0 });
  document.body.append(root);
  const p = new LessonPlayer(root, kick, { reducedMotion: false });
  players.push(p);
  p.goTo(arcStep - 1); await vi.advanceTimersByTimeAsync(MOVE_MS + 100);
  p.goTo(arcStep);
  await vi.advanceTimersByTimeAsync(MOVE_MS / 2);
  const mid = at(root, 'ball');
  const from = project(resolveSnapshots(kick)[arcStep - 1]!.ball!.pos);
  const to = project(resolveSnapshots(kick)[arcStep]!.ball!.pos);
  expect(mid.sy).toBeLessThan((from.sy + to.sy) / 2 - 5 * 32); // ~6 m up, well above a 1.5 m pass
});
