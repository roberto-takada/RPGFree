# Modelo: GitHub Actions, Dependabot e CODEOWNERS

> Rascunhos dos arquivos de automação da [organização dos repositórios](../01-engenharia-de-software/repositorios.md) (seção 5). **Escritos sem código para testar.** Os caminhos (`src/Server`, `src/Client`, `RpgFree.sln`) e os comandos são **propostos** e precisam de ajuste no M0.
>
> **Antes de usar:** confira as **versões atuais** das ações e considere fixá-las por *hash*. A **assinatura de releases está adiada** (D10), então o `release.yml` gera só o executável e o `SHA256SUMS`.

## ci.yml

**Destino:** `.github/workflows/ci.yml`. Meta de duração: **até 15 minutos** (teto 25).

```yaml
name: ci

on:
  pull_request:
  push:
    branches: [main]

concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: true

permissions:
  contents: read

jobs:
  titulo-do-pr:
    if: github.event_name == 'pull_request'
    runs-on: ubuntu-latest
    permissions:
      pull-requests: read
    steps:
      # Exige Conventional Commits no título (vira a mensagem do squash).
      - uses: amannn/action-semantic-pull-request@v5
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}

  licencas:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      # Verifica cabeçalhos SPDX e arquivos em LICENSES/ (padrão REUSE).
      - uses: fsfe/reuse-action@v5

  documentacao:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      # Verifica links relativos e externos dos .md.
      - uses: lycheeverse/lychee-action@v2
        with:
          args: --no-progress --offline "Documentation/**/*.md" "README.md" "CLAUDE.md"

  servidor:
    strategy:
      fail-fast: false
      matrix:
        os: [ubuntu-latest, windows-latest]
    runs-on: ${{ matrix.os }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-dotnet@v4
        with:
          global-json-file: global.json
      - name: Restaurar
        run: dotnet restore --locked-mode
      - name: Compilar
        run: dotnet build --no-restore -c Release
      - name: Formatação
        if: matrix.os == 'ubuntu-latest'
        run: dotnet format --verify-no-changes --no-restore
      - name: Testes (unitários, integração, permissões, conformidade)
        run: dotnet test --no-build -c Release --collect:"XPlat Code Coverage" --results-directory ./coverage
      - name: Vulnerabilidades das dependências
        if: matrix.os == 'ubuntu-latest'
        shell: bash
        run: |
          dotnet list package --vulnerable --include-transitive 2>&1 | tee vuln.txt
          if grep -q "has the following vulnerable packages" vuln.txt; then
            echo "Dependências vulneráveis encontradas"; exit 1
          fi
      - uses: actions/upload-artifact@v4
        if: matrix.os == 'ubuntu-latest'
        with:
          name: cobertura-servidor
          path: coverage

  cliente:
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: src/Client
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version-file: .nvmrc
          cache: npm
          cache-dependency-path: src/Client/package-lock.json
      - run: npm ci
      - run: npm run lint
      - run: npm test -- --coverage
      - run: npm run build
      - name: Vulnerabilidades (alta ou crítica)
        run: npm audit --audit-level=high

  e2e:
    needs: [servidor, cliente]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-dotnet@v4
        with:
          global-json-file: global.json
      - uses: actions/setup-node@v4
        with:
          node-version-file: .nvmrc
          cache: npm
          cache-dependency-path: src/Client/package-lock.json
      - run: npm ci
        working-directory: src/Client
      - run: npx playwright install --with-deps chromium firefox
        working-directory: tests/E2E
      # Os 8 fluxos críticos e a verificação automática de acessibilidade (axe).
      - run: npm test
        working-directory: tests/E2E
      - uses: actions/upload-artifact@v4
        if: failure()
        with:
          name: relatorio-e2e
          path: tests/E2E/playwright-report
```

> **DCO:** não está no YAML porque o jeito mais simples é instalar o aplicativo **DCO** do GitHub (`dcoapp/app`) no repositório e marcar o check dele como **obrigatório** na proteção da `main`. Se preferir uma verificação própria, dá para escrever um passo que confere o `Signed-off-by` de cada commit do PR.
>
> **Testes por caminho:** quando o CI crescer, use filtros de caminho (`paths:`) para pular o que não mudou, **sem** deixar de rodar o que a proteção da `main` exige.

## nightly.yml

**Destino:** `.github/workflows/nightly.yml`. Esqueleto: preencha quando existirem os cenários de carga.

```yaml
name: nightly

on:
  schedule:
    - cron: "0 5 * * *"   # 05:00 UTC
  workflow_dispatch:

permissions:
  contents: read

jobs:
  carga:
    runs-on: ubuntu-latest
    timeout-minutes: 60
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-dotnet@v4
        with:
          global-json-file: global.json
      # Cenários C1 a C4 do ADR-008. Executores compartilhados têm desempenho variável:
      # compare TENDÊNCIA com execuções anteriores. O valor absoluto vem da máquina de referência (P-11).
      - run: dotnet run --project tests/Load -c Release -- --cenario todos
      - uses: actions/upload-artifact@v4
        with:
          name: resultados-de-carga
          path: tests/Load/resultados

  migracao-e-backup:
    runs-on: ubuntu-latest
    timeout-minutes: 30
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-dotnet@v4
        with:
          global-json-file: global.json
      # Migra bancos de versões anteriores e restaura backups (RNF-25).
      - run: dotnet test tests/Server --filter "Category=Migracao|Category=Backup" -c Release

  acessibilidade-ampla:
    runs-on: ubuntu-latest
    timeout-minutes: 30
    steps:
      - uses: actions/checkout@v4
      - run: echo "Preencher: varredura de acessibilidade em todas as telas (axe)"

  licencas-completas:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: fsfe/reuse-action@v5
      - run: echo "Preencher: relatório de licenças das dependências (para a tela Licenças e atribuições)"
```

## codeql.yml

**Destino:** `.github/workflows/codeql.yml`

```yaml
name: codeql

on:
  pull_request:
  push:
    branches: [main]
  schedule:
    - cron: "0 6 * * 1"   # segunda-feira, 06:00 UTC

permissions:
  contents: read

jobs:
  analisar:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      security-events: write
    strategy:
      fail-fast: false
      matrix:
        language: [csharp, javascript-typescript]
    steps:
      - uses: actions/checkout@v4
      - uses: github/codeql-action/init@v3
        with:
          languages: ${{ matrix.language }}
          build-mode: none
      - uses: github/codeql-action/analyze@v3
        with:
          category: "/language:${{ matrix.language }}"
```

## release.yml

**Destino:** `.github/workflows/release.yml`. **Sem assinatura** (D10 adiada, P-28). Gera o executável e o `SHA256SUMS`.

```yaml
name: release

on:
  push:
    tags: ["v*"]

permissions:
  contents: write

jobs:
  construir:
    strategy:
      fail-fast: false
      matrix:
        include:
          - rid: win-x64
            os: windows-latest
            ext: zip
          - rid: linux-x64
            os: ubuntu-latest
            ext: tar.gz
    runs-on: ${{ matrix.os }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-dotnet@v4
        with:
          global-json-file: global.json
      - uses: actions/setup-node@v4
        with:
          node-version-file: .nvmrc
          cache: npm
          cache-dependency-path: src/Client/package-lock.json
      - name: Compilar o cliente
        working-directory: src/Client
        shell: bash
        run: |
          npm ci
          npm run build
      - name: Embutir o cliente no servidor
        shell: bash
        run: |
          mkdir -p src/Server/RpgFree.Host/wwwroot
          cp -r src/Client/dist/. src/Server/RpgFree.Host/wwwroot/
      - name: Publicar o executável único
        shell: bash
        run: |
          dotnet publish src/Server/RpgFree.Host -c Release -r ${{ matrix.rid }} \
            --self-contained -p:PublishSingleFile=true -o out/${{ matrix.rid }}
      - name: Empacotar
        shell: bash
        run: |
          NAME="rpgfree-${GITHUB_REF_NAME}-${{ matrix.rid }}"
          mkdir -p dist
          if [ "${{ matrix.ext }}" = "zip" ]; then
            (cd out/${{ matrix.rid }} && 7z a -tzip "../../dist/${NAME}.zip" .)
          else
            tar -czf "dist/${NAME}.tar.gz" -C out/${{ matrix.rid }} .
          fi
      - uses: actions/upload-artifact@v4
        with:
          name: pacote-${{ matrix.rid }}
          path: dist/*

  publicar:
    needs: construir
    runs-on: ubuntu-latest
    steps:
      - uses: actions/download-artifact@v4
        with:
          path: dist
          merge-multiple: true
      - name: SHA256SUMS
        run: |
          cd dist
          sha256sum * > SHA256SUMS
          cat SHA256SUMS
      - uses: softprops/action-gh-release@v2
        with:
          files: dist/*
          generate_release_notes: true
          # Tags com hífen (v0.8.0-beta.1) viram pré-lançamento.
          prerelease: ${{ contains(github.ref_name, '-') }}
```

> **Lembretes:** o **instalador por usuário**, a **tela de licenças** e a **assinatura** entram depois. Enquanto não houver assinatura, **não prometa** verificação de autenticidade na documentação (P-28).

## dependabot.yml

**Destino:** `.github/dependabot.yml`

```yaml
version: 2
updates:
  - package-ecosystem: "nuget"
    directory: "/"
    schedule:
      interval: "weekly"
    groups:
      dotnet:
        patterns: ["*"]
  - package-ecosystem: "npm"
    directory: "/src/Client"
    schedule:
      interval: "weekly"
    groups:
      cliente:
        patterns: ["*"]
  - package-ecosystem: "npm"
    directory: "/tests/E2E"
    schedule:
      interval: "weekly"
  - package-ecosystem: "github-actions"
    directory: "/"
    schedule:
      interval: "weekly"
```

## CODEOWNERS

**Destino:** `.github/CODEOWNERS`. Com o repositório na **conta pessoal**, use **usuários**, não equipes (D4).

```
# Responsáveis por revisão. Substitua pelo seu usuário do GitHub.
*                       @SEU-USUARIO
/Documentation/adr/     @SEU-USUARIO
/src/Server/RpgFree.Realtime/  @SEU-USUARIO
/schemas/               @SEU-USUARIO
/.github/               @SEU-USUARIO
```

## Proteção da `main` e tags

Configure em **Settings → Rules → Rulesets** (ou *Branches*), conforme a [seção 5.2 da organização dos repositórios](../01-engenharia-de-software/repositorios.md): sem push direto, PR obrigatório, **verificações obrigatórias** (`ci` e o check do DCO), histórico linear com *squash merge*, **zero aprovações** enquanto solo, **tags `v*` protegidas**.
