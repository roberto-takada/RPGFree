// SPDX-License-Identifier: GPL-3.0-or-later
import { fileURLToPath } from 'node:url';

const testsDir = fileURLToPath(new URL('../../tests/Client/unit', import.meta.url));

/** Framework-free tests (core/, design tokens, static rules). Components run with `ng test`. */
export default {
  server: { fs: { allow: [fileURLToPath(new URL('../..', import.meta.url))] } },
  test: {
    dir: testsDir,
    include: ['**/*.spec.ts'],
    environment: 'node',
    globals: true,
    // Lines of the framework-free code and scripts; app/ is measured by `ng test` (angular.json).
    coverage: {
      provider: 'v8',
      include: ['core/**/*.ts', 'scripts/**/*.mjs'],
      reporter: ['text', 'text-summary'],
      reportsDirectory: 'coverage/unit',
      thresholds: { lines: 70 },
    },
  },
};
