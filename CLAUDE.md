# CLAUDE.md — Regras do projeto RPGFree

Este arquivo reúne as regras que o Claude deve seguir neste repositório. Elas foram definidas pelo desenvolvedor do projeto e valem para **todas as sessões**.

## Contexto

O **RPGFree** é um ecossistema open source (GNU GPL v3 ou posterior), self-hosted, para criar mundos de RPG, gerir campanhas e jogar online. O projeto está com **código ativamente em desenvolvimento** (marco M0, Fundações). O ponto de entrada da documentação é [Documentation/README.md](Documentation/README.md).

## Regra 1: manter os README atualizados

Sempre que algo for alterado na documentação, o **README correspondente deve refletir a mudança**, no mesmo trabalho e sem esperar pedido.

### Onde registrar

| O que mudou | README que recebe o registro |
|---|---|
| Regras de negócio, requisitos funcionais ou não funcionais, rastreabilidade | [Documentation/02-engenharia-de-requisitos/README.md](Documentation/02-engenharia-de-requisitos/README.md) |
| Qualquer ADR (novo, adendo ou mudança de estado) | [Documentation/adr/README.md](Documentation/adr/README.md) |
| Demais documentos (engenharia de software, personas, casos de uso, modelo de domínio, riscos e pendências, glossário) e a estrutura geral | [Documentation/README.md](Documentation/README.md) |

Se a mudança atinge mais de uma área, registre em **cada** README afetado.

### Como registrar

Cada um desses README tem uma seção **"Registro de alterações"**, com as entradas **mais recentes no topo**. Cada entrada é **uma linha, sucinta**, neste formato:

```
- Descrição curta do que mudou, DD/MM/AAAA, HH:MM, nome-do-dev
```

Exemplo:

```
- Adicionado o requisito para acesso a API de geração de imagens por IA, 30/01/2027, 14:31, nome-do-dev
```

Regras do registro:

1. **Descrição sucinta**, no passado, dizendo **o que** mudou e, se couber, o ID afetado (por exemplo, RN-126, RF-115, ADR-011).
2. **Data e hora reais**, em horário local, no formato `DD/MM/AAAA, HH:MM`. Obtenha-as com o comando `date '+%d/%m/%Y, %H:%M'`. **Nunca invente** a data ou a hora.
3. **Nome do dev** que fez a alteração: o desenvolvedor que **pediu ou autorizou** a mudança. Obtenha-o com `git config user.name`. O Claude **não** se registra como autor.
4. Uma entrada por mudança relevante. Não registre correções de digitação ou de formatação.
5. **Não apague** entradas antigas.

### Exceção: o README principal

O **[README.md](README.md) da raiz** do projeto **deve permanecer estável**. Ele **não recebe** registro de alterações nem mudanças frequentes. Altere-o **somente** quando algo mudar na **visão geral** do projeto (o que é, princípios, tecnologia aceita, licença ou o mapa de documentos), e **só** se o desenvolvedor pedir ou aprovar.

## Regra 2: somente o dev faz commits e alterações no repositório

**Somente o desenvolvedor** faz commits e altera o estado do repositório git. O Claude **nunca**:

- executa `git add`, `git commit`, `git push`, `git pull`, `git merge`, `git rebase`, `git reset`, `git checkout` ou `git switch` para mudar de ramificação, `git stash`, `git tag`, `git branch` (criar ou apagar), `git cherry-pick`, `git revert` ou `git clean`;
- cria pull requests, tags, releases ou issues;
- altera a pasta `.git` ou a configuração do git.

O Claude **pode**:

- **ler** o estado do repositório: `git status`, `git diff`, `git log`, `git show`, `git config user.name` e similares;
- **editar os arquivos** de trabalho dentro do escopo permitido (abaixo), deixando as mudanças **sem commit**, para o dev revisar e versionar.

Ao terminar uma tarefa, o Claude **resume o que mudou** e, se ajudar, **sugere uma mensagem de commit**, sem executá-lo.

## Escopo de alterações (fase atual)

Por instrução do desenvolvedor, nesta fase o Claude **cria, altera e exclui arquivos somente**:

- na pasta **`Documentation/`**;
- nos arquivos **`README.md`** (respeitando a regra do README principal acima);
- neste **`CLAUDE.md`** e nas pastas **`.claude/agents/`** e **`.claude/skills/`**, quando o dev pedir;
- nas pastas de código, **por meio do agente responsável**, conforme a tabela abaixo;
- nos **arquivos de comunidade, licença e configuração** da raiz e em **`.github/`**, quando o dev pedir.

Todos os documentos usam a extensão **`.md`**. Qualquer alteração fora desse escopo exige **autorização explícita** do dev.

### Pastas liberadas por agente

Cada agente **lê** todo o repositório, mas **só altera** as pastas da sua linha, e apenas o que a tarefa pedir.

| Agente | Pode alterar |
|---|---|
| `backend-dotnet` | `src/Server/`, `tests/Server/`, `tests/Conformance/`, `tests/Fixtures/`, `schemas/`, `build/` e, na raiz, a solução .NET, `global.json`, `Directory.Build.props` e `Directory.Packages.props` |
| `frontend-angular` | `src/Client/`, `tests/Client/`, `tests/Conformance/` e, na raiz, `.nvmrc` |
| `banco-de-dados` | `src/Server/RpgFree.Infrastructure/`, `tests/Server/`, `tests/Fixtures/` |
| `qa-testes` | `tests/` |
| `ui-ux` | `src/Client/ui/`, `teste-frontend/`, `Documentation/04-design/` (com o registro da Regra 1 em `Documentation/README.md`) |
| `performance` | `src/`, `tests/Load/`, `tools/` |
| `revisor-de-codigo` | Nada (somente leitura) |
| `auditor-de-seguranca` | Nada (somente leitura) |

A estrutura das pastas está em [Organização dos repositórios](Documentation/01-engenharia-de-software/repositorios.md). `.github/` e os demais arquivos da raiz continuam exigindo pedido do dev.

## Limites de segurança

Valem para o Claude, os agentes e as skills. Só o dev pode liberar uma exceção, de forma **explícita** e apenas para o caso pedido.

1. **Não acessar arquivos locais fora da pasta `RPGFree`**, nem para leitura. **Exceção permanente**, para o Claude e todos os agentes: a **memória deste projeto** no Claude Code (`~/.claude/projects/`, só a pasta do RPGFree) e a **pasta temporária da sessão** criada pelo Claude Code. O resto de `~/.claude/` continua fora do limite. **Também são exceção permanente os caches de desenvolvimento**, só para compilar e testar: `~/.nuget/packages/`, `~/.npm/` e os navegadores do Playwright (`~/.cache/ms-playwright/`). Isso não inclui arquivos de configuração com credenciais nem perfis, histórico ou senhas dos navegadores pessoais.
2. **Não executar código de terceiros sem permissão.** Inclui scripts baixados e a instalação ou execução de pacotes e ferramentas externas (por exemplo, `npx` e `dotnet tool install`). **Exceção permanente:** `npm install`, `npm ci` e `dotnet restore` podem rodar sem pedir, para instalar as dependências **já declaradas** no projeto. **Adicionar, atualizar ou trocar uma dependência** continua exigindo aprovação, com a licença compatível com a GPL-3.0-or-later conferida.
3. **Não enviar arquivos ou informações para fora** da máquina, por nenhum meio (serviços externos, uploads, APIs, publicações ou mensagens).
4. **Não alterar permissões do sistema sem permissão.** Inclui `sudo`, `chmod`, `chown`, usuários, grupos, serviços, firewall e as permissões do próprio Claude Code.

## Convenções da documentação

1. **Idioma:** a documentação é mantida em **português do Brasil** e **inglês**. O PT-BR é a fonte, e a versão em inglês fica ao lado, com o sufixo `.en.md`. **Código, comentários e commits** são em inglês ([ADR-012](Documentation/adr/ADR-012-ferramentas-e-convencoes.md)).
2. **Números nunca são reaproveitados:** RN, RF, RNF, UC e ADR. Itens novos recebem o próximo número.
3. **Cada assunto tem um dono:** regras no [catálogo de regras](Documentation/02-engenharia-de-requisitos/regras-de-negocio.md), requisitos nos requisitos, tecnologia nos [ADRs](Documentation/adr/README.md). Evite repetir conteúdo: aponte com link.
4. **Mudou uma regra?** Atualize, nesta ordem: o catálogo de regras (registrando a revisão), os requisitos, a [rastreabilidade](Documentation/02-engenharia-de-requisitos/rastreabilidade.md) e os documentos afetados (casos de uso, modelo de domínio, ADRs). Depois, o registro de alterações (Regra 1).
5. **Decisão de arquitetura nova** vira um **ADR** (ou adendo ao existente), e o [índice dos ADRs](Documentation/adr/README.md) é atualizado.
6. **Riscos e pendências** novos entram em [Riscos e pendências](Documentation/01-engenharia-de-software/riscos-e-pendencias.md).
7. Confira os **links relativos** e as **referências a IDs** depois de editar.
8. **Estilo:** texto claro e direto, sem jargão desnecessário, com tabelas para comparações.

## Ferramentas sem telemetria

Ao rodar comandos, use `DOTNET_CLI_TELEMETRY_OPTOUT=1`, `DOTNET_GENERATE_ASPNET_CERTIFICATE=false` e `NG_CLI_ANALYTICS=false`.

## Privacidade

Trate as informações do dev e do projeto como privadas. Não inclua e-mail, nome ou dados pessoais em requisições a serviços externos sem autorização explícita.
