// SPDX-License-Identifier: GPL-3.0-or-later
// Linted from the repository root, because ESLint ignores files outside its base directory.
import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig({
  files: ['tests/Client/**/*.ts'],
  extends: [js.configs.recommended, tseslint.configs.strict, tseslint.configs.stylistic],
});
