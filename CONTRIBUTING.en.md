[Português (Brasil)](CONTRIBUTING.md)

# Contributing to RPGFree

## Before you start

1. Read the [README](README.en.md) and the [documentation](Documentation/README.md) (currently in Portuguese), especially the business rules, requirements and ADRs.
2. Open or find an **issue** before starting large work.
3. Follow the [Code of Conduct](CODE_OF_CONDUCT.en.md).

## License and DCO

- Code is **GPL-3.0-or-later**, and your contribution is licensed the same way.
- Every commit carries `Signed-off-by` ([DCO](https://developercertificate.org)): `git commit -s`.
- New source files carry the header `// SPDX-License-Identifier: GPL-3.0-or-later`.
- Third-party content or dependencies require a compatible license.

## Setup

You need the **.NET SDK** from [global.json](global.json), the **ASP.NET Core 10** runtime, the **Node** version in [.nvmrc](.nvmrc) and Git.

```bash
# server (repository root)
dotnet restore --locked-mode
dotnet build
dotnet test

# client
cd src/Client
npm ci
npm ci --prefix tools/openapi   # API type generator
npm run lint
npm test
npm run coverage   # coverage (at least 70% of lines)
npm run build

# end to end and accessibility
cd ../../tests/E2E
npm ci
npx --no-install playwright install chromium firefox
npm run e2e
```

On Linux, the server executable needs the system **ICU** library (`libicu`).

To avoid sending telemetry, set `DOTNET_CLI_TELEMETRY_OPTOUT=1`, `TESTINGPLATFORM_TELEMETRY_OPTOUT=1` and `NG_CLI_ANALYTICS=false`.

## Languages

| Where | Language |
|---|---|
| Code, comments and commits | English |
| Documentation | Brazilian Portuguese and English |
| User interface | PT-BR and EN localization, no hardcoded text |

## Workflow

1. Create a short branch from `main`: `type/description` (`feat/`, `fix/`, `docs/`, `refactor/`, `test/`, `ci/`, `chore/`, `spike/`).
2. Use [Conventional Commits](https://www.conventionalcommits.org).
3. Run build, tests and lint.
4. Open a pull request. Its title becomes the commit message (squash merge).
5. `main` is protected: CI must pass.

The full checklist is the [Definition of Done](Documentation/01-engenharia-de-software/README.md).

## Golden rules

- **GM notes never reach anyone who is not the Game Master.** Permission changes require tests.
- **No telemetry.**
- **Simple for non-technical users.**

## Security

Do not open public issues for vulnerabilities. Follow the [security policy](SECURITY.en.md).
