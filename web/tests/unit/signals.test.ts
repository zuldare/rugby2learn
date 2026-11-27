import { isSignalName, signalDesc, signalMarkup, SIGNALS, signalTitle } from '../../src/engine/signals';

test('catalogue holds the signals the lessons use, named after World Rugby signals', () => {
  for (const s of ['penalty', 'free-kick', 'advantage', 'tackler-not-releasing', 'not-releasing', 'handling-in-ruck', 'joining-from-side', 'offside-ruck', 'try', 'forward-pass', 'knock-forward', 'scrum', 'offside-10m', 'prop-pulling-down', 'scrum-not-straight', 'high-tackle', 'collapsing', 'unplayable-maul', 'lineout-not-straight', 'offside-lineout', 'early-lifting', 'drop-out', 'tmo']) {
    expect(SIGNALS, s).toContain(s);
  }
  expect(isSignalName('penalty')).toBe(true);
  expect(isSignalName('side-entry')).toBe(false);
});

test.each([...SIGNALS])('%s draws a non-empty svg made only of tokens', (name) => {
  const svg = signalMarkup(name);
  expect(svg).toMatch(/^<svg[^>]*viewBox="0 0 120 160"/);
  expect(svg).toContain('aria-hidden="true"');
  expect(svg).not.toMatch(/#[0-9a-f]{3,6}\b/i);
});

test('gestures differ from each other', () => {
  expect(new Set(SIGNALS.map((s) => signalMarkup(s))).size).toBe(SIGNALS.length);
});

test.each(['es', 'en'] as const)('%s has a title and a gesture description for every signal', (lang) => {
  for (const s of SIGNALS) {
    expect(signalTitle(lang, s), s).toMatch(/\S/);
    expect(signalDesc(lang, s), s).toMatch(/\S{3}/);
  }
});
