# RPGFree - web client

Angular workspace of the product (ADR-009, ADR-011, ADR-012). Requires Node 26.

| Folder           | Content                                              |
| ---------------- | ---------------------------------------------------- |
| `app/`           | UI, routes, i18n (PT-BR and EN)                      |
| `core/`          | Framework-free TypeScript                            |
| `ui/`            | Design tokens and accessible components              |
| `scripts/`       | Token, translation and API type scripts              |
| `tools/openapi/` | Isolated OpenAPI type generator (needs TypeScript 5) |

Tests live in `tests/Client/` at the repository root.

```bash
npm ci
npm ci --prefix tools/openapi   # only to generate API types
npm start
npm run lint && npm test && npm run build
npm run coverage                 # at least 70% of lines in each suite
npm run generate:api -- <openapi file or URL>
```

## Design tokens

`ui/design-tokens.json` is the only source of values. `npm run tokens` regenerates `ui/tokens.css`
(also run by `start` and `build`); a test fails when they diverge.

## Internationalization

Angular's `@angular/localize`, with translations loaded at runtime (`loadTranslations`): source text
in English, PT-BR in `app/i18n/messages.pt-BR.json`. Chosen over one build per locale because the
server ships a single executable with a single client bundle, and the language is a user choice that
does not depend on the URL. Switching language reloads the application. Every message needs a custom
id (`i18n="@@id"` or `$localize`), and `npm run i18n:check` fails on missing or unused translations.
