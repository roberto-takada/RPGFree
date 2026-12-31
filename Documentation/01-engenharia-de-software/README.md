# RPGFree — Engenharia de Software

> **Versão consolidada 1.0** (2026-11-29). Visão do produto, escopo, arquitetura em alto nível, práticas de engenharia e plano de entrega. As decisões técnicas detalhadas estão nos [ADRs](../adr/README.md). O que o sistema deve fazer está na [Engenharia de Requisitos](../02-engenharia-de-requisitos/README.md).

## 1. Visão

O **RPGFree** é um ecossistema **open source** (GNU GPL v3 ou posterior), **gratuito** e **self-hosted** para **RPG de mesa**, extensível por **plugins da comunidade** e **agnóstico de sistema de regras**. Ele cobre o ciclo completo de uma campanha, da ideia à mesa de jogo online:

> **Mundo (A)** → publicar → **Campanha (B)** → sessão agendada → **Mesa (C)**

| Parte | Nome | O que faz |
|---|---|---|
| **A** | Criador de Mundos | O Mestre cria personagens, locais, itens, bestiário, calendário, linha do tempo e árvores genealógicas, ligados por vínculos digitados (`tipo:nomecurto`). |
| **B** | Gestor de Campanhas | O mundo é publicado como campanha (snapshot independente), com jogadores e **visão parcial** controlada pelo Mestre. |
| **C** | Mesa de RPG | Mesa online em tempo real: chat, rolagem de dados, mapa de combate com tokens, handouts e fichas. **Foco em desempenho.** |

**Diferencial pretendido:** não é um conceito original. A proposta é ser uma opção **livre, simples de hospedar por leigos, segura por padrão e rápida na mesa**, com **colaboração em tempo real** na criação do mundo.

### Quem usa
Mestre, Jogador, Espectador e Administrador, representados pelas [personas](../02-engenharia-de-requisitos/personas.md) Marina (público principal, leiga ou semi-leiga), Caio, Dona Lúcia, Rafael, Bruno, Helena (acessibilidade) e Joãozinho (guia passo a passo).

## 2. Princípios

1. **Simplicidade para o leigo primeiro.** Instalação por usuário, Setup Wizard, padrões seguros, linguagem sem jargão (RN-45, RN-89, RN-112).
2. **Segurança por padrão.** O servidor filtra tudo por papel e permissão, inclusive no tempo real. O **Texto do mestre** nunca sai do servidor para quem não é Mestre (RN-14, RN-30, RN-53).
3. **Seus dados são seus.** Dados locais, sem telemetria, backups portáveis e versionados (RN-23, RN-69, RN-10).
4. **Acessibilidade e privacidade desde o início.** WCAG 2.2 AA e LGPD no MVP (RN-25, RN-46).
5. **Núcleo agnóstico, sistemas por plugin.** O núcleo não conhece regras de nenhum jogo (RN-21).
6. **Desempenho onde importa.** A mesa tem metas numéricas e testes de carga (RN-20, ADR-008).
7. **Fazer só o que parece necessário agora.** Decisões grandes (PostgreSQL, script em plugins, atualização no aplicativo, acesso pela internet no Wizard) ficam para depois do MVP, com os ganchos preparados.
8. **Decisões registradas.** Toda decisão de arquitetura tem ADR, e toda regra tem número (RN).

## 3. Escopo

### 3.1 MVP
- **Parte A** completa: mundos, entidades (com Conteúdo e Texto do mestre), vínculos, árvores genealógicas, linha do tempo, calendário customizado, pastas e tags, histórico de versões, snapshots, edição **colaborativa em tempo real**.
- **Parte B** completa: publicar como snapshot, participantes, permissões por entidade, "ver como jogador", visão parcial, sincronização do mundo para a campanha por entidade.
- **Parte C parcial:** sessão agendada, chat com dois canais, rolagem de dados (inclusive secretas), mapa de combate com tokens, fichas de personagens e NPCs, handouts.
- **Sistema:** login e papéis, código de recuperação, sessões encerráveis, backup e importação, Setup Wizard, plugins declarativos com plugin de referência (D&D SRD 5.1), atualização manual guiada, acesso local, por portas guiadas ou por VPS, PT-BR e EN, testes automatizados e CI.

### 3.2 Depois do MVP
Atualização dentro do aplicativo, script em plugins, acesso pela internet configurado pelo Wizard, neblina de guerra, grade hexagonal, mosaicos, PostgreSQL, Linux ARM64 e macOS, catálogo de plugins. Lista completa em [Riscos e pendências](riscos-e-pendencias.md).

### 3.3 Ordem de desenvolvimento
**PoC de CRDT** → **Parte A** → **Parte B** → **Parte C**, com o **sistema de plugins** pronto antes ou junto da Parte C. O MVP só é entregue quando as três partes têm sua versão mínima. O detalhamento em marcos está no [Roadmap](roadmap.md).

## 4. Arquitetura

### 4.1 Visão geral

```mermaid
flowchart TB
  subgraph Cliente["Cliente web (Angular + TypeScript)"]
    UI[Interface e acessibilidade]
    ED[Editor TipTap + Yjs]
    MAP[Mapa PixiJS + núcleo TS]
    PLG[Renderizador de fichas e avaliador de fórmulas]
  end
  subgraph Servidor["Servidor (C# / .NET), executável único"]
    API[API HTTP e autenticação]
    HUB[SignalR: salas, comandos e eventos]
    CRDT[Relé de documentos Yjs, YDotNet]
    AUTH[Autorização por papel e permissão]
    PH[Host de plugins declarativos]
    JOBS[Compactação, retenção, backup, migração]
  end
  subgraph Dados["Pasta de dados do usuário"]
    DB[(SQLite, modo WAL)]
    MED[Mídia por hash]
    COLD[Armazenamento frio]
    PLUG[Pasta de plugins]
    BK[Backups]
  end
  Cliente <-->|HTTP + SignalR| Servidor
  Servidor --> DB
  Servidor --> MED
  Servidor --> COLD
  PH --> PLUG
  JOBS --> BK
```

### 4.2 Decisões de arquitetura

| ADR | Tema | Decisão |
|---|---|---|
| [001](../adr/ADR-001-stack-e-empacotamento.md) | Stack | **C# / .NET** no servidor, **YDotNet** para o CRDT, executável único para Windows e Linux. Plano B: implementação híbrida do CRDT. |
| [002](../adr/ADR-002-modelo-de-dados-e-armazenamento.md) | Dados | **SQLite** único (modo WAL), **versões imutáveis** com copy-on-write, mídia por hash, armazenamento frio comprimido. PostgreSQL como evolução. |
| [003](../adr/ADR-003-tempo-real-e-colaboracao.md) | Tempo real | **SignalR** (MessagePack), **Yjs** com servidor como relé autorizado por documento, servidor autoritativo no jogo. Plano B: dois canais. |
| [004](../adr/ADR-004-plugins-e-sandbox.md) | Plugins | **Declarativos** no MVP (manifesto JSON, esquemas, fórmulas, componentes). Script pós-MVP, com inclinação para JavaScript. |
| [005](../adr/ADR-005-atualizador.md) | Atualização | **Manual guiada** no MVP, instalação por usuário, reversão automática. Atualização no aplicativo depois. |
| [006](../adr/ADR-006-acesso-a-internet.md) | Acesso | **Modo local**, **portas guiadas** e **VPS**, com HTTPS tentado quando exposto e linha de base de segurança. |
| [007](../adr/ADR-007-licenciamento-do-plugin-de-referencia.md) | Licenças | **SRD 5.1 sob CC BY 4.0**, plugins em **repositórios separados**, núcleo GPL-3.0-or-later, DCO. |
| [008](../adr/ADR-008-metas-numericas.md) | Metas | Perfis de referência, metas em três níveis, retenção e segurança numéricas. |
| [009](../adr/ADR-009-framework-do-cliente-web.md) | Cliente | **Angular + TypeScript**, com editor e mapa fora do ciclo do framework. |
| [010](../adr/ADR-010-biblioteca-do-mapa.md) | Mapa | **PixiJS** com PoC, núcleo em TypeScript puro, camada acessível. Plano B: Konva. |
| [011](../adr/ADR-011-estilizacao-do-cliente-web.md) | Estilização | **Tailwind** com tokens de design (variáveis CSS), Angular CDK e componentes próprios, contraste e textos verificados no CI. |
| [012](../adr/ADR-012-ferramentas-e-convencoes.md) | Ferramentas e convenções | **.NET 10**, Node 26, xUnit v3, Vitest e Playwright, Minimal APIs com OpenAPI, código em inglês |

### 4.3 Decisões transversais
- **Isolamento do Texto do mestre:** é um documento separado, com permissão própria. Não existe "versão filtrada" dele (RN-29, RN-30).
- **Servidor autoritativo:** posição de tokens e resultado de rolagens são decididos no servidor. O cliente prevê e reconcilia (RN-73).
- **Snapshot por publicação:** a campanha aponta para as mesmas versões imutáveis do mundo e só ganha versões próprias ao editar (RN-12).
- **Um processo, sem infraestrutura externa:** salas em memória, estado persistido em lote, sem *backplane* no MVP.
- **Sem telemetria:** as medições vêm de testes e de métricas locais mostradas ao Administrador (RN-69).

## 5. Engenharia e qualidade

### 5.1 Testes automatizados (RNF-21 a RNF-27)
| Camada | O que cobre |
|---|---|
| **Unitários** | Núcleo do mapa, avaliador de fórmulas, regras de domínio. Núcleos em TypeScript puro e módulos C# isolados. |
| **Integração** | API, banco, permissões por papel, migrações, importação e exportação. |
| **Ponta a ponta** | Oito fluxos críticos no navegador (ADR-008, seção 7.1). |
| **Segurança de permissões** | Texto do mestre nunca chega a não-mestres por nenhum canal. Falha **bloqueia o merge** (RNF-23). |
| **Acessibilidade** | Verificação automática no CI e revisão manual com Helena e Dona Lúcia (RNF-24). |
| **Carga e latência** | Cenários C1 a C4 do ADR-008, em máquina de referência fixa, periodicamente. |
| **Convergência do CRDT** | Clientes simulados com queda e reconexão, e compactação. |
| **Conformidade do avaliador de fórmulas** | Mesmos vetores de teste em C# e em TypeScript. |

**Cobertura mínima:** 70% geral e 90% nos módulos críticos (autorização, CRDT e compactação, importação, migrações, avaliador de fórmulas, autenticação).

### 5.2 Fluxo de trabalho no GitHub (RNF-22, RNF-29)
1. A ramificação principal é **protegida**. Todo trabalho entra por **pull request**, mesmo com um desenvolvedor.
2. O CI roda **build, testes, análise estática, vulnerabilidades e licenças** em cada commit e pull request. **CI verde** é obrigatório para o merge. Alvo de duração: até 15 minutos.
3. **Commits descritivos** e histórico limpo. Contribuições com **DCO** (`Signed-off-by`).
4. Pull requests que alteram regras ou requisitos **citam os IDs** (RN, RF, RNF, UC) e atualizam a [rastreabilidade](../02-engenharia-de-requisitos/rastreabilidade.md).
5. Rotina noturna: carga, acessibilidade ampla, migração entre versões e licenças.

### 5.3 Releases e entrega (RNF-28)
- O CI gera, **assina** e publica os executáveis (Windows x64 e Linux x64) no **GitHub Releases**, com `SHA256SUMS` e changelog.
- Instalação **por usuário**, sem privilégios de administrador. A pasta de dados fica separada do programa.
- Atualização **manual guiada** no MVP, com backup, migração versionada e **reversão automática** em falha (RN-68).

### 5.4 Licenças e dependências
- Núcleo: **GPL-3.0-or-later**, com cabeçalho SPDX em todos os arquivos.
- Dependências **só com licenças compatíveis** com a GPLv3 e **sem recursos pagos**. Verificação automática no CI.
- Esquemas JSON da API de plugins sob licença **permissiva**.
- **Plugins** (SRD 5.1, genérico) em **repositórios separados**, cada um com licença, atribuição e manifesto validado.

### 5.5 Documentação como código
- Todos os documentos ficam em `Documentation/`, em Markdown, versionados junto do código.
- **Mudou uma regra, mude o documento** na mesma pull request.
- Decisões de arquitetura novas viram **ADR**. Números de RN, RF, RNF e UC **nunca são reaproveitados**.

## 6. Definição de Pronto

Um item só é considerado **pronto** quando:

1. Tem **regra e requisito de origem** (ou é correção de defeito).
2. Tem **testes automatizados** das camadas aplicáveis, com o CI verde e a cobertura mínima respeitada.
3. **Permissões testadas**: nenhum papel acessa o que não deve, incluindo eventos de tempo real.
4. **Acessibilidade verificada** (automática e, nas telas novas, manual com teclado e leitor de tela).
5. **PT-BR e EN** completos nos textos novos.
6. Metas de desempenho aplicáveis **no nível mínimo ou melhor** (ADR-008).
7. **Licenças e atribuições** em dia, sem dependência incompatível.
8. **Documentação** atualizada (regra, requisito, caso de uso, ADR e ajuda contextual, conforme o caso).
9. Revisado por **pull request**.

## 7. Marcos técnicos já definidos

| Marco | O que valida |
|---|---|
| **PoC de CRDT** | Servidor .NET com YDotNet, TipTap + Yjs em Angular, permissão por documento, compactação, executável único, latência (ADR-001, ADR-003, ADR-009). |
| **Fim da Parte A** | Revisão das metas de interface, busca e tamanho de documento (ADR-008). |
| **Fim da Parte B** | Revisão da sincronização por entidade, permissões em escala e retenção. |
| **Início da Parte C** | PoC do mapa com PixiJS e Konva como plano B (ADR-010). |
| **Meio da Parte C** | Latência do mapa, chat e rolagens, orçamento de rede, cargas C1 a C4. |
| **Antes do MVP** | **Congelar as metas**, consulta jurídica concluída, política de marca e `SECURITY.md`. |

O plano de entrega detalhado está no [Roadmap](roadmap.md). A [organização dos repositórios](repositorios.md) (pendência P-02) está validada (repositório na conta pessoal e assinatura de releases adiada).

## 8. Riscos
O painel de riscos e pendências está em [Riscos e pendências](riscos-e-pendencias.md). Os maiores são o **tamanho do MVP com um só desenvolvedor**, o **CRDT em .NET**, o **vazamento por eventos de tempo real** e a **exposição do servidor à internet**.
