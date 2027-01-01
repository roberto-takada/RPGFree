# RPGFree — Revisão do esqueleto do M0


> Relatório do agente `revisor-de-codigo` (somente leitura), pedido pelo dev. Retrata o commit `903bbf2`; a situação dos achados pode ter mudado depois.

Branch `main`, commit `903bbf2`, 31/12/2026. Revisão somente de leitura. `git status` estava limpo no fim.

## Situação dos achados

| Achado | Situação |
|---|---|
| B1 | Corrigido no código: pacotes gerados no CI e fluxo `release.yml`. **Falta testar em máquinas limpas** |
| B2 | Corrigido: verificação de licenças no CI |
| B3, B4 | Corrigido: `tests/E2E` com Playwright e axe |
| D1 a D9 | Corrigidos |
| S3 | Corrigido |
| Demais sugestões | Em aberto |

Os fluxos do GitHub ainda precisam rodar pela primeira vez.

## 1. Resumo e veredito

- **Código existente:** está bom. Não achei bug funcional nem falha de segurança explorável no servidor ou no cliente. Build, testes, format, lint e audit passaram.
- **M0:** **ainda não pode ser declarado concluído**. Faltam itens da saída do marco: artefato gerado pelo CI, verificação de licenças de dependências no CI, testes de ponta a ponta e verificação automática de acessibilidade.
- **Contagem:** 4 bloqueios (todos são itens ausentes do M0), 9 correções e um conjunto de sugestões.

Neste relatório, **bloqueia** quer dizer "impede fechar o M0", não "o código atual está quebrado".

## 2. Verificações executadas

Ambiente: .NET SDK 10.0.116, Node 26.15.1, npm 12.2.3, Linux.

| Verificação | Resultado |
|---|---|
| `dotnet restore --locked-mode` (com `CI=true`) | OK, lockfiles coerentes com os manifestos |
| `dotnet build -c Release` | 0 avisos, 0 erros |
| `dotnet format --verify-no-changes` | OK |
| `dotnet test -c Release` | 11 aprovados, 0 falhas |
| `dotnet list package --vulnerable --include-transitive` | Nenhum pacote vulnerável nos 9 projetos |
| `dotnet publish` linux-x64 e win-x64 (pasta temporária) | OK, um único arquivo: `rpgfree` com 101.715.055 bytes (44.559.308 com `gzip -9`) e `rpgfree.exe` com 104.735.160 bytes |
| Execução do binário Linux | `/api/health` 200. OpenAPI 404 em produção e 200 em Development. 404 e 405 em `problem+json`. Sem `--urls`, escuta em `http://localhost:5000` |
| `npm run lint` (ESLint, typecheck, Prettier) | OK |
| `npm test` | 263 unitários e 4 de componente aprovados. i18n: 6 mensagens OK |
| `ng build` de produção (saída na pasta temporária) | OK, 160,40 kB iniciais (orçamento: aviso em 500 kB) |
| `npm audit` (cliente e `tools/openapi`) | 0 vulnerabilidades |
| `npm run generate:api` contra o servidor local | OK, gerou os tipos de `HealthResponse` e `GetHealth` |
| `package.json` x `package-lock.json` (os dois) | Dependências diretas iguais |
| Licenças | Dependências diretas coerentes com `Documentation/dependencias.md`. NuGet diretos: MIT e Apache-2.0 |
| Regex de `no-fixed-styles` com amostras novas | Deixou passar 5 casos (achado D2) |

O publish foi feito numa pasta temporária. Encerrei os processos que iniciei.

## 3. Achados por gravidade

### 3.1 Bloqueia o fechamento do M0

**B1. O CI não gera o executável**
- Onde: `.github/workflows/ci.yml:22-78`. Não existe `release.yml`.
- Por que mudar: o roadmap pede "Executável único para Windows x64 e Linux x64, gerado pelo CI", com saída "artefato rodando em máquinas limpas". O passo 8 de `repositorios.md` pede também `SHA256SUMS`.
- Cenário: uma mudança quebra o publish self-contained (RID, single-file, ILLink) e o CI continua verde, porque só faz `build`.
- Correção: job de publish nos dois RIDs, upload do artefato e `SHA256SUMS`, incluindo o `LICENSE` no pacote. Depois, testar em máquinas limpas.
- Quem: `.github/` não pertence a nenhum agente. A sessão principal faz, a pedido do dev. Scripts em `build/` são do `backend-dotnet`.
- O publish funciona localmente. Falta só a automação e o teste.

**B2. Sem verificação de licenças de dependências no CI**
- Onde: `ci.yml:73-78`.
- Por que: RNF-27 pede no CI "licenças compatíveis com a GPL". O REUSE confere só as licenças dos arquivos do repositório. A análise de dependências existe apenas como tabela manual em `Documentation/dependencias.md`.
- Cenário: um PR do Dependabot traz uma transitiva com licença incompatível ou comercial e o merge passa.
- Correção: passo que lê as licenças dos lockfiles npm e dos `.nuspec` e compara com uma lista permitida. Um script próprio em `tools/` evita dependência nova.
- Quem: sessão principal, a pedido do dev.

**B3. Não há testes de ponta a ponta**
- Onde: não existe `tests/E2E/`. `package.json` não tem Playwright.
- Por que: o roadmap M0 pede "testes unitários, de integração e de ponta a ponta no CI". O ADR-012 define Playwright.
- Cenário: `main.ts` (carga de traduções e bootstrap) quebra e nenhum teste percebe, porque nenhum o executa.
- Correção: um teste mínimo (abrir a home, trocar o idioma, usar o link de pular).
- Quem: `qa-testes`. Playwright é dependência nova: exige aprovação e conferência da licença da versão.
- Enquanto o servidor não serve o cliente, o teste pode usar o `ng serve`.

**B4. Não há verificação automática de acessibilidade**
- Onde: `tests/Client/components/app.spec.ts`. Só há o lint estático de template e três asserções estruturais.
- Por que: o roadmap M0 pede "verificação de acessibilidade" (RNF-24). `componentes-base.md`, seção 7, pede os temas claro e escuro e PT-BR e EN.
- Cenário: um `select` perde o nome acessível por composição, ou um contraste real falha, e o CI passa.
- Correção: axe junto com o teste E2E do B3. A licença do `axe-core` (MPL-2.0, a confirmar na versão escolhida) precisa de aprovação do dev.
- Quem: `qa-testes` com `frontend-angular`.

### 3.2 Deve corrigir

**D1. A licença das fontes não é distribuída**
- Onde: `src/Client/ui/fonts.css:3-12` e `src/Client/angular.json:22-27`.
- Problema confirmado: o build copia 10 arquivos `woff2`, mas o `3rdpartylicenses.txt` não lista `@fontsource/*` nem tem texto da OFL (0 ocorrências).
- Por que: a OFL-1.1 exige que o aviso de copyright e a licença acompanhem cada cópia. Também toca o RNF-35.
- Cenário: a primeira distribuição do executável com o cliente embutido sai sem a licença das fontes.
- Correção: incluir os `LICENSE` de `node_modules/@fontsource/{inter,fraunces}/` como `assets`. A tela "Licenças e atribuições" (RF-100) fica para o M5.
- Quem: `frontend-angular`.

**D2. O teste contra cor fixa tem furos**
- Onde: `tests/Client/unit/no-fixed-styles.spec.ts:13-30`.
- Confirmado, não são detectados:
  - `bg-[red]`
  - `text-[crimson]`
  - `color: crimson;`
  - `border: 1px solid red;`
  - `[style.color]="'red'"`
- Por que: ADR-011, decisão 4, e RNF-32.
- Cenário: um componente usa `bg-[red]`, ignora o tema escuro e o CI passa.
- Correção: cobrir valores arbitrários de cor no Tailwind, a lista de cores nomeadas CSS e bindings `[style.*]`. Acrescentar essas amostras ao `it.each` negativo (linhas 43-50).
- Quem: `frontend-angular` ou `qa-testes`.

**D3. A troca de idioma não tem teste**
- Onde: `src/Client/app/app.ts:22-31` e `src/Client/app/i18n/locale-storage.ts`.
- Confirmado: nenhum spec referencia `changeLocale`, `storeLocale` ou `readStoredLocale`. O título da rota também não é testado.
- Cenário: a chave ou a condição muda, a escolha deixa de persistir (RNF-15) e todos os testes passam.
- Correção: testar valor inválido e idioma igual (não recarrega), valor válido (grava e recarrega, com `applyLocale` substituído) e `localStorage` lançando erro.
- Quem: `frontend-angular` ou `qa-testes`.

**D4. O job `licenses` não bloqueia o merge**
- Onde: `ci.yml:73` e `ci.yml:83`.
- Problema: `needs: [server, client, docs-links]` deixa o REUSE de fora, com o comentário "Informative until...". Você informou que a `main` já passa.
- Cenário: um arquivo sem SPDX entra na `main` com o check `ci` verde.
- Correção: incluir `licenses` em `needs` e atualizar o comentário.
- Quem: sessão principal.

**D5. Sem coleta nem mínimo de cobertura**
- Onde: `ci.yml:38` e `ci.yml:60`.
- Por que: RNF-27 e ADR-008, seção 7.1 (70% geral, 90% em módulos críticos, queda abaixo bloqueia).
- Cenário: código novo sem teste entra sem sinal algum.
- Correção: decidir a ferramenta. Opções a avaliar: `coverlet` para Microsoft.Testing.Platform (MIT, a confirmar) e `@vitest/coverage-v8`. Recomendo essas duas, com aprovação e conferência da licença da versão exata.

**D6. Título de PR e DCO não são verificados**
- Onde: `ci.yml`. Previstos em `repositorios.md`, seção 5.1.
- Evidência: o commit `903bbf2` da `main` tem o título `M0/dev (#15)`, fora de Conventional Commits (D7 de `repositorios.md`).
- Correção: passo próprio que valide o título e o `Signed-off-by`.
- Suspeita, não confirmada: o aplicativo DCO pode estar instalado no GitHub. Não tenho como ver daqui.

**D7. O modelo de PR omite um item da Definição de Pronto**
- Onde: `.github/PULL_REQUEST_TEMPLATE.md:23-32`.
- Problema: falta o item 6 (metas de desempenho do ADR-008). O item 4 também perdeu a verificação manual com teclado e leitor de tela em telas novas.
- Correção: acrescentar os dois.
- Quem: sessão principal.

**D8. O comentário do workflow do Pages está errado**
- Onde: `.github/workflows/github-pages.workflow.yml:1-4`.
- Problema: diz que o arquivo é "só como modelo" e manda movê-lo para `.github/workflows/`. Ele já está lá e está ativo.
- Cenário: alguém copia conforme a instrução e passa a ter dois workflows de publicação concorrendo.
- Correção: remover as linhas 2 a 4. Renomear para `pages-teste-frontend.yml` é opcional.

**D9. Workflows ficam licenciados como documentação**
- Onde: `REUSE.toml:12-16`.
- Problema: `.github/**` recebe CC-BY-SA-4.0. Os workflows são código e não têm cabeçalho.
- Por que: a decisão D8 de `repositorios.md` diz GPL para código e CC BY-SA para documentação.
- Correção: anotação GPL-3.0-or-later para `.github/**/*.yml`. A decisão é sua, com a consulta jurídica (P-13).

### 3.3 Sugestões

| # | Onde | Sugestão e motivo | Quem |
|---|---|---|---|
| S1 | `Program.cs:6` | Não há `appsettings`, então `Microsoft.AspNetCore` loga em Information cada requisição com a URL (visto no log). Passar para Warning **antes do M2/M3**, para termos de busca e tokens não irem ao log (RNF-18) | `backend-dotnet` |
| S2 | `Program.cs` | O cabeçalho `Server: Kestrel` é exposto. Usar `AddServerHeader = false` | `backend-dotnet` |
| S3 | `Program.cs` | O content root é o diretório corrente (visto no log). Fixar em `AppContext.BaseDirectory` antes de embutir o cliente e criar a pasta de dados | `backend-dotnet` |
| S4 | `RpgFree.Host/` | Não há `launchSettings.json`, então `dotnet run` sobe em Production, sem OpenAPI. Adicionar um perfil Development | `backend-dotnet` |
| S5 | M2 | `AllowedHosts`, cabeçalhos de segurança, CSP e autorização "negar por padrão" (RNF-05). Hoje o servidor aceita qualquer `Host` | `backend-dotnet` |
| S6 | `LayerDependencyTests.cs:15-33` | Não cobre o `Host`, pacotes em `Application` nem projeto novo fora da lista. `Application` poderia referenciar EF sem o teste falhar | `backend-dotnet` |
| S7 | `HealthEndpointTests.cs` | `UseExceptionHandler` não tem teste: remover `Program.cs:13` não quebra nada. Testar quando houver um endpoint que lance, conferindo que não vaza detalhes | `qa-testes` |
| S8 | `Directory.Build.props` | Sem `VersionPrefix`, o OpenAPI informa `1.0.0`. Definir `0.x` e, no release, `ContinuousIntegrationBuild` | `backend-dotnet` |
| S9 | `package.json:23,27` | `@angular/cdk` e `@angular/forms` não são importados em lugar nenhum. Remover até haver uso, ou usar no primeiro componente, o que confirma o ADR-011, decisão 6 (pendente para o M0) | `frontend-angular` |
| S10 | `generate-tokens.mjs:58-68` | `fontWeights` do JSON é ignorado e `fonts.css` repete os pesos à mão. Raio ausente em `shape` gera `undefined` sem erro | `frontend-angular` |
| S11 | `styles.css` | Há movimento reduzido, mas não `prefers-contrast` nem `forced-colors` (ADR-011, item 9; `componentes-base.md`, seção 1) | `frontend-angular` |
| S12 | `main.ts:22` | Falha ao carregar um chunk deixa a página em branco, só com `console.error`. Mostrar uma mensagem mínima | `frontend-angular` |
| S13 | `ci.yml` | `tools/openapi` não passa por `npm ci`, audit nem `generate:api` no CI | sessão principal |
| S14 | `ci.yml:47` | O cliente só roda no Ubuntu. `repositorios.md`, seção 5.1, fala em Windows e Linux | sessão principal |
| S15 | workflows | Fixar ações por SHA, definir `timeout-minutes`, usar `persist-credentials: false` e não cancelar execuções da `main` (`ci.yml:10`) | sessão principal |
| S16 | `codeql.yml:22` | Incluir a linguagem `actions`, para analisar os próprios workflows | sessão principal |
| S17 | `dependabot.yml` | Agrupar `@angular/*` e o par do Tailwind. Limpar o comentário copiado na linha 28 | sessão principal |
| S18 | `.gitignore:28-31` | Acrescentar `.env.*`, `*.pem` e `*.p12` | sessão principal |
| S19 | `README.md` e `README.en.md` | O PT diz "será licenciado"; o EN diz "is licensed" e linka o `LICENSE`. Alinhar, com sua aprovação (README estável) | sessão principal |
| S20 | `CONTRIBUTING.md` e `.en.md` | Citar `dotnet format --verify-no-changes`, que o CI exige | sessão principal |
| S21 | `REUSE.toml` | O Código de Conduta adaptado do Contributor Covenant recebe só "Contribuidores do RPGFree". O texto traz a atribuição; uma anotação própria a refletiria | sessão principal |

## 4. Análise arquivo por arquivo

### 4.1 Raiz: configuração

| Arquivo | O que faz | Veredito e porquê |
|---|---|---|
| `global.json` | Fixa o SDK e o executor de testes | **OK.** `10.0.100` com `latestFeature` aceita correções sem sair do .NET 10. Declara Microsoft.Testing.Platform, como no ADR-012, itens 1 e 8 |
| `Directory.Build.props` | Propriedades comuns | **OK** (S8). `net10.0`, `Nullable`, avisos como erro, analisadores, estilo no build, licença GPL, RIDs e restore travado no CI. Evita repetir isso em 9 projetos |
| `Directory.Packages.props` | Versões centralizadas | **OK.** Central Package Management como na D9. Três pacotes, todos usados, com licenças MIT e Apache-2.0 |
| `RpgFree.slnx` | Solução | **OK.** Os 9 projetos existentes, separados em `src` e `tests` |
| `.editorconfig` | Estilo básico | **OK.** UTF-8, LF, indentação por tipo, namespace em arquivo e `IDE0005` como aviso, que vira erro no build. O format passou |
| `.gitattributes` | Fim de linha | **OK.** `eol=lf` evita que o checkout no Windows quebre o format e o teste que compara `tokens.css` byte a byte. Binários marcados |
| `.gitignore` | Exclusões | **OK** (S18). Cobre `bin`, `obj`, `node_modules`, `dist`, dados locais, banco e segredos básicos |
| `.nvmrc` | Versão do Node | **OK.** `26`, coerente com `engines` e com o `ci.yml` |
| `REUSE.toml` | Licenças de arquivos sem cabeçalho | **Precisa mudar** (D9, S21). O restante está coerente: lockfiles em CC0 como agregado, código em GPL, e `LICENSES/` tem os três textos usados. `reuse lint` não foi executado |

### 4.2 Raiz: comunidade

| Arquivo | Veredito e porquê |
|---|---|
| `README.md`, `README.en.md` | **OK no essencial** (S19). Estado M0, doze ADRs e tecnologia coerentes com o código e os ADRs. SQLite, SignalR e PixiJS são decisões aceitas, ainda não implementadas |
| `CONTRIBUTING.md`, `.en.md` | **OK** (S20). Os comandos correspondem aos scripts e ao CI, e as duas versões são equivalentes. O `REUSE-Ignore` está correto |
| `CODE_OF_CONDUCT.md`, `.en.md` | **OK.** Baseado no Contributor Covenant 2.1, com atribuição e link entre idiomas. A versão EN é condensada; não comparei cláusula por cláusula |
| `SECURITY.md`, `.en.md` | **OK.** Rascunho declarado (P-15), relato privado, prazos como meta e prioridade ao Texto do mestre. Equivalentes. Depende de o relato privado estar ligado no GitHub, o que não verifiquei |
| `LICENSE`, `LICENSES/` | Texto fora do escopo. Existem os três identificadores usados. MIT entra com o primeiro esquema, como anota o `REUSE.toml:25` |

### 4.3 `.github/`

| Arquivo | Veredito e porquê |
|---|---|
| `CODEOWNERS` | **OK.** Um responsável global, coerente com a D4 (conta pessoal, um só dev) |
| `ISSUE_TEMPLATE/config.yml` | **OK.** Bloqueia issue em branco e desvia vulnerabilidades e dúvidas. Depende das Discussions estarem ativas |
| `ISSUE_TEMPLATE/defeito.yml` | **OK.** Campos obrigatórios essenciais, aviso para não colar dados pessoais, papel e acessibilidade, bilíngue |
| `ISSUE_TEMPLATE/funcionalidade.yml` | **OK.** Pede problema, proposta, IDs de origem e impactos (permissões, LGPD, acessibilidade, desempenho) |
| `ISSUE_TEMPLATE/proposta-de-plugin.yml` | **OK.** Exige licença e confirmações de marcas, alinhado ao ADR-007 |
| `PULL_REQUEST_TEMPLATE.md` | **Precisa mudar** (D7) |
| `dependabot.yml` | **OK** (S17). Cobre NuGet, três manifestos npm e Actions. Os `ignore` de TypeScript refletem o ADR-012, item 7 |
| `workflows/ci.yml` | **Precisa mudar** (B1, B2, D4, D5, D6, S13 a S15). O que está certo: `permissions: contents: read`, telemetria desligada, restore travado, matriz Ubuntu e Windows, format, auditoria de vulnerabilidades que falha o job (com `pipefail` do `shell: bash`) e check agregado `ci` com `if: always()` |
| `workflows/codeql.yml` | **OK** (S16). C# e TypeScript, em PR, push e semanal, com `security-events: write` restrito ao job |
| `workflows/github-pages.workflow.yml` | **Precisa mudar** (D8). A configuração é coerente: `build:pages` existe, `baseHref: ./` com roteamento por hash e lockfile presente. Sugestões: mover `pages: write` e `id-token: write` só para o job `deploy` e alinhar o Node 24 ao `.nvmrc` |

Não validei a sintaxe YAML nem as versões das ações (sem `actionlint` e sem módulo YAML). Você informou que a `main` está verde.

### 4.4 `src/Server/`

| Arquivo | Veredito e porquê |
|---|---|
| `RpgFree.Domain.csproj` | **OK.** Sem referências nem pacotes: domínio isolado, e há teste que garante isso |
| `RpgFree.Application.csproj` | **OK.** Referencia só `Domain` |
| `RpgFree.Infrastructure.csproj`, `RpgFree.Realtime.csproj`, `RpgFree.Plugins.csproj`, `RpgFree.Cli.csproj` | **OK.** Cada um referencia só `Application`, com dependências apontando para dentro. Estão vazios de propósito e correspondem à seção 3 de `repositorios.md`; o código entra em M1, M2 e M5. Observação: `repositorios.md`, passo 5, fala em "um teste em cada camada"; as camadas vazias têm apenas o teste de arquitetura |
| `RpgFree.Host.csproj` | **OK.** Composição de todas as camadas, `AssemblyName` `rpgfree`, self-contained e single-file só quando há RID, como no ADR-001. `StaticWebAssetsEnabled=false` está comentado e precisará mudar ao embutir o cliente. Publish confirmado nos dois RIDs; o tamanho comprimido (44,6 MB no Linux, sem o cliente) está abaixo do alvo de 80 MB do ADR-008 |
| `Program.cs` | **OK para o M0** (S1 a S5). Minimal APIs (ADR-012), ProblemDetails, tratamento de exceção e de status, OpenAPI só em Development (confirmado em execução) e `RunAsync` |
| `Health/HealthEndpoints.cs` | **OK.** Agrupado por funcionalidade, `TypedResults` (o contrato entra no OpenAPI), nome e resumo definidos, `AllowAnonymous` explícito, classe `internal` |
| `Health/HealthResponse.cs` | **OK.** `record` imutável e selado, sem versão nem dados de ambiente, o que evita reconhecimento do servidor |
| 7 `packages.lock.json` de `src/Server` | **OK.** Restore travado passou |

### 4.5 `tests/Server/`

| Arquivo | Veredito e porquê |
|---|---|
| `RpgFree.UnitTests.csproj`, `RpgFree.IntegrationTests.csproj` | **OK.** `Exe` para xUnit v3 com MTP, `IsPackable=false`, só `CA1707` suprimido e com motivo |
| `LayerDependencyTests.cs` | **OK** (S6). Falha se uma referência proibida for adicionada, mesmo sem uso no código |
| `HealthEndpointTests.cs` | **OK** (S7). Testes de integração reais com `WebApplicationFactory`, cancelamento pelo `TestContext`, factory descartada e casos negativos (OpenAPI ausente em produção, rota inexistente) |
| 2 `packages.lock.json` de testes | **OK.** Coerentes |

### 4.6 `src/Client/`: workspace e ferramentas

| Arquivo | Veredito e porquê |
|---|---|
| `package.json` | **OK** (S9). Angular 22, TypeScript 6, licença declarada, Tailwind fixado em `4.3.5` (mitigação do ADR-011) e scripts coerentes |
| `package-lock.json` | **OK.** Sincronizado. Há MPL-2.0 e CC-BY-4.0 em ferramentas de build, já registrados em `dependencias.md` |
| `angular.json` | **Precisa mudar** só pelo D1. `@angular/build`, orçamentos de tamanho, `outputHashing`, analytics desligado e `sourceLocale` |
| `tsconfig.json` | **OK.** `strict`, `noUncheckedIndexedAccess`, `noImplicitReturns` e `strictTemplates` |
| `tsconfig.app.json`, `tsconfig.spec.json` | **OK.** Escopos separados para aplicação e testes, ambos compilados pelo build e pelo `ng test` |
| `tsconfig.core.json` | **OK.** `lib: ES2022` e `types: []` impedem DOM e Node em `core/`, garantindo "TypeScript puro" |
| `tsconfig.node-tests.json` | **OK.** Checa os testes unitários fora do workspace |
| `eslint.config.mjs` | **OK.** Regras estritas, a11y de template, i18n obrigatório com id (RNF-32) e `core/` proibido de importar Angular, `ui/` ou `app/` |
| `eslint.config.tests.mjs` | **OK.** Cobre `tests/Client`, com a razão comentada |
| `.prettierrc`, `.prettierignore` | **OK.** Ignora só gerados e lockfiles |
| `.postcssrc.json` | **OK.** Integração padrão do Tailwind 4 |
| `vitest.config.mjs` | **OK.** Ambiente Node e acesso liberado só até a raiz do repositório, necessário porque os specs ficam fora |
| `vitest.components.config.mjs` | **OK.** O `dedupe` evita duas cópias do Angular |
| `scripts/generate-tokens.mjs` | **OK** (S10). Fonte única, valida hex e tokens faltantes ou desconhecidos, saída determinística |
| `scripts/check-translations.mjs` | **OK.** Sem shell, propaga o código de saída e detecta ausentes, sobras e placeholders divergentes |
| `scripts/generate-api.mjs` | **OK** (S13). Sem shell, com mensagens claras. Testado contra o servidor |
| `tools/openapi/package.json`, `package-lock.json` | **OK.** Versões exatas, isolados pelo TypeScript 5, sincronizados e sem vulnerabilidades |
| `testing/index.ts` | **OK.** Pequeno reexport que resolve a falta de `node_modules` para os specs, com comentário |
| `README.md` | **OK.** Pastas, comandos e decisão de i18n justificada. `ui/` ainda não tem os "accessible components" citados |
| `public/.gitkeep` | **OK.** Mantém a pasta de `assets` |

### 4.7 `src/Client/`: aplicação

| Arquivo | Veredito e porquê |
|---|---|
| `app/main.ts` | **OK** (S12). Carrega traduções antes de importar o código que usa `$localize`, define `lang` e os dados de locale |
| `app/bootstrap.ts` | **OK.** `bootstrapApplication` standalone com `LOCALE_ID`, separado para o import tardio |
| `app/app.config.ts` | **OK.** Providers funcionais, sem `zone.js` nos polyfills, listeners globais de erro |
| `app/app.routes.ts` | **OK.** Título localizado por rota e wildcard. Para o M2: lazy loading e foco no `h1` na troca de tela (`AppShell`) |
| `app/app.ts` | **OK no código** (D3 é falta de teste). `inject`, `viewChild.required`, valor do `select` validado, sem `any` |
| `app/app.html` | **OK.** Link de pular, um único `main` focável, `label` no `select`, alvo `min-h-11` (44 px), `lang` em cada opção, textos com id. O `eslint-disable` está restrito aos nomes dos idiomas |
| `app/home/home.ts`, `home.html` | **OK.** Componente standalone mínimo, um `h1`, só classes semânticas e textos localizáveis |
| `app/index.html` | **OK.** `viewport`, `color-scheme`, `base href` e sem CDN. O `lang` é ajustado em execução |
| `app/styles.css` | **OK** (S11). Foco de 2 px conforme o inventário e movimento reduzido |
| `app/i18n/locale-storage.ts` | **OK no código** (D3). Trata armazenamento indisponível e documenta o motivo |
| `app/i18n/messages.pt-BR.json` | **OK.** 6 mensagens, conferidas pelo script |
| `core/i18n/locale.ts` | **OK.** Tipo derivado da constante, type guard e fallback definido, sem dependências |
| `core/color/contrast.ts` | **OK.** Fórmula de luminância da WCAG e validação da entrada (RNF-33) |
| `ui/design-tokens.json` | **OK.** Claro e escuro, com todos os pares aprovados pelo teste, origem única (ADR-011, item 10) |
| `ui/tokens.css` | **OK.** Gerado, em canais RGB com `@theme inline`, remove as paletas padrão. O teste garante que não diverge |
| `ui/fonts.css` | **Precisa mudar** por causa do D1 (licença). A hospedagem local e os subconjuntos latin e latin-ext atendem o RNF-35 |

### 4.8 `tests/Client/`

| Arquivo | Veredito e porquê |
|---|---|
| `components/app.spec.ts` | **OK, com lacunas** (B4, D3). Verifica o landmark único, o rótulo, o foco do link de pular e um só `h1` |
| `components/i18n.spec.ts` | **OK.** Falharia se a tradução não fosse aplicada, e limpa o estado global no fim. Cobre só a home |
| `unit/contrast.spec.ts` | **OK.** Os pares conferem com a identidade visual, seção 3, nos dois temas. Token ausente faz o teste falhar |
| `unit/locale.spec.ts` | **OK.** Escolha salva, primeiro idioma suportado e fallback com valor inválido |
| `unit/tokens-css.spec.ts` | **OK.** Detecta CSS desatualizado e inclui o caso negativo de token faltante |
| `unit/no-fixed-styles.spec.ts` | **Precisa mudar** (D2). Também há um falso positivo: `href="#add"` é lido como cor hexadecimal |

## 5. O que falta no M0

| Item da saída ou do plano | Situação |
|---|---|
| CI verde bloqueando merge | Atendido segundo você (proteção não verificada por mim). Falta o REUSE entrar no check (D4) |
| Fluxo de PR documentado | Atendido (`CONTRIBUTING`, modelo de PR), com o ajuste D7 |
| Tokens, temas, contraste, lint de texto fixo, fontes hospedadas | Atendido, com D1 e D2 |
| Artefato gerado pelo CI e rodando em máquinas limpas | **Falta** (B1) |
| Análise de licenças sem incompatibilidade | Feita manualmente; **falta no CI** (B2) |
| Testes de ponta a ponta | **Falta** (B3) |
| Verificação de acessibilidade | **Falta a automática** (B4) |
| Cobertura, DCO, título do PR | **Falta** (D5, D6) |
| `nightly.yml` e `release.yml` (passos 8 e 9 de `repositorios.md`) | **Falta** |
| ADR-011, decisão 6 (CDK e primeiros componentes) | **Sem confirmação** (S9) |
| Consulta jurídica P-13 iniciada | Não verificável pelo repositório |

Ordem que recomendo: D4, D7 e D8 (pequenos), depois B1 e B2, depois B3 junto com B4, e por fim D1, D2, D3, D5 e D6.

Observação: `tests/E2E`, `tests/Conformance`, `schemas/`, `tools/` e `build/` ainda não existem. Só `tests/E2E` é cobrado agora.

## 6. O que não foi verificado

- Configurações no GitHub: proteção da `main`, rótulos, Discussions, relato privado, varredura de segredos, aplicativo DCO e resultados das execuções de CI e CodeQL.
- `reuse lint` e `actionlint` (não instalados) e verificação de links (lychee).
- Execução do `rpgfree.exe` no Windows e do binário Linux em máquina limpa, além de memória e tempo de partida medidos.
- O cliente em navegador real: visual, teclado, leitor de tela, zoom e contraste renderizado.
- Licenças de todas as transitivas NuGet uma a uma.
- Lockfiles linha a linha.
- `teste-frontend/` e `Documentation/`, lidos só como referência para este relatório.
- Não usei as skills `test-review` e `angular-developer`. A revisão foi manual.

Nenhum arquivo do projeto nem o estado do git foi alterado. Os builds e testes geraram apenas saídas ignoradas pelo git.
