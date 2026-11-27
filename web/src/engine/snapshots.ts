import type { EntityState, Scene, Snapshot } from './types';

/**
 * Folds each step's `moves` over the previous step's state (spec §8.2), so a lesson
 * only declares what changes while every step still gets a complete, independent snapshot.
 */
export function resolveSnapshots(scene: Scene): Snapshot[] {
  let current: Snapshot = {};
  for (const e of scene.entities) {
    const state: EntityState = { pos: { ...e.pos } };
    if (e.to) state.to = { ...e.to };
    if (e.pose) state.pose = e.pose;
    current[e.id] = state;
  }
  return scene.steps.map((step) => {
    current = structuredClone(current);
    for (const m of step.moves) {
      const state = current[m.entity];
      if (!state) continue; // validateLesson reports unknown entities
      if (m.pos) state.pos = { ...m.pos };
      if (m.to) state.to = { ...m.to };
      if (m.pose) state.pose = m.pose;
    }
    return current;
  });
}
