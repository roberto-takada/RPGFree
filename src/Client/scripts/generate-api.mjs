// SPDX-License-Identifier: GPL-3.0-or-later
// Generates core/api/schema.d.ts from the server OpenAPI document (ADR-012).
// openapi-typescript lives in tools/openapi because it requires TypeScript 5,
// while Angular requires TypeScript 6.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url));
const cli = path('../tools/openapi/node_modules/openapi-typescript/bin/cli.js');
const [input = process.env.OPENAPI_INPUT, output = path('../core/api/schema.d.ts')] =
  process.argv.slice(2);

if (!input) {
  console.error('Usage: npm run generate:api -- <openapi file or URL> [output]');
  process.exit(1);
}
if (!existsSync(cli)) {
  console.error('Generator not installed. Run: npm ci --prefix tools/openapi');
  process.exit(1);
}
const result = spawnSync(process.execPath, [cli, input, '--output', output], { stdio: 'inherit' });
process.exit(result.status ?? 1);
