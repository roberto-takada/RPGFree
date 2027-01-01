// SPDX-FileCopyrightText: 2026 Contribuidores do RPGFree
// SPDX-License-Identifier: GPL-3.0-or-later

import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { defineConfig, devices } from '@playwright/test';

// The tests run against the real product: the published single executable with the embedded
// client. Build it first with "npm run build:product" (or run "npm run e2e" to do both).
const executable = resolve(
  process.env['RPGFREE_BIN'] ?? join(import.meta.dirname, '../../build/obj/linux-x64/rpgfree'),
);
const port = Number(process.env['E2E_PORT'] ?? 5179);
const baseURL = `http://127.0.0.1:${port}`;
const ci = !!process.env['CI'];

export default defineConfig({
  testDir: './specs',
  fullyParallel: true,
  forbidOnly: ci,
  // No retries: a flaky test is a defect to fix, not to hide.
  retries: 0,
  reporter: ci ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL,
    // Each test states the language and theme it needs; these are only the defaults.
    locale: 'en-US',
    colorScheme: 'light',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  ],
  webServer: {
    command: `"${executable}"`,
    url: `${baseURL}/`,
    // Never test against a server somebody else left running: it may be a stale build.
    reuseExistingServer: false,
    env: {
      ASPNETCORE_URLS: baseURL,
      ASPNETCORE_ENVIRONMENT: 'Production',
      // The single-file executable unpacks native libraries; keep them out of the home folder.
      DOTNET_BUNDLE_EXTRACT_BASE_DIR: join(tmpdir(), 'rpgfree-e2e-bundle'),
      DOTNET_CLI_TELEMETRY_OPTOUT: '1',
    },
  },
});
