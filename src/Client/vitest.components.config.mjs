// SPDX-License-Identifier: GPL-3.0-or-later
/** Merged into the `ng test` runner. Specs live outside the workspace, so bare imports in the
 * compiled bundles are resolved from the workspace root instead of from the spec folder. */
export default {
  resolve: {
    dedupe: ['@angular/common', '@angular/core', '@angular/platform-browser', '@angular/router'],
  },
};
