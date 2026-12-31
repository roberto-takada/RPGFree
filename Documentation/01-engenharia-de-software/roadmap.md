# RPGFree — Roadmap

> **Validado pelo dev** (2026-11-29). Plano de entrega em **marcos**: a ordem do trabalho, o que cada marco entrega, como saber que terminou e o que pode ser cortado se o tempo apertar. Deriva do [escopo do MVP](../02-engenharia-de-requisitos/README.md) e das decisões dos [ADRs](../adr/README.md). **Não há datas**: o projeto é pessoal e sem prazo definido (as estimativas são de esforço, não de calendário).

## 1. Princípios do plano

1. **Risco primeiro.** O que pode **inviabilizar** o projeto (CRDT em .NET, editor colaborativo em Angular) é validado **antes** de construir o resto.
2. **Fatias verticais.** Cada marco entrega algo **funcionando de ponta a ponta** (servidor, banco, interface, testes, documentação), não camadas soltas.
3. **Ordem A → B → C**, com o **sistema de plugins antes da mesa**, porque fichas e rolagens vêm de plugin.
4. **Qualidade desde o primeiro dia.** CI, testes de permissão, acessibilidade e licenças valem **em todos os marcos**, não só no fim (Definição de Pronto, [Engenharia de Software](README.md), seção 6).
5. **Marcos pequenos e revisáveis.** Cada marco termina com uma **revisão**: metas do [ADR-008](../adr/ADR-008-metas-numericas.md), riscos, pendências e documentação.
6. **Cortar escopo antes de cortar qualidade.** As "alavancas de escopo" (seção 7) dizem o que sai primeiro.
7. **Documentação junto do código.** Mudou uma regra, muda o documento e o registro de alterações na mesma pull request ([CLAUDE.md](../../CLAUDE.md)).

## 2. Visão geral

```mermaid
flowchart LR
  M0[M0 Fundações] --> M1[M1 PoC CRDT e editor]
  M1 --> M2[M2 Contas e administração]
  M2 --> M3[M3 Parte A: mundos]
  M3 --> M4[M4 Parte B: campanhas]
  M4 --> M5[M5 Plugins declarativos]
  M5 --> M6[M6 Parte C: mesa]
  M5 --> M7[M7 Plugin SRD 5.1]
  M6 --> M8[M8 Endurecimento e MVP]
  M7 --> M8
  M8 --> M9[M9 Estabilização e 1.0]
```

| Marco | Nome | Entrega principal | Esforço relativo | Versão |
|---|---|---|:-:|---|
| **M0** | Fundações | Repositórios, CI, esqueleto, executável único de teste | P | n/a |
| **M1** | PoC de CRDT e editor | Decisão técnica validada (ou plano B acionado) | M | n/a |
| **M2** | Contas e administração | Wizard, login, papéis, sessões, segurança de acesso, migrações | G | 0.1 (interna) |
| **M3** | Parte A | Criador de Mundos completo, backup, histórico, colaboração | XG | 0.2 (interna) |
| **M4** | Parte B | Campanhas, permissões, visão parcial, sincronização | G | 0.3 (interna) |
| **M5** | Plugins declarativos | Sistema de plugins, avaliador de fórmulas, plugin genérico | G | 0.4 (interna) |
| **M6** | Parte C | Sessão, chat, dados, mapa, tokens, fichas, handouts | XG | 0.8 (beta) |
| **M7** | Plugin SRD 5.1 | Plugin de referência e tradução PT-BR | M | com o beta |
| **M8** | Endurecimento e MVP | Acesso pela internet, guias, auditorias, release | G | **0.9 (MVP)** |
| **M9** | Estabilização e 1.0 | API de plugins 1.0, correções, reavaliações | M | **1.0** |

**Esforço relativo:** P pequeno, M médio, G grande, XG muito grande.

### Estimativa grosseira de esforço

> **Atenção:** é uma ordem de grandeza para **planejar expectativa**, não um compromisso. Será **recalibrada após o M1**, quando houver dados reais de ritmo.

| Marco | Semanas de trabalho integral (faixa) |
|---|---|
| M0 | 2 a 3 |
| M1 | 2 a 4 |
| M2 | 5 a 8 |
| M3 | 10 a 14 |
| M4 | 8 a 12 |
| M5 | 6 a 10 |
| M6 | 14 a 20 |
| M7 | 4 a 8 |
| M8 | 6 a 10 |
| M9 | 4 a 6 |
| **Total** | **61 a 95 semanas** |

Em tempo integral e com **um só desenvolvedor**, isso equivale a cerca de **1,2 a 1,8 ano** até a 1.0, e a **1 a 1,6 ano** até o MVP. Em meio período, **dobre** o calendário. Isso confirma o risco **R-G1** ([Riscos e pendências](riscos-e-pendencias.md)) e justifica as **versões intermediárias** (seção 4) e as **alavancas de escopo** (seção 7).

## 3. Marcos

Cada marco termina com a **revisão** da seção 8. Esforço relativo na tabela da seção 2.

### M0 — Fundações
**Objetivo:** o terreno pronto para construir com qualidade desde a primeira linha.
- **Repositórios e estrutura** ([Organização dos repositórios](repositorios.md), P-02), a partir dos [rascunhos em modelos/](../modelos/README.md): ramificação `main` protegida, **CI** (build, testes, análise estática, vulnerabilidades, **licenças**, DCO), `CONTRIBUTING`, `SECURITY` (rascunho), modelos de issue e PR, cabeçalhos SPDX.
- **Esqueleto** da solução .NET e do workspace Angular (i18n PT-BR e EN, verificação de acessibilidade), com testes unitários, de integração e de ponta a ponta no CI.
- **Design system inicial** ([ADR-011](../adr/ADR-011-estilizacao-do-cliente-web.md), [identidade visual](../04-design/identidade-visual-modular.md)): tokens, tema claro e escuro, regra de lint contra cor e texto fixos, fontes livres hospedadas e teste de contraste no CI (RNF-32, RNF-33, RNF-35).
- **Executável único** "olá mundo" para Windows x64 e Linux x64, gerado pelo CI.
- **Consulta jurídica (P-13) iniciada** em paralelo, e concluída antes do Beta.

**Saída:** CI verde bloqueando merge; artefato rodando em máquinas limpas; análise de licenças sem dependência incompatível; fluxo de PR documentado. **Pendências:** P-02, P-31 (resolvida: tokens em `src/Client/ui/`), parte de P-04.

### M1 — PoC de CRDT e editor colaborativo
**Objetivo:** validar a decisão mais arriscada ([ADR-001](../adr/ADR-001-stack-e-empacotamento.md), [ADR-003](../adr/ADR-003-tempo-real-e-colaboracao.md), [ADR-009](../adr/ADR-009-framework-do-cliente-web.md)).
- Servidor .NET que **retransmite e persiste** atualizações do Yjs com **permissão por documento** (`conteudo` e `textoMestre` separados).
- **TipTap + Yjs em Angular**, com cursores e presença, e provedor próprio sobre SignalR.
- **Compactação e restauração** com YDotNet; **janela offline** (dentro e fora de 10 min, com revalidação de permissões); persistência em SQLite em lote.
- **Executável único** com cliente embutido, e **medições** com clientes simulados (latência de edição, memória, tamanho do binário, partida).

**Saída:** critérios do ADR-001 e do ADR-009 atendidos **ou gatilho do plano B acionado e registrado como adendo**; testes de convergência automatizados; medições comparadas às metas do ADR-008; licenças de YDotNet, `yrs`, SignalR, Angular e TipTap confirmadas (P-04). **Portão:** *seguir com .NET e YDotNet?*

### M2 — Contas, acesso e administração
**Objetivo:** a base de segurança e operação.
- **Setup Wizard** (uso local e rede local), login com **Argon2id**, política de senha, **atraso progressivo**, limites de taxa, sessões encerráveis, expiração do Administrador, **dispositivo compartilhado**, apelido.
- **Recuperação** por código, redefinição pelo Administrador e **comando local** de resgate.
- **Administração:** criar contas, parâmetros do sistema, **registros de segurança** com retenção.
- **Dados:** SQLite com **migrações versionadas**, **backup antes de migrar**, recusa de iniciar com esquema mais novo.
- **Modos de escuta** e **linha de base de segurança**; infraestrutura de **i18n**; componentes acessíveis; **tema claro e escuro** e **navegação por papel** (RF-115, RF-116).

**Saída:** fluxos de ponta a ponta 1 e 2 verdes; testes de segurança de autenticação, limites e cabeçalhos; **Joãozinho conclui o Wizard sem ajuda**; acessibilidade sem violações graves; teste de **migração** com restauração. **Versão 0.1 (interna).**

### M3 — Parte A: Criador de Mundos
**Objetivo:** criar e organizar o mundo, com colaboração em tempo real.
- **3a (núcleo):** mundos, entidades com **Conteúdo** e **Texto do mestre**, editor rich text com **cache local**, **vínculos**, **pastas e tags**, **busca** com índices separados, **histórico** e **snapshots**, **edição colaborativa** com cursores e reconexão.
- **3b (portabilidade):** **calendário customizado**, **linha do tempo**, **árvores genealógicas**, **mídia** otimizada no servidor, **baixar e importar** `.zip` com snapshots antes e depois, **retenção** e poda, **backup automático** (Should).

**Saída:** fluxos 3, 5 e 6 verdes; **Texto do mestre** isolado em API, busca, vínculos e histórico (RNF-23); convergência e compactação com mundos de até 5.000 entidades; metas de interface e busca no mínimo ou melhor; **editor validado com Helena e Dona Lúcia**; revisão de metas do "fim da Parte A". **Versão 0.2 (interna).**

### M4 — Parte B: Campanhas e permissões
**Objetivo:** publicar e entregar aos jogadores **só o que o Mestre liberou**.
- **Publicar** como snapshot independente (copy-on-write), várias campanhas por mundo; **participantes, vários Mestres**, último Mestre protegido; o **Mestre cria contas** de jogadores.
- **Permissões** por entidade, **"ver como jogador"**, **visão parcial** em API, busca, vínculos, histórico e eventos.
- **Painel da campanha do Mestre** (UC-37, RF-119).
- **Sincronização mundo → campanha por entidade** (Should), **reconexão** com revalidação, **vários personagens por jogador**, **exclusão de conta** com anonimização e transferência de campanhas.

**Saída:** fluxo 4 verde; **suíte de autorização completa** (papéis × canais × dados), incluindo **revogação em tempo real**; testes com 3 jogadores e 1 espectador simulados; importação de **campanha**; revisão de metas do "fim da Parte B". **Versão 0.3 (interna).**

### M5 — Plugins declarativos
**Objetivo:** núcleo **agnóstico de sistema**; fichas e rolagens vêm de plugins.
- **API de plugins 0.x** (P-05): manifesto JSON, esquemas, catálogo de componentes, linguagem de expressões, gramática de rolagens, JSON Schema publicado.
- **Host de plugins:** instalação por pasta, validação, **autorização do Administrador** com hash, **ativação por campanha**, dados ocultos ao desativar; **visibilidade por campo**; **Texto do mestre** obrigatório nos tipos de plugin.
- **Avaliador de fórmulas em C# e TypeScript** com testes de conformidade; **validador de plugins** e **tela de licenças e atribuições**.
- **Plugin genérico original** (repositório próprio) e fixtures de teste no núcleo.

**Saída:** o plugin genérico define fichas, tipos e rolagens de ponta a ponta sem código específico no núcleo; fluxo 8 verde; conformidade idêntica em C# e TypeScript; testes de que o plugin **não acessa** o Texto do mestre nem dados não declarados (RNF-06); API 0.x documentada. **Versão 0.4 (interna).**

### M6 — Parte C: Mesa de jogo (MVP parcial)
**Objetivo:** jogar, com **desempenho** como critério.
- **6a (sessão e comunicação):** **sessão agendada**, **salas**, **chat com dois canais**, moderação dos espectadores, **presença** (inclusive ocultar espectadores), **rolagens** públicas e **secretas**, **armazenamento frio** do histórico.
- **6b (mapa e fichas):** **PoC do PixiJS** no início ([ADR-010](../adr/ADR-010-biblioteca-do-mapa.md)), **mapas** e **estados de tokens**, **tokens** (mover, ocultar, controlar), **previsão otimista**, **camada acessível**, **imagens reduzidas** e **pré-carga**, **handouts**, **fichas** na mesa, **barra da sessão** com "Sair da mesa" (RF-117) e telas de **ficha e chat para celular** (RNF-34).

**Saída:** fluxo 7 verde; **cargas C1 a C4** no mínimo ou melhor em máquina de referência fixa; **orçamento de rede** respeitado; mapa a **60 quadros/s com 100 tokens** (mínimo 30); camada acessível validada com **Helena**; **nenhum vazamento** por eventos (tokens ocultos, rolagens secretas, canais); adendo ao ADR-010. **Portão (início da 6b):** *PixiJS ou Konva?* **Versão 0.8 (beta, com o M7).**

### M7 — Plugin de referência: D&D SRD 5.1
**Objetivo:** algo **jogável** na primeira execução e um **exemplo real**. Pode andar **em paralelo ao M6**, depois do M5.
- Plugin **SRD 5.1** em repositório próprio (fichas, regras de dados, magias, itens, monstros), em **CC BY 4.0**, com **atribuição exata** e alterações no manifesto; **tradução PT-BR** do texto oficial; **cópia datada** do SRD e da licença.

**Saída:** um grupo de teste cria personagens, rola dados e joga um combate em PT-BR e EN; validador sem erros; revisão de conteúdo **sem marca nem conteúdo reservado**. A **publicação** depende da consulta jurídica (P-13).

### M8 — Endurecimento e lançamento do MVP
**Objetivo:** transformar o beta em um MVP **seguro, acessível e documentado**.
- **Acesso pela internet:** guias de **portas** e de **VPS**, **modo público** explícito, **HTTPS**, painel do Administrador só na rede local, alertas e **testes de segurança** do modo exposto.
- **Documentação do usuário:** guias, **ajuda contextual** (Should), **atualização manual guiada** e verificação de checksum e assinatura.
- **Auditorias:** acessibilidade **WCAG 2.2 AA** completa, **usabilidade** com leigos, revisão de segurança, simulação de falhas (backup, restauração, migração, queda).
- **Release** assinado (P-28), **consulta jurídica concluída**, política de marca, `SECURITY.md`, modelo de política de privacidade, tela de licenças completa; ajuste de desempenho e **congelamento das metas**.

**Saída:** **8 fluxos** verdes e cobertura de 70% geral e 90% nos módulos críticos; **Definição de Pronto** cumprida; zero violações graves de acessibilidade e nenhuma falha de segurança alta conhecida; consulta jurídica incorporada; instalação testada em máquinas limpas sem privilégios; metas congeladas. **Versão 0.9 (MVP).**

### M9 — Estabilização e 1.0
Correção de defeitos, **congelamento da API de plugins 1.0**, **reavaliação do renderizador sem WebGL** (P-20), revisão dos ADRs, riscos e metas, e planejamento do pós-MVP. **Saída:** uso real estável, sem defeitos críticos, API congelada. **Versão 1.0.**

## 4. Versões e lançamentos

| Versão | Marco | Público | O que dá para fazer |
|---|---|---|---|
| **0.1** | M2 | Interna | Instalar, criar Administrador e contas |
| **0.2** | M3 | **Interna** (testes e outros devs) | Criar e organizar mundos, colaborar, fazer backup |
| **0.3** | M4 | **Interna** (testes e outros devs) | Publicar campanhas e dar visão parcial aos jogadores |
| **0.4** | M5 | **Interna** (testes e outros devs) | Plugins declarativos e plugin genérico |
| **0.8** | M6 e M7 | **Beta** | Jogar uma sessão completa com o SRD 5.1 |
| **0.9** | M8 | **MVP** | Versão segura, acessível e documentada |
| **1.0** | M9 | Estável | API de plugins congelada |

- **Só o Beta (0.8) e o MVP (0.9) são lançamentos públicos** (decisão do dev). As versões 0.1 a 0.4 são **internas**: servem para testes e para **outros desenvolvedores** convidados.
- Os lançamentos públicos só saem **depois do mínimo jurídico**: cabeçalhos de licença, `SECURITY.md` e política de privacidade. O plugin SRD só é publicado **depois da consulta jurídica** (P-13).
- **Versionamento:** semântico. Antes da 1.0, mudanças incompatíveis podem ocorrer entre versões **0.x**, **sempre com migração de dados** e backup automático.

## 5. Depois do MVP (trilhas)

Sem datas. Ordem **sugerida**, a rever com o feedback:

| Trilha | Conteúdo |
|---|---|
| **Mesa mais rica** | Neblina de guerra e áreas ocultas (RF-99), mosaicos de imagem, régua, grade hexagonal, linha de visão |
| **Atualização no aplicativo** | Verificação opt-in, "Desejo Atualizar", mecanismo de atualização, assinatura do Windows (RF-81 a RF-84) |
| **Plugins com script** | Camada 2, com JavaScript (inclinação) ou WebAssembly, modo desenvolvedor (RF-75) |
| **Acesso facilitado** | Wizard configurando acesso pela internet, túnel ou rede em malha (RF-07, ADR-006) |
| **Comunidade** | Convites, conta de convidado, catálogo de plugins, importação de outras ferramentas, idiomas adicionais |
| **Plataformas e escala** | Linux ARM64, macOS, serviço do sistema, PostgreSQL, criptografia em repouso |
| **Imagens** | Compressão no cliente (RF-102) |
| **Aparência** (fim do roadmap) | Estilo, navegação e cores escolhidos pelo usuário (RF-120), landing page externa (RF-121), fonte para dislexia (P-29), tema acompanhando outros sistemas (RN-127) |

## 6. Mapa de requisitos por marco

Todo requisito funcional tem um marco. Os **complementos** de um requisito em outro marco estão descritos nos marcos.

| Marco | Requisitos funcionais | Qtd. |
|---|---|:-:|
| **M2** | RF-01 a RF-05, RF-10, RF-11, RF-13 a RF-21, RF-25, RF-26, RF-85, RF-113, RF-115, RF-116 | 22 |
| **M3** | RF-30 a RF-42, RF-50 a RF-54, RF-57, RF-106 a RF-109, RF-118 | 24 |
| **M4** | RF-12, RF-24, RF-55, RF-56, RF-60 a RF-64, RF-66 a RF-69, RF-103, RF-104, RF-119 | 16 |
| **M5** | RF-43, RF-70 a RF-74, RF-100, RF-101, RF-114 | 9 |
| **M6** | RF-65, RF-90 a RF-98, RF-105, RF-110, RF-117 | 13 |
| **M8** | RF-06, RF-08, RF-80, RF-111, RF-112 | 5 |
| **Pós** | RF-07, RF-22, RF-23, RF-75, RF-81 a RF-84, RF-99, RF-102, RF-120, RF-121 | 12 |

*(M0, M1 e M7 não entregam requisitos novos: preparam a base, validam a arquitetura e dão conteúdo ao plugin de referência.)* Os requisitos não funcionais **atravessam todos os marcos** e são verificados na **Definição de Pronto**.

### Fluxos de ponta a ponta por marco

| Fluxo (ADR-008, seção 7.1) | Entra em |
|---|---|
| 1. Setup Wizard até o primeiro mundo | M2 (Wizard), completo no M3 |
| 2. Login, troca de senha e recuperação | M2 |
| 3. Criar mundo, entidade, vínculo e árvore | M3 |
| 4. Publicar, permitir e "ver como jogador" | M4 |
| 5. Edição colaborativa com queda e reconexão | M1 (PoC), produto no M3 |
| 6. Baixar e importar backup | M3 |
| 7. Sessão de mesa: chat, rolagem e token | M6 |
| 8. Ativar e desativar plugin | M5 |

## 7. Alavancas de escopo

Se o ritmo ficar abaixo do esperado, **estas são as primeiras coisas a adiar**, da menos para a mais dolorosa. Elas **não afetam** a segurança nem a acessibilidade.

| Ordem | Candidato a adiar | Efeito |
|:-:|---|---|
| 1 | **Ajuda contextual** (RF-08, Should) | O Wizard e os guias continuam. |
| 2 | **Backup automático** (RF-109, Should) | Fica o backup manual e os de migração. |
| 3 | **Sincronização mundo → campanha** (RF-66, Should) | O Mestre republica a campanha, se preciso. |
| 4 | **Handouts** (RF-98) | O Mestre usa um serviço externo de imagens. *(foram elevados a Must por decisão do dev: adiar exige nova decisão)* |
| 5 | **Árvores genealógicas** (RF-36) | O Mestre usa vínculos e texto. *(Must por decisão do dev)* |
| 6 | **Calendário customizado** (RF-38) | Calendário simples no começo. *(Must por decisão do dev)* |

**Não são candidatos a corte:** o isolamento do Texto do mestre, a visão parcial, a colaboração em tempo real, os testes de permissão, a acessibilidade e o plugin de referência. São o **coração** do produto e dos requisitos.

## 8. Revisão de marco

Ao final de cada marco: checar os **critérios de saída** e a **Definição de Pronto**; **revisar as metas** do [ADR-008](../adr/ADR-008-metas-numericas.md) nos marcos indicados; **revisar riscos e pendências**; registrar **adendos** nos ADRs afetados e atualizar a [rastreabilidade](../02-engenharia-de-requisitos/rastreabilidade.md); **recalibrar a estimativa** e escrever uma retrospectiva curta.

**Portões de decisão:** fim do **M1** (stack e CRDT), início da **6b** (PixiJS ou Konva), **M8** (consulta jurídica, assinatura e congelamento de metas) e **M9** (API de plugins 1.0).

## 9. Pendências por marco

| Marco | Pendências resolvidas |
|---|---|
| M0 | P-02 (resolvida), P-13 (iniciada), P-31 (resolvida) |
| M1 | P-03, P-04, P-12 |
| M5 | P-05 |
| M6 | P-07, P-08, P-11 |
| M7 | P-06 |
| M8 | P-09, P-10, P-13 (concluída antes do Beta), P-14, P-15, P-16, P-17, P-28 (assinatura, retomar antes do Beta) |
| M9 | P-20 |
| Pós-MVP | P-18, P-19, P-21 a P-27, P-29, P-30 |

## 10. Riscos do plano

Os riscos do plano (escopo grande para um só desenvolvedor, PoC reprovar o CRDT, Parte C mais difícil, atraso da consulta jurídica, dependência de uma pessoa) estão em [Riscos e pendências](riscos-e-pendencias.md) (R-G1, R-G2, R-A1, R-MP1, P-13).

## 11. Próximos passos

1. Executar o plano do **M0** da [organização dos repositórios](repositorios.md) (P-02, validada).
2. **Iniciar a consulta jurídica** (P-13), em paralelo.
3. Começar o **M0**.
