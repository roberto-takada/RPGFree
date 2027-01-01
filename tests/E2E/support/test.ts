// SPDX-FileCopyrightText: 2026 Contribuidores do RPGFree
// SPDX-License-Identifier: GPL-3.0-or-later

import { test as base, expect } from '@playwright/test';

/**
 * Every test fails on console errors, uncaught exceptions, failed responses and requests to
 * other hosts. Requests to other hosts are also aborted, so nothing leaves the machine.
 */
export const test = base.extend<{ pageProblems: string[] }>({
  pageProblems: [
    async ({ context, baseURL }, use) => {
      const problems: string[] = [];
      const origin = new URL(baseURL!).host;
      const foreign = (url: string) => !url.startsWith('data:') && new URL(url).host !== origin;

      await context.route(
        (url) => foreign(url.href),
        (route) => route.abort(),
      );
      context.on('request', (request) => {
        if (foreign(request.url())) problems.push(`request to another host: ${request.url()}`);
      });
      context.on('response', (response) => {
        if (response.status() >= 400) {
          problems.push(`HTTP ${response.status()}: ${response.url()}`);
        }
      });
      context.on('console', (message) => {
        if (message.type() === 'error') problems.push(`console: ${message.text()}`);
      });
      context.on('weberror', (error) => problems.push(`uncaught: ${error.error().message}`));
      context.on('page', (page) =>
        page.on('websocket', (socket) => {
          if (foreign(socket.url())) problems.push(`socket to another host: ${socket.url()}`);
        }),
      );

      await use(problems);

      expect(problems, 'console errors, failed or foreign requests').toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };
