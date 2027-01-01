# RPGFree — Dependências e licenças

> Dependências diretas do M0, com a versão instalada e a licença lida no pacote em 31/12/2026. As URLs de documentação não foram testadas. A conferência de compatibilidade com a GPL-3.0-or-later não é parecer jurídico (P-13).

## Servidor (NuGet)

| Pacote | Versão | Uso | Licença | Documentação |
|---|---|---|---|---|
| Microsoft.AspNetCore.OpenApi | 10.0.16 | documento OpenAPI | MIT | [doc](https://learn.microsoft.com/aspnet/core/fundamentals/openapi/overview) |
| Microsoft.AspNetCore.Mvc.Testing | 10.0.16 | testes de integração | MIT | [doc](https://learn.microsoft.com/aspnet/core/test/integration-tests) |
| xunit.v3 | 4.0.4 | testes | Apache-2.0 | [doc](https://xunit.net/docs/getting-started/v3/getting-started) |
| Microsoft.NET.ILLink.Tasks | 10.0.16 | análise de arquivo único (SDK) | MIT | [doc](https://learn.microsoft.com/dotnet/core/deploying/single-file/overview) |
| coverlet.MTP | 10.1.1 | cobertura de testes | MIT | [doc](https://github.com/coverlet-coverage/coverlet/blob/master/Documentation/Coverlet.MTP.Integration.md) |

## Cliente (npm)

| Pacote | Versão | Tipo | Licença | Documentação |
|---|---|---|---|---|
| @angular/cdk | 22.3.6 | produção | MIT | [doc](https://material.angular.dev/cdk/categories) |
| @angular/common | 22.3.4 | produção | MIT | [doc](https://angular.dev/api/common) |
| @angular/compiler | 22.3.4 | produção | MIT | [doc](https://angular.dev/api) |
| @angular/core | 22.3.4 | produção | MIT | [doc](https://angular.dev) |
| @angular/forms | 22.3.4 | produção | MIT | [doc](https://angular.dev/guide/forms) |
| @angular/localize | 22.3.4 | produção | MIT | [doc](https://angular.dev/guide/i18n) |
| @angular/platform-browser | 22.3.4 | produção | MIT | [doc](https://angular.dev/api/platform-browser) |
| @angular/router | 22.3.4 | produção | MIT | [doc](https://angular.dev/guide/routing) |
| @fontsource/fraunces | 6.0.3 | produção | OFL-1.1 | [doc](https://fontsource.org/fonts/fraunces) |
| @fontsource/inter | 6.0.2 | produção | OFL-1.1 | [doc](https://fontsource.org/fonts/inter) |
| rxjs | 7.8.2 | produção | Apache-2.0 | [doc](https://rxjs.dev) |
| tslib | 2.9.1 | produção | 0BSD | [doc](https://github.com/microsoft/tslib) |
| @angular/build | 22.3.2 | desenvolvimento | MIT | [doc](https://angular.dev/tools/cli/build-system-migration) |
| @angular/cli | 22.3.2 | desenvolvimento | MIT | [doc](https://angular.dev/tools/cli) |
| @angular/compiler-cli | 22.3.4 | desenvolvimento | MIT | [doc](https://angular.dev/reference/configs/angular-compiler-options) |
| @eslint/js | 10.0.1 | desenvolvimento | MIT | [doc](https://eslint.org/docs/latest/) |
| eslint | 10.17.0 | desenvolvimento | MIT | [doc](https://eslint.org/docs/latest/) |
| angular-eslint | 22.9.0 | desenvolvimento | MIT | [doc](https://github.com/angular-eslint/angular-eslint) |
| typescript-eslint | 8.79.0 | desenvolvimento | MIT | [doc](https://typescript-eslint.io) |
| prettier | 3.10.3 | desenvolvimento | MIT | [doc](https://prettier.io/docs/) |
| tailwindcss | 4.3.5 | desenvolvimento | MIT | [doc](https://tailwindcss.com/docs) |
| @tailwindcss/postcss | 4.3.5 | desenvolvimento | MIT | [doc](https://tailwindcss.com/docs/installation/using-postcss) |
| postcss | 8.5.35 | desenvolvimento | MIT | [doc](https://postcss.org) |
| typescript | 6.0.3 | desenvolvimento | Apache-2.0 | [doc](https://www.typescriptlang.org/docs/) |
| @types/node | 26.6.12 | desenvolvimento | MIT | [doc](https://github.com/DefinitelyTyped/DefinitelyTyped/tree/master/types/node) |
| vitest | 5.1.2 | desenvolvimento | MIT | [doc](https://vitest.dev) |
| jsdom | 31.3.0 | desenvolvimento | MIT | [doc](https://github.com/jsdom/jsdom) |
| openapi-typescript (tools/openapi) | 7.13.0 | desenvolvimento | MIT | [doc](https://openapi-ts.dev) |
| typescript (tools/openapi) | 5.9.3 | desenvolvimento | Apache-2.0 | [doc](https://www.typescriptlang.org/docs/) |
| @vitest/coverage-v8 | 5.1.2 | desenvolvimento | MIT | [doc](https://vitest.dev/guide/coverage) |
| @playwright/test (tests/E2E) | 1.66.1 | desenvolvimento | Apache-2.0 | [doc](https://playwright.dev) |
| @axe-core/playwright (tests/E2E) | 4.14.1 | desenvolvimento | MPL-2.0 | [doc](https://github.com/dequelabs/axe-core-npm) |

## Transitivas e observações

- **Servidor:** MIT ou Apache-2.0. Os pacotes de teste trazem telemetria da Microsoft, desligada por `TESTINGPLATFORM_TELEMETRY_OPTOUT=1`.
- **Cliente:** maioria MIT, Apache-2.0, ISC e BSD. Pedem atenção **MPL-2.0** (`lightningcss`, só no build), **CC-BY-4.0** (dados do `caniuse-lite`), **BlueOak-1.0.0** e **OFL-1.1** (fontes, distribuídas como arquivos separados). Nenhuma incompatibilidade encontrada. O CI verifica as licenças de todas as dependências (`.github/scripts/check_licenses.py`).
- `openapi-typescript` fica isolado em `src/Client/tools/openapi/`, porque exige TypeScript 5 e o Angular 22 exige o 6.
