// SPDX-License-Identifier: GPL-3.0-or-later
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const client = fileURLToPath(new URL('../../../src/Client', import.meta.url));
// The token file and the CSS generated from it are the only places that hold values.
const ALLOWED = new Set([join('ui', 'design-tokens.json'), join('ui', 'tokens.css')]);

const PALETTE =
  'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose';

const RULES: [string, RegExp][] = [
  ['hex colour', /(?<![&\w])#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b(?![-\w])/i],
  ['colour function', /\b(?:rgba?|hsla?|hwb|oklab|oklch|lab|lch)\((?!\s*var\()/i],
  [
    'named colour',
    /(?:color|background|border|outline|fill|stroke)\s*:\s*(?:white|black|red|green|blue|yellow|gr[ae]y|orange|purple)\b/i,
  ],
  ['palette class', new RegExp(`-(?:(?:${PALETTE})-\\d{2,3}|white|black)\\b`)],
  ['fixed font', /font-family\s*:(?!\s*var\()|\bfont-\[/i],
];

const violations = (text: string) =>
  RULES.filter(([, rule]) => rule.test(text)).map(([name]) => name);

const files = ['app', 'ui'].flatMap((dir) =>
  readdirSync(join(client, dir), { recursive: true, encoding: 'utf8' })
    .filter((file) => /\.(ts|html|css)$/.test(file))
    .map((file) => join(dir, file))
    .filter((file) => !ALLOWED.has(file)),
);

describe('no fixed colours or fonts (RNF-32)', () => {
  it('finds files to check', () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it.each(files)('%s', (file) => {
    expect(violations(readFileSync(join(client, file), 'utf8'))).toEqual([]);
  });

  it.each([
    'color: #fff;',
    'class="bg-[#123456]"',
    'background: rgb(0 0 0)',
    'class="text-red-500"',
    'class="bg-white"',
    'font-family: Arial;',
  ])('detects %s', (sample) => {
    expect(violations(sample)).not.toEqual([]);
  });
});
