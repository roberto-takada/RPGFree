// SPDX-License-Identifier: GPL-3.0-or-later
import { readFileSync } from 'node:fs';
import {
  cssUrl,
  renderTokensCss,
  tokensUrl,
} from '../../../src/Client/scripts/generate-tokens.mjs';

const read = (url: URL) => readFileSync(url, 'utf8');

describe('design tokens CSS (ADR-011)', () => {
  it('matches ui/design-tokens.json (run "npm run tokens" if it fails)', () => {
    expect(read(cssUrl)).toBe(renderTokensCss(JSON.parse(read(tokensUrl))));
  });

  it('rejects a theme with a missing token', () => {
    const tokens = JSON.parse(read(tokensUrl));
    delete tokens.themes.dark.gm;
    expect(() => renderTokensCss(tokens)).toThrow(/Missing: \[gm\]/);
  });
});
