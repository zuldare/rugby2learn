import { t, type Locale, type UiKey } from '../i18n';

/**
 * Referee signals used by the v1 lessons (spec §7.3), named after World Rugby's official signals
 * (passport.world.rugby → Match official signals). Each is drawn as a front-facing referee whose
 * right arm (the reader's right) points to the non-offending team; dashed paths show motion.
 */
export const SIGNALS = [
  'penalty', // Penalty
  'free-kick', // Free-kick
  'advantage', // Advantage
  'tackler-not-releasing', // Tackler not releasing tackled player
  'not-releasing', // Not releasing ball immediately in the tackle
  'handling-in-ruck', // Handling ball in ruck or scrum
  'joining-from-side', // Joining a ruck or a maul in front of the back foot and from the side
  'offside-ruck', // Offside at scrum, ruck or maul
  'try', // Try and penalty try
  'forward-pass', // Throw forward or forward pass
  'knock-forward', // Knock forward
  'scrum', // Scrum
  'offside-10m', // Offside under 10-metre law or not 10 metres at penalty and free-kicks
  'prop-pulling-down', // Prop pulling down opponent
  'scrum-not-straight', // Throw at scrum not straight
  'high-tackle', // High tackle (foul play)
  'collapsing', // Intentionally collapsing ruck or maul
  'unplayable-maul', // Unplayable ball in maul
  'lineout-not-straight', // Throw at lineout not straight
  'offside-lineout', // Offside in the lineout
  'early-lifting', // Early lifting and lifting in lineout
  'drop-out', // Drop-out
  'tmo', // Referee consults TMO
] as const;
export type SignalName = (typeof SIGNALS)[number];

export function isSignalName(v: unknown): v is SignalName {
  return typeof v === 'string' && (SIGNALS as readonly string[]).includes(v);
}

const camel = (s: string): string => s.replace(/-(\w)/g, (_, c: string) => c.toUpperCase()).replace(/^\w/, (c) => c.toUpperCase());

/** UI keys: `signal<Name>Title` and `signal<Name>Desc`, e.g. `signalFreeKickTitle`. */
export function signalTitle(lang: Locale, name: SignalName): string {
  return t(lang, `signal${camel(name)}Title` as UiKey);
}
export function signalDesc(lang: Locale, name: SignalName): string {
  return t(lang, `signal${camel(name)}Desc` as UiKey);
}

const LEFT_DOWN = '46,50 38,98';
type Gesture = { arms: string[]; extra?: string };

const arrow = (x: number, y: number, dir: 'right' | 'left' | 'down'): string => {
  const pts = { right: `${x},${y} ${x - 7},${y - 4} ${x - 7},${y + 4}`, left: `${x},${y} ${x + 7},${y - 4} ${x + 7},${y + 4}`, down: `${x},${y} ${x - 4},${y - 7} ${x + 4},${y - 7}` }[dir];
  return `<polygon class="sig-arrow" points="${pts}"/>`;
};

const GESTURES: Record<SignalName, Gesture> = {
  penalty: { arms: [LEFT_DOWN, '74,50 108,14'] },
  'free-kick': { arms: [LEFT_DOWN, '74,50 104,50 104,18'] },
  advantage: { arms: [LEFT_DOWN, '74,54 114,86'] },
  'tackler-not-releasing': {
    arms: ['46,52 18,74', '74,52 102,74'],
    extra: `<path class="sig-motion" d="M48,80 Q34,92 20,88"/><path class="sig-motion" d="M72,80 Q86,92 100,88"/>${arrow(100, 88, 'right')}${arrow(20, 88, 'left')}`,
  },
  'not-releasing': {
    arms: ['46,50 52,74 58,70', '74,50 68,74 62,70'],
    extra: '<ellipse class="sig-ball" cx="60" cy="68" rx="11" ry="7"/>',
  },
  'handling-in-ruck': {
    arms: [LEFT_DOWN, '74,52 98,122'],
    extra: `<path class="sig-motion" d="M82,134 Q100,146 116,128"/>${arrow(116, 128, 'right')}`,
  },
  'joining-from-side': {
    arms: [LEFT_DOWN, '74,52 114,52'],
    extra: `<path class="sig-motion" d="M82,38 L114,38"/>${arrow(116, 38, 'right')}`,
  },
  try: { arms: [LEFT_DOWN, '74,50 78,6'] },
  'forward-pass': {
    arms: ['46,52 56,70 66,66', '74,52 80,70 88,64'],
    extra: `<ellipse class="sig-ball" cx="94" cy="60" rx="8" ry="5"/><path class="sig-motion" d="M70,58 L104,50"/>${arrow(106, 50, 'right')}`,
  },
  'knock-forward': {
    arms: [LEFT_DOWN, '74,48 90,14'],
    extra: `<path class="sig-motion" d="M78,10 Q90,2 102,10"/>${arrow(103, 11, 'right')}${arrow(77, 11, 'left')}`,
  },
  scrum: { arms: [LEFT_DOWN, '74,52 116,52'] },
  'prop-pulling-down': {
    arms: [LEFT_DOWN, '74,50 98,46 92,70'],
    extra: `<circle class="sig-hand" cx="92" cy="72" r="5"/><path class="sig-motion" d="M104,50 L104,84"/>${arrow(104, 86, 'down')}`,
  },
  'scrum-not-straight': {
    arms: ['46,54 50,96 62,104', '74,54 72,96 62,104'],
    extra: `<ellipse class="sig-ball" cx="70" cy="106" rx="7" ry="4.5"/><path class="sig-motion" d="M76,108 Q92,110 104,122"/>${arrow(104, 122, 'right')}`,
  },
  'high-tackle': {
    arms: [LEFT_DOWN, '74,50 70,40 52,40'],
    extra: `<path class="sig-motion" d="M44,46 L84,46"/>${arrow(86, 46, 'right')}`,
  },
  collapsing: {
    arms: ['46,52 30,52 34,62', '74,52 90,52 86,62'],
    extra: `<path class="sig-motion" d="M60,6 Q78,16 70,34"/>${arrow(70, 36, 'down')}`,
  },
  'unplayable-maul': {
    arms: ['46,52 8,52', '74,52 90,64 60,48'],
    extra: `<path class="sig-motion" d="M96,70 Q80,86 64,56"/>${arrow(64, 54, 'left')}`,
  },
  'lineout-not-straight': {
    arms: [LEFT_DOWN, '74,50 80,10'],
    extra: `<path class="sig-motion" d="M86,8 Q104,14 98,34"/>${arrow(98, 36, 'down')}`,
  },
  'offside-lineout': {
    arms: [LEFT_DOWN, '74,52 62,62 40,60'],
    extra: `<path class="sig-motion" d="M86,70 L36,70"/>${arrow(34, 70, 'left')}`,
  },
  'early-lifting': {
    arms: ['46,54 54,84', '74,54 66,84'],
    extra: `<circle class="sig-hand" cx="54" cy="86" r="5"/><circle class="sig-hand" cx="66" cy="86" r="5"/><path class="sig-motion" d="M88,96 L88,66"/>${arrow(88, 64, 'down').replace('points="88,64 84,57 92,57"', 'points="88,60 84,67 92,67"')}`,
  },
  'drop-out': {
    arms: [LEFT_DOWN, '74,52 112,70'],
    extra: `<path class="sig-motion" d="M90,96 L118,96"/>`,
  },
  tmo: {
    arms: ['46,52 34,40 40,22', '74,52 86,40 80,22'],
    extra: '<rect class="sig-motion" x="40" y="10" width="40" height="26" rx="3"/>',
  },
  'offside-10m': {
    arms: ['46,50 36,12', '74,50 84,12'],
    extra: '<circle class="sig-hand" cx="35" cy="9" r="5"/><circle class="sig-hand" cx="85" cy="9" r="5"/>',
  },
  'offside-ruck': {
    arms: [LEFT_DOWN, '74,52 80,114'],
    extra: `<path class="sig-motion" d="M62,124 Q80,138 100,122"/>${arrow(100, 122, 'right')}`,
  },
};

/** Front-facing referee making the signal, sized 120×160; every colour comes from tokens via CSS classes. */
export function signalMarkup(name: SignalName): string {
  const g = GESTURES[name];
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" class="signal signal--${name}" viewBox="0 0 120 160" aria-hidden="true">` +
    '<line class="sig-limb" x1="52" y1="100" x2="48" y2="152"/><line class="sig-limb" x1="68" y1="100" x2="72" y2="152"/>' +
    '<rect class="sig-torso" x="46" y="42" width="28" height="60" rx="8"/>' +
    g.arms.map((a) => `<polyline class="sig-limb" points="${a}"/>`).join('') +
    '<circle class="sig-head" cx="60" cy="26" r="12"/>' +
    '<path class="sig-whistle" d="M60,38 L60,44"/>' +
    (g.extra ?? '') +
    '</svg>'
  );
}
