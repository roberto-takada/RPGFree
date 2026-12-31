// SPDX-License-Identifier: GPL-3.0-or-later
import { readFileSync } from 'node:fs';
import { contrastRatio } from '../../../src/Client/core/color/contrast';

const tokens = JSON.parse(
  readFileSync(new URL('../../../src/Client/ui/design-tokens.json', import.meta.url), 'utf8'),
) as { themes: Record<'light' | 'dark', Record<string, string>> };

// Pairs from Documentation/04-design/identidade-visual-modular.md, section 3.
const BACKGROUNDS = ['bg', 'sf', 'sf2', 'fld', 'ac-soft', 'gmbg', 'wnbg', 'inbg'];
const TEXT = ['tx', 'mu', 'ac', 'ln', 'gm', 'ok', 'wn', 'dg', 'in'];
const PRESENCE = [1, 2, 3, 4, 5, 6];

const cross = (fg: string[], bg: string[], min: number) =>
  fg.flatMap((f) => bg.map((b) => [f, b, min] as const));

const PAIRS = [
  ...cross(TEXT, BACKGROUNDS, 4.5),
  ['on-ac', 'ac', 4.5] as const,
  ...PRESENCE.map((n) => [`on-p${n}`, `p${n}`, 4.5] as const),
  ...cross(['bd-ctl', 'focus'], BACKGROUNDS, 3),
  ...cross(
    PRESENCE.map((n) => `p${n}`),
    ['bg', 'sf', 'sf2', 'fld'],
    3,
  ),
];

describe('contrastRatio', () => {
  it('matches the WCAG extremes', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21);
    expect(contrastRatio('#777777', '#777777')).toBe(1);
  });
});

describe.each(['light', 'dark'] as const)('%s theme contrast (RNF-33)', (name) => {
  const theme = tokens.themes[name];

  it.each(PAIRS)('%s on %s is at least %f:1', (fg, bg, min) => {
    expect(contrastRatio(theme[fg] ?? '', theme[bg] ?? '')).toBeGreaterThanOrEqual(min);
  });
});
