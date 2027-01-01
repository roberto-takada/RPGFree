// SPDX-License-Identifier: GPL-3.0-or-later
import { readFileSync } from 'node:fs';

const client = new URL('../../../src/Client/', import.meta.url);
const read = (path: string) => readFileSync(new URL(path, client), 'utf8');

interface Asset {
  glob: string;
  input: string;
  output?: string;
}

const assets: Asset[] = JSON.parse(read('angular.json')).projects['rpgfree-client'].architect.build
  .options.assets;

const fonts = [
  ...new Set(
    Array.from(read('ui/fonts.css').matchAll(/@import '(@fontsource[^']*?\/[^/']+)\//g), (match) =>
      String(match[1]),
    ),
  ),
];

describe('font licences are distributed with the build (OFL-1.1, RNF-35)', () => {
  it('finds the bundled fonts', () => {
    expect(fonts.length).toBeGreaterThan(0);
  });

  it.each(fonts)('%s', (font) => {
    expect(assets).toContainEqual({
      glob: 'LICENSE',
      input: `node_modules/${font}`,
      output: `licenses/fonts/${font.split('/')[1]}`,
    });
    expect(read(`node_modules/${font}/LICENSE`)).toMatch(/SIL OPEN FONT LICENSE/i);
  });
});
