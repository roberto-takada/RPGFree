// SPDX-License-Identifier: GPL-3.0-or-later
// Generates ui/tokens.css from ui/design-tokens.json, the only source of values (ADR-011).
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export const tokensUrl = new URL('../ui/design-tokens.json', import.meta.url);
export const cssUrl = new URL('../ui/tokens.css', import.meta.url);

/** Token key in the JSON file to semantic Tailwind colour name. */
const COLOR_NAMES = {
  bg: 'page',
  sf: 'surface',
  sf2: 'surface-alt',
  fld: 'field',
  bd: 'line',
  'bd-ctl': 'control',
  tx: 'fg',
  mu: 'muted',
  ac: 'accent',
  'on-ac': 'on-accent',
  'ac-soft': 'accent-soft',
  focus: 'focus',
  ln: 'link',
  gm: 'master',
  gmbg: 'master-soft',
  ok: 'success',
  wn: 'warning',
  wnbg: 'warning-soft',
  dg: 'danger',
  in: 'info',
  inbg: 'info-soft',
  ...Object.fromEntries(
    [1, 2, 3, 4, 5, 6].flatMap((n) => [
      [`p${n}`, `presence-${n}`],
      [`on-p${n}`, `on-presence-${n}`],
    ]),
  ),
};

const RADII = { 'r-card': 'card', 'r-ctl': 'control', 'r-chip': 'chip' };
const GENERIC_FAMILIES = new Set(['serif', 'sans-serif', 'monospace', 'system-ui', 'ui-monospace']);

function channels(hex) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) throw new Error(`Invalid colour: ${hex}`);
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(' ');
}

function palette(theme, indent) {
  const keys = Object.keys(theme);
  const unknown = keys.filter((key) => !(key in COLOR_NAMES));
  const missing = Object.keys(COLOR_NAMES).filter((key) => !(key in theme));
  if (unknown.length || missing.length) {
    throw new Error(`Token mismatch. Unknown: [${unknown}] Missing: [${missing}]`);
  }
  return keys.map((key) => `${indent}--${key}: ${channels(theme[key])};`).join('\n');
}

export function renderTokensCss(tokens) {
  const { light, dark } = tokens.themes;
  const fonts = Object.entries(tokens.shape)
    .filter(([key]) => key.startsWith('font-'))
    .map(([key, families]) => {
      const list = families.map((f) => (GENERIC_FAMILIES.has(f) ? f : `'${f}'`)).join(', ');
      return `  --${key}: ${list};`;
    });
  const radii = Object.entries(RADII).map(
    ([key, name]) => `  --radius-${name}: ${tokens.shape[key]};`,
  );
  const colors = Object.entries(COLOR_NAMES).map(
    ([key, name]) => `  --color-${name}: rgb(var(--${key}));`,
  );

  return `/* SPDX-License-Identifier: GPL-3.0-or-later */
/* GENERATED from design-tokens.json by scripts/generate-tokens.mjs. Do not edit. */

:root {
  color-scheme: light;
${palette(light, '  ')}
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme='light']) {
    color-scheme: dark;
${palette(dark, '    ')}
  }
}

:root[data-theme='dark'] {
  color-scheme: dark;
${palette(dark, '  ')}
}

/* Default palettes, fonts and radii are removed so only semantic classes exist. */
@theme inline {
  --color-*: initial;
  --font-*: initial;
  --radius-*: initial;
  --color-transparent: transparent;
  --color-current: currentColor;
${colors.join('\n')}
${fonts.join('\n')}
${radii.join('\n')}
}
`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  writeFileSync(cssUrl, renderTokensCss(JSON.parse(readFileSync(tokensUrl, 'utf8'))));
}
