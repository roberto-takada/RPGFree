// SPDX-License-Identifier: GPL-3.0-or-later
// Fails when the messages extracted from the source and the PT-BR file diverge (RNF-15).
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const ng = fileURLToPath(new URL('../node_modules/@angular/cli/bin/ng.js', import.meta.url));
const outputDir = '.angular/i18n';

const result = spawnSync(
  process.execPath,
  [ng, 'extract-i18n', '--format=json', '--output-path', outputDir],
  { cwd: root, stdio: 'inherit', env: { ...process.env, NG_CLI_ANALYTICS: 'false' } },
);
if (result.status !== 0) process.exit(result.status ?? 1);

const read = (path) =>
  JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')).translations;
const source = read(`${outputDir}/messages.json`);
const target = read('app/i18n/messages.pt-BR.json');

const placeholders = (text) => (text.match(/\{\$[^}]+\}/g) ?? []).sort().join();
const problems = [
  ...Object.keys(source)
    .filter((id) => !target[id])
    .map((id) => `missing translation: ${id}`),
  ...Object.keys(target)
    .filter((id) => !(id in source))
    .map((id) => `unused translation: ${id}`),
  ...Object.keys(source)
    .filter((id) => target[id] && placeholders(source[id]) !== placeholders(target[id]))
    .map((id) => `placeholder mismatch: ${id}`),
];

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`Translations OK: ${Object.keys(source).length} messages.`);
