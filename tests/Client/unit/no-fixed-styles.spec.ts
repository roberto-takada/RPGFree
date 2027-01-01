// SPDX-License-Identifier: GPL-3.0-or-later
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const client = fileURLToPath(new URL('../../../src/Client', import.meta.url));
// The token file and the CSS generated from it are the only places that hold values.
const ALLOWED = new Set([join('ui', 'design-tokens.json'), join('ui', 'tokens.css')]);

const PALETTE =
  'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose';

/** CSS named colours. `transparent` and `currentColor` stay allowed: they are theme-neutral. */
const NAMED_COLOURS =
  'aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue ' +
  'blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk ' +
  'crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki ' +
  'darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen ' +
  'darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue ' +
  'dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite ' +
  'gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki ' +
  'lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan ' +
  'lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen ' +
  'lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen ' +
  'magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen ' +
  'mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream ' +
  'mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid ' +
  'palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum ' +
  'powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown ' +
  'seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen ' +
  'steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen';

// A whole word, so `var(--red)`, `white-space` and `text-red-500` do not count.
const NAMED = `(?<![\\w-])(?:${NAMED_COLOURS.split(' ').join('|')})(?![a-z0-9-])`;
// Inside Tailwind brackets `_` stands for a space, so it also separates words.
const ARBITRARY_NAMED = `(?<![a-z0-9-])(?:${NAMED_COLOURS.split(' ').join('|')})(?![a-z0-9-])`;
const COLOUR_PROPERTY =
  '(?:color|background(?:-image)?|border(?:-[a-z]+)*|outline|fill|stroke|(?:box|text)-shadow)';

const rule = (source: string) => new RegExp(source, 'i');

const RULES: [string, RegExp][] = [
  [
    'hex colour',
    // Not a fragment reference such as href="#add" or url(#add).
    /(?<![&\w]|(?:href\]?\s*=\s*|url\()["']{0,2})#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b(?![-\w])/i,
  ],
  ['colour function', /\b(?:rgba?|hsla?|hwb|oklab|oklch|lab|lch)\((?!\s*var\()/i],
  // CSS declarations, style="" attributes and style objects.
  ['named colour', rule(`${COLOUR_PROPERTY}\\s*:\\s*["'\`]?[^;{}"'\`\\n]*${NAMED}`)],
  // Tailwind arbitrary values (bg-[red]) and arbitrary properties ([color:red]).
  ['named colour in brackets', rule(`(?:-\\[|\\[[a-z-]+:)[^\\]\\s]*${ARBITRARY_NAMED}`)],
  // [style.color]="'red'", [style]="...", [ngStyle] and their host binding form.
  [
    'named colour in style binding',
    rule(`\\[(?:ng)?style(?:\\.[\\w.%-]+)?\\]["']?\\s*[=:]\\s*(["'\`])(?:(?!\\1).)*?${NAMED}`),
  ],
  // SVG presentation attributes and direct DOM style writes.
  ['named colour attribute', rule(`\\s(?:fill|stroke|stop-color|color)=["']${NAMED}`)],
  ['named colour assignment', rule(`\\.style\\.\\w+\\s*=\\s*["'\`][^"'\`\\n]*${NAMED}`)],
  ['palette class', new RegExp(`-(?:(?:${PALETTE})-\\d{2,3}|white|black)\\b`)],
  ['fixed font', /font-family\s*:(?!\s*var\()|\bfont-\[|\[style\.font(?:-family|Family)?\]/i],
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
    'class="bg-[red]"',
    'class="text-[crimson]"',
    'color: crimson;',
    'border: 1px solid red;',
    `[style.color]="'red'"`,
    'class="shadow-[0_0_4px_red]"',
    'class="[color:tomato]"',
    `[ngStyle]="{ 'color': 'navy' }"`,
    `host: { '[style.background]': '"gold"' }`,
    `[style.font-family]="'Arial'"`,
    '<path fill="red" />',
    "element.style.color = 'red';",
    "color: '#add'",
  ])('detects %s', (sample) => {
    expect(violations(sample)).not.toEqual([]);
  });

  it.each([
    'href="#add"',
    `[attr.href]="'#bad'"`,
    'fill="url(#fade)"',
    'color: var(--red);',
    'white-space: nowrap;',
    'class="bg-surface text-muted border-line"',
    'class="bg-[var(--sf)]"',
    'background: transparent;',
    '[style.color]="colour()"',
    '[style.width.px]="width()"',
  ])('accepts %s', (sample) => {
    expect(violations(sample)).toEqual([]);
  });
});
