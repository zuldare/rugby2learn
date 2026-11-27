/** Referee signal catalogue (spec §7.3). Provisional until Task 8 draws the full set. */
export const SIGNALS = ['penalty'] as const;
export type SignalName = (typeof SIGNALS)[number];

export function isSignalName(v: unknown): v is SignalName {
  return typeof v === 'string' && (SIGNALS as readonly string[]).includes(v);
}
