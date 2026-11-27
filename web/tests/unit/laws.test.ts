import { cardLabel, CARDS, LAWS, lawLabel, outcomeLabel, OUTCOMES, type LawKey } from '../../src/lib/laws';

test.each(['es', 'en'] as const)('%s has a label for every law, outcome and card', (lang) => {
  for (const key of Object.keys(LAWS) as LawKey[]) expect(lawLabel(lang, key), key).toMatch(/\S/);
  for (const o of OUTCOMES) expect(outcomeLabel(lang, o), o).toMatch(/\S/);
  for (const c of CARDS) expect(cardLabel(lang, c), c).toMatch(/\S/);
});

test('Spanish law names use broadcast terminology', () => {
  expect(lawLabel('es', 'ruck')).toBe('Ruck');
  expect(lawLabel('es', 'knock-on')).toBe('Avant y pase adelantado');
  expect(lawLabel('es', 'penalty-free-kick')).toBe('Golpe de castigo y free kick');
  expect(outcomeLabel('es', 'penalty')).toBe('Golpe de castigo');
});

test('Law 11 uses World Rugby\'s current name and page', async () => {
  const { lawUrl } = await import('../../src/lib/laws');
  expect(lawLabel('en', 'knock-on')).toBe('Knock forward or throw forward');
  expect(lawUrl('knock-on')).toBe('https://passport.world.rugby/laws-of-the-game/laws-by-number/11-knock-forward-or-throw-forward/');
});
