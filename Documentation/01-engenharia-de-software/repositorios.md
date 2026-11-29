# RPGFree — Organização dos Repositórios

> **Validada pelo dev, com duas exceções** (2026-11-29): D4 (o repositório fica na **conta pessoal**) e D10 (assinatura de releases **adiada**). Ver a seção 10. Como os repositórios, as pastas, o fluxo de trabalho e a automação do GitHub se organizam. É a pendência **P-02** e a primeira tarefa do **M0** do [Roadmap](roadmap.md). Deriva do [ADR-001](../adr/ADR-001-stack-e-empacotamento.md), do [ADR-005](../adr/ADR-005-atualizador.md), do [ADR-007](../adr/ADR-007-licenciamento-do-plugin-de-referencia.md), do [ADR-008](../adr/ADR-008-metas-numericas.md) e dos requisitos RNF-21 a RNF-29.
>
> **Quem executa:** este documento é um **plano**. Criar repositórios, configurar o GitHub e fazer commits é trabalho do **desenvolvedor** ([CLAUDE.md](../../CLAUDE.md), Regra 2).

## 1. O que já está decidido

| Tema | Decisão | Origem |
|---|---|---|
| Licença do núcleo | **GPL-3.0-or-later**, cabeçalho SPDX em todos os arquivos | ADR-007 |
| Plugins | **Repositórios separados do núcleo**, cada um com licença própria | ADR-007 |
| Esquemas JSON da API de plugins | Licença **permissiva** | ADR-007 |
| Contribuições | **DCO** (`Signed-off-by`), sem CLA | ADR-007 |
| Ramificação principal | **Protegida**, tudo por **pull request**, **CI verde** obrigatório, mesmo com um só dev | RNF-29 |
| CI | Build, testes, análise estática, vulnerabilidades e **licenças** em cada commit e PR, até **15 min** | RNF-22, RNF-27, ADR-008 |
| Releases | CI gera, **assina** e publica no **GitHub Releases**, com `SHA256SUMS` | RNF-28, ADR-005 |
| Stack | **.NET** no servidor, **Angular + TypeScript** no cliente, executável único | ADR-001, ADR-009 |
| Quem comita | **Somente o dev** | CLAUDE.md |

## 2. Decisões

| # | Tema | Decisão | Motivo |
|---|---|---|---|
| D1 | Núcleo | **Monorepo** (servidor, cliente, esquemas, documentação). **O repositório atual é o núcleo** | Servidor e cliente compartilham contratos e mudam juntos; um só CI |
| D2 | Repositórios | **`RPGFree`** (núcleo, M0), **`rpgfree-plugin-generico`** (M5), **`rpgfree-plugin-srd-5-1`** (M7), **`rpgfree-plugin-template`** (depois do M5). Fixtures de teste dentro do núcleo, em `tests/` | Plugins separados do núcleo ([ADR-007](../adr/ADR-007-licenciamento-do-plugin-de-referencia.md)) |
| D3 | Esquemas JSON | Pasta **`schemas/`** no núcleo, com licença própria, publicados como **artefato de release** (URL estável a partir do M5) | Sem repositório extra; migrar se o jurídico exigir |
| D4 | Conta do GitHub | **Conta pessoal** do dev (decisão do dev). Migrar para organização é opção futura | Sem equipes no `CODEOWNERS`; reavaliar com contribuidores externos; titularidade na consulta jurídica |
| D5 | Estrutura de pastas | Seção 3 | n/a |
| D6 | Fluxo de ramificações | **Trunk-based**: `main` protegida, ramificações curtas e pull request | Git Flow seria cerimonial demais |
| D7 | Commits e versões | **Conventional Commits** + **SemVer**, squash merge, checagem do título do PR no CI | Changelog e versão derivados |
| D8 | Licenças | **GPL-3.0-or-later** no código; **MIT** em `schemas/`; **CC BY-SA 4.0** na documentação (a confirmar no jurídico); marca fora da GPL. Padrão **REUSE** verificado no CI | [ADR-007](../adr/ADR-007-licenciamento-do-plugin-de-referencia.md) |
| D9 | Ferramentas | **`npm`** + `package-lock.json` e `.nvmrc`; **Central Package Management** do .NET com lock e `global.json`; **Dependabot**; `.editorconfig`, analisadores, ESLint e Prettier verificados no CI; **sem executor de tarefas** no M0 | Menos ferramentas; CI é a barreira oficial |
| D10 | Assinatura de releases | **Adiada** (decisão do dev): sem chave nem ambiente protegido por enquanto; o `release.yml` gera executável e `SHA256SUMS`; **tags `v*` protegidas** | **Retomar antes do Beta** (RN-66, P-28); a documentação não promete assinatura |

## 3. Estrutura de pastas do núcleo (proposta)

```
RPGFree/
├── README.md                    (estável)
├── CLAUDE.md
├── LICENSE                      (GPL-3.0)
├── LICENSES/                    (textos SPDX usados: GPL-3.0, MIT, CC-BY-SA-4.0...)
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md  SUPPORT.md
├── global.json  .editorconfig  .gitattributes  .nvmrc  Directory.Packages.props
├── .github/
│   ├── workflows/               (ci.yml, nightly.yml, release.yml, codeql.yml)
│   ├── ISSUE_TEMPLATE/          (bug, funcionalidade, proposta de plugin, dúvida)
│   ├── PULL_REQUEST_TEMPLATE.md
│   ├── CODEOWNERS
│   └── dependabot.yml
├── Documentation/               (como hoje)
├── src/
│   ├── Server/                  (projetos .NET)
│   │   ├── RpgFree.Host/        (ASP.NET Core, SignalR, composição, executável único)
│   │   ├── RpgFree.Domain/      (regras de domínio, sem dependências de infraestrutura)
│   │   ├── RpgFree.Application/ (casos de uso, autorização por papel e permissão)
│   │   ├── RpgFree.Infrastructure/ (SQLite, mídia, armazenamento frio, migrações)
│   │   ├── RpgFree.Realtime/    (salas, relé de documentos Yjs, eventos)
│   │   ├── RpgFree.Plugins/     (host de plugins, avaliador de fórmulas)
│   │   └── RpgFree.Cli/         (comandos locais: resgate do Administrador, validar plugin)
│   └── Client/                  (workspace Angular)
│       ├── app/                 (interface, rotas, i18n PT-BR e EN)
│       ├── core/                (TypeScript puro: domínio, avaliador de fórmulas, núcleo do mapa)
│       └── ui/                  (componentes acessíveis)
├── schemas/                     (JSON Schema da API de plugins, licença própria)
├── tests/
│   ├── Server/                  (unitários, integração, autorização, migração)
│   ├── Client/                  (unitários)
│   ├── E2E/                     (Playwright: os 8 fluxos críticos)
│   ├── Conformance/             (vetores do avaliador, compartilhados entre C# e TypeScript)
│   ├── Load/                    (clientes simulados: cenários C1 a C4)
│   └── Fixtures/                (plugins mínimos de teste)
├── tools/                       (scripts de apoio ao desenvolvimento e ao release)
└── build/                       (configuração de empacotamento e release)
```

**Notas de desenho**
- **`Domain` sem dependências de infraestrutura**, e **`core/` do cliente em TypeScript puro**: ambos testáveis sem servidor ou navegador, e o núcleo do mapa pode trocar de biblioteca (ADR-010).
- **`tests/Conformance/`** guarda os **vetores únicos** do avaliador de fórmulas, lidos por C# e por TypeScript (RNF-21, ADR-004).
- O **cliente compilado é embutido** no executável único do servidor (ADR-001).
- Os nomes dos projetos são **propostos**, e podem mudar na implementação, **sem** alterar os princípios.

## 4. Repositórios dos plugins (modelo)

```
rpgfree-plugin-<sistema>/
├── README.md
├── LICENSE            (licença das partes originais)
├── LICENSES/          (textos de licença do conteúdo de terceiros)
├── ATTRIBUTION.md     (atribuição exata exigida pela titular do conteúdo)
├── plugin.json        (manifesto: id, versão, apiVersion, permissões, licenças, atribuição)
├── schemas/           (tipos de entidade e fichas)
├── data/              (magias, itens, monstros, tabelas)
├── i18n/              (pt-BR, en)
├── tests/             (casos de teste do plugin)
└── .github/workflows/validate.yml   (roda `rpgfree plugin validate`)
```

- **Release** do plugin: arquivo `.zip` com `SHA256SUMS`, versão em SemVer e **`apiVersion`** compatível (ADR-004).
- **Dados originais** e **conteúdo de terceiros** ficam em **arquivos e pastas separados**, cada um com sua licença (ADR-007).
- **Nome neutro**, sem marcas reservadas (ADR-007).

## 5. Automação do GitHub

### 5.1 Fluxos de trabalho (GitHub Actions)

| Arquivo | Gatilho | O que faz | Meta de tempo |
|---|---|---|---|
| **`ci.yml`** | Pull request e push na `main` | Restaura e compila o servidor e o cliente (**Windows e Linux**), executa testes unitários e de integração, **permissões**, **conformidade**, lint e formatação, **verificação de licenças (REUSE e dependências)**, vulnerabilidades, **acessibilidade automática**, checagem de **DCO** e do título do PR, links da documentação | **até 15 min** (teto 25 min) |
| **`e2e`** (no `ci.yml` ou à parte) | Pull request | Fluxos críticos de ponta a ponta no navegador (Playwright) | Dentro da meta do CI |
| **`nightly.yml`** | Agendado (madrugada) | **Carga e latência** (C1 a C4), acessibilidade ampla, **migração entre versões**, restauração de backups, licenças | até 60 min |
| **`codeql.yml`** | Pull request e agendado | **Análise de segurança** do código (CodeQL) | n/a |
| **`release.yml`** | Tag `vX.Y.Z` | Compila o **executável único** (Windows x64 e Linux x64), gera `SHA256SUMS`, publica no **GitHub Releases** com changelog (**assinatura adiada**, D10) | n/a |

> **Cuidado com a carga:** os executores compartilhados do GitHub têm desempenho **variável**. Por isso as cargas do `nightly.yml` comparam **tendência**, e o **desempenho absoluto** é medido em uma **máquina de referência fixa** (P-11, ADR-008).

### 5.2 Proteção da ramificação `main` (RNF-29)

| Regra | Valor |
|---|---|
| **Push direto** | **Proibido** (inclusive para o dono) |
| **Pull request obrigatório** | Sim |
| **Verificações obrigatórias** | `ci` (build, testes, licenças, DCO, acessibilidade) |
| **Ramificação atualizada** antes do merge | Sim |
| **Aprovações obrigatórias** | **0** enquanto houver **um só dev**. **1** quando houver 2 ou mais |
| **Conversas resolvidas** | Obrigatório |
| **Histórico** | **Linear**, com **squash merge** (um commit por PR, mensagem no padrão) |
| **Commits assinados** | Recomendado (opcional) |
| **Exclusão e *force push*** | Proibidos |
| **Tags `v*`** | Protegidas |

### 5.3 Segurança do repositório
- **Dependabot** (alertas e atualizações), **varredura de segredos** e **proteção contra envio de segredos** ligadas.
- **CodeQL** nos fluxos.
- **Política de segurança** (`SECURITY.md`) e relatos privados de vulnerabilidade habilitados (P-15).
- **Tags `v*` protegidas**. **Ambiente protegido** de release e segredos de assinatura **adiados** (D10).

## 6. Convenções de trabalho

### 6.1 Ramificações
`tipo/descricao-curta`, com tipo em: `feat`, `fix`, `docs`, `refactor`, `test`, `perf`, `ci`, `chore`, `spike`. Exemplos: `feat/vinculos-por-nome-curto`, `docs/rn-126`, `spike/crdt-ydotnet`. **Vida curta**, integradas à `main` por PR.

### 6.2 Commits e pull requests
- **Conventional Commits:** `tipo(escopo): descrição`. Escopos sugeridos: `server`, `client`, `schemas`, `plugins`, `docs`, `ci`, `realtime`, `auth`, `map`.
- **DCO:** cada commit com `Signed-off-by` (`git commit -s`).
- **Pull request:** título no padrão, descrição com **o quê e por quê**, **IDs afetados** (RN, RF, RNF, UC, ADR), **checklist da Definição de Pronto** (Engenharia de Software, seção 6) e **registro de alterações** quando a documentação muda ([CLAUDE.md](../../CLAUDE.md)).
- **Squash merge:** o título do PR vira a mensagem do commit.
- **Mudanças de arquitetura** pedem **ADR** (ou adendo) no mesmo PR.

### 6.3 Versões e releases
- **SemVer** com tags `vX.Y.Z` e pré-lançamentos `vX.Y.Z-beta.N`. Antes da 1.0, mudanças incompatíveis podem ocorrer entre `0.x`, **sempre com migração de dados** (Roadmap, seção 4).
- **Changelog** gerado a partir dos commits e revisado no release.
- **Versões internas** (0.1 a 0.4) circulam como **artefatos de CI** ou **pré-lançamentos privados**. **Só o Beta (0.8) e o MVP (0.9)** são lançamentos públicos (Roadmap).

### 6.4 Issues, rótulos e projetos
- **Formulários de issue:** defeito, funcionalidade (com **RN/RF** de origem), proposta de plugin e dúvida.
- **Rótulos:** `area:*` (server, client, realtime, plugins, docs, ci), `tipo:*` (bug, feature, chore), `prioridade:*` (must, should, could), `marco:*` (M0 a M9), `precisa-adr`, `boa-primeira-issue`, `ajuda-wanted`.
- **Marcos do GitHub** espelham os **marcos do roadmap** (M0 a M9).
- Um **quadro de projeto** simples (Backlog, Em andamento, Em revisão, Pronto) organiza o trabalho.

## 7. Arquivos de comunidade e governança

| Arquivo | Conteúdo | Quando |
|---|---|---|
| `LICENSE` e `LICENSES/` | GPL-3.0 e os textos SPDX usados | **M0** |
| `CONTRIBUTING.md` | Como compilar, testar, abrir PR, DCO, convenções | **M0** |
| `CODE_OF_CONDUCT.md` | Código de conduta (por exemplo, Contributor Covenant) | **M0** |
| `SECURITY.md` | Canal privado de vulnerabilidades, prazos de resposta | Rascunho no **M0**, final no **M8** (P-15) |
| `PULL_REQUEST_TEMPLATE.md` e issue forms | Modelos com checklist | **M0** |
| `CODEOWNERS` | Responsáveis por área | **M0** |
| `SUPPORT.md` | Onde pedir ajuda | **M8** |
| `GOVERNANCE.md` | Decisões, papéis de mantenedor, ADRs | Quando houver contribuidores externos |
| `FUNDING.yml` | Doações (Could, RN-125) | Quando houver sistema de doações |
| Política de marca | Uso do nome e do logotipo | **M8** (P-14) |

## 8. Plano de execução do M0 (para o dev)

Ordem sugerida, com **marcos de verificação**.

| # | Passo | Verificação |
|---|---|---|
| 1 | Decidir **D1 a D10** (seção 2) e **registrar** a decisão neste documento | Documento aceito |
| 2 | Manter o repositório do núcleo na **conta pessoal** (D4) e criar os repositórios de plugin quando chegar a hora | Repositório do núcleo configurado |
| 3 | Configurar a **proteção da `main`** (5.2) e a segurança (5.3) | Push direto recusado |
| 4 | Adicionar os **arquivos de comunidade** e licença (seção 7), `.editorconfig`, `.gitattributes`, `global.json`, `.nvmrc` | Arquivos no repositório |
| 5 | Criar o **esqueleto** da solução .NET e do workspace Angular (seção 3), com **um teste** em cada camada | Testes rodam localmente |
| 6 | Escrever o **`ci.yml`**: build, testes, lint, licenças, DCO, título do PR, acessibilidade, vulnerabilidades | CI verde em um PR de teste |
| 7 | Configurar o **Dependabot**, **CodeQL** e a varredura de segredos | Alertas ativos |
| 8 | Gerar o **executável único** "olá mundo" (Windows e Linux) em um `release.yml` de teste, com `SHA256SUMS` e **sem assinatura** (D10 adiada) | Binário roda em máquina limpa |
| 9 | Escrever o `nightly.yml` mínimo (esqueleto) | Execução agendada passa |
| 10 | **Iniciar a consulta jurídica** (P-13), em paralelo | Material enviado |
| 11 | **Revisar** o M0 (critérios de saída do Roadmap) e registrar | M0 concluído |

**Rascunhos:** os modelos estão em [modelos/](../modelos/README.md), em Markdown, para você copiar. Os arquivos de configuração reais (YAML e outros) são criados **por você** ou **com a sua autorização explícita**, por estarem fora do escopo atual do Claude.

## 9. Riscos

| Risco | Efeito | Mitigação |
|---|---|---|
| **Monorepo cresce demais** e o CI fica lento | Estoura os 15 min | Caches, jobs em paralelo, **testes por caminho** (só o que mudou), dividir no futuro se preciso |
| **Matriz Windows e Linux** dobra o tempo | CI lento | **Testes completos no Linux** e **build e fumaça no Windows**, completos na rotina noturna |
| **Dependências** com licença incompatível | Problema jurídico | Verificação automática e política de dependências (D8, D9) |
| **Releases sem assinatura** (D10 adiada) | Usuário não consegue verificar a autenticidade, e o RN-66 não fica cumprido | Retomar a decisão **antes do Beta** (P-28), tags protegidas, `SHA256SUMS` publicado, não prometer assinatura na documentação |
| **Execuções do GitHub** com desempenho variável | Cargas instáveis | Tendência, máquina de referência fixa (P-11) |
| **Plugin SRD** misturado ao núcleo por engano | Risco jurídico | Repositório próprio e fixtures separados (ADR-007) |
| **Excesso de cerimônia** para um dev | Atrito | **PR sem aprovações obrigatórias** enquanto solo, **CI como barreira**, ganchos locais opcionais |

## 10. Pendências deste documento

1. **P-28:** retomar a **assinatura dos releases e a guarda da chave** antes do **Beta** (RN-66). Enquanto não houver, a documentação não promete assinatura.
2. **Rascunhos dos modelos:** **prontos** em [modelos/](../modelos/README.md) (`CONTRIBUTING`, `SECURITY`, código de conduta, PR e issues, workflows, configurações, rótulos). Falta **testá-los** com o código real no M0.
3. **Consulta jurídica** (P-13): confirmar as licenças da D8 e a **titularidade** do projeto (conta pessoal).
4. **Reavaliar a organização do GitHub** quando houver **contribuidores externos** (D4).
