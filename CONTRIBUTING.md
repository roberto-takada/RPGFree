[English](CONTRIBUTING.en.md)

# Como contribuir com o RPGFree

## Antes de começar

1. Leia o [README](README.md) e a [documentação](Documentation/README.md), principalmente as regras de negócio, os requisitos e os ADRs.
2. Abra ou procure uma **issue** antes de um trabalho grande.
3. Siga o [Código de Conduta](CODE_OF_CONDUCT.md).

## Licença e DCO

- O código é **GPL-3.0-or-later**, e sua contribuição é licenciada assim.
- Todo commit leva `Signed-off-by` ([DCO](https://developercertificate.org)): `git commit -s`.
- Arquivo de código novo leva o cabeçalho `// SPDX-License-Identifier: GPL-3.0-or-later`.
- Conteúdo ou dependência de terceiros só entra com licença compatível.

## Ambiente

Você precisa do **.NET SDK** do [global.json](global.json), do runtime **ASP.NET Core 10**, do **Node** do [.nvmrc](.nvmrc) e do Git.

```bash
# servidor (na raiz)
dotnet restore --locked-mode
dotnet build
dotnet test

# cliente
cd src/Client
npm ci
npm ci --prefix tools/openapi   # gerador de tipos da API
npm run lint
npm test
npm run coverage   # cobertura (mínimo de 70% das linhas)
npm run build

# ponta a ponta e acessibilidade
cd ../../tests/E2E
npm ci
npx --no-install playwright install chromium firefox
npm run e2e
```

No Linux, o executável do servidor precisa da biblioteca **ICU** do sistema (`libicu`).

Para não enviar telemetria, defina `DOTNET_CLI_TELEMETRY_OPTOUT=1`, `TESTINGPLATFORM_TELEMETRY_OPTOUT=1` e `NG_CLI_ANALYTICS=false`.

## Idiomas

| Onde | Idioma |
|---|---|
| Código, comentários e commits | Inglês |
| Documentação | PT-BR e inglês |
| Interface | Localização PT-BR e EN, sem texto fixo |

## Fluxo de trabalho

1. Crie uma ramificação curta a partir da `main`: `tipo/descricao` (`feat/`, `fix/`, `docs/`, `refactor/`, `test/`, `ci/`, `chore/`, `spike/`).
2. Commits no padrão [Conventional Commits](https://www.conventionalcommits.org).
3. Rode build, testes e lint.
4. Abra um pull request. O título vira a mensagem do commit (*squash merge*).
5. A `main` é protegida: o CI precisa passar.

A lista completa do que um PR precisa está na [Definição de Pronto](Documentation/01-engenharia-de-software/README.md).

## Regras de ouro

- **O Texto do mestre nunca chega a quem não é Mestre.** Mudança de permissão exige teste.
- **Sem telemetria.**
- **Simples para o leigo.**

## Segurança

Não abra issue pública para vulnerabilidade. Siga a [política de segurança](SECURITY.md).
