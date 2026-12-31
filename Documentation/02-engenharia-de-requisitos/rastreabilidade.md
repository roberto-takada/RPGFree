# RPGFree — Rastreabilidade

> **Versão consolidada 1.0** (2026-11-29). Liga **regras de negócio**, **requisitos**, **casos de uso** e **decisões de arquitetura**, para saber o que cada decisão afeta. A tabela RN → requisitos é **gerada a partir das colunas RN** dos requisitos. Se um requisito mudar, atualize esta tabela.

## 1. Regras de negócio → requisitos

Regras sem requisito próprio ficam marcadas, para que **nada seja esquecido** nem implementado sem regra.

| Regra | Categoria | Requisitos |
|---|---|---|
| RN-1 | Contas, papéis e acesso | RF-10 |
| RN-2 | Contas, papéis e acesso | RF-11 |
| RN-3 | Contas, papéis e acesso | RF-11 |
| RN-4 | Parte A: mundos e conteúdo | RF-30, RF-31, RF-36, RF-37 |
| RN-5 | Parte A: mundos e conteúdo | RF-33, RF-34, RNF-10, RNF-11 |
| RN-6 | Parte A: mundos e conteúdo | RF-31 |
| RN-7 | Parte A: mundos e conteúdo | RF-35 |
| RN-8 | Parte A: mundos e conteúdo | RF-35 |
| RN-9 | Backup, importação e publicação | RF-56 |
| RN-10 | Backup, importação e publicação | RF-50 |
| RN-11 | Backup, importação e publicação | RF-55 |
| RN-12 | Backup, importação e publicação | RF-55 |
| RN-13 | Parte B: campanhas e permissões | RF-60 |
| RN-14 | Parte B: campanhas e permissões | RF-61, RF-69, RNF-03 |
| RN-15 | Parte B: campanhas e permissões | RF-62, RF-69 |
| RN-16 | Parte B: campanhas e permissões | RF-65 |
| RN-17 | Colaboração e tempo real | RF-41 |
| RN-18 | Parte C: mesa de jogo | RF-90 |
| RN-19 | Parte C: mesa de jogo | RF-91, RF-94, RF-95, RF-96, RF-98, RF-99 |
| RN-20 | Visão, escopo e princípios | RNF-09, RNF-19 |
| RN-21 | Plugins | RF-43, RF-72, RF-94, RF-96, RNF-17 |
| RN-22 | Plugins | RNF-06 |
| RN-23 | Visão, escopo e princípios | RNF-20 |
| RN-24 | Visão, escopo e princípios | RNF-13, RNF-31 |
| RN-25 | Qualidade, privacidade e acessibilidade | RNF-08 |
| RN-26 | Visão, escopo e princípios | RNF-16 |
| RN-27 | Visão, escopo e princípios | *Fora de escopo (sem marketplace por ora)* |
| RN-28 | Visão, escopo e princípios | *Fora de escopo (IA, futuro)* |
| RN-29 | Parte A: mundos e conteúdo | RF-32 |
| RN-30 | Parte B: campanhas e permissões | RF-63, RNF-03 |
| RN-31 | Parte B: campanhas e permissões | RF-62 |
| RN-32 | Parte A: mundos e conteúdo | RF-38 |
| RN-33 | Contas, papéis e acesso | RF-12, RF-22 |
| RN-34 | Contas, papéis e acesso | RF-14 |
| RN-35 | Contas, papéis e acesso | RF-14 |
| RN-36 | Contas, papéis e acesso | RF-14, RNF-04 |
| RN-37 | Contas, papéis e acesso | RF-16 |
| RN-38 | Backup, importação e publicação | RF-51 |
| RN-39 | Backup, importação e publicação | RF-52 |
| RN-40 | Backup, importação e publicação | RF-53, RNF-11 |
| RN-41 | Parte A: mundos e conteúdo | RF-39 |
| RN-42 | Parte A: mundos e conteúdo | RF-40 |
| RN-43 | Parte B: campanhas e permissões | RF-64 |
| RN-44 | Plugins | RF-74, RNF-06 |
| RN-45 | Instalação, acesso e rede | RF-01, RNF-14 |
| RN-46 | Qualidade, privacidade e acessibilidade | RF-97, RNF-01, RNF-02 |
| RN-47 | Contas, papéis e acesso | RF-11, RF-13, RNF-18 |
| RN-48 | Contas, papéis e acesso | RF-03, RF-14 |
| RN-49 | Contas, papéis e acesso | RF-15 |
| RN-50 | Backup, importação e publicação | RF-50, RF-51, RF-54, RNF-12 |
| RN-51 | Backup, importação e publicação | RF-57 |
| RN-52 | Colaboração e tempo real | RF-95 |
| RN-53 | Colaboração e tempo real | RF-61, RNF-03 |
| RN-54 | Colaboração e tempo real | RF-63 |
| RN-55 | Parte B: campanhas e permissões | RF-67 |
| RN-56 | Parte B: campanhas e permissões | RF-66 |
| RN-57 | Plugins | RF-70 |
| RN-58 | Plugins | RF-71 |
| RN-59 | Plugins | RF-73 |
| RN-60 | Atualizações | RF-81 |
| RN-61 | Atualizações | RF-80 |
| RN-62 | Atualizações | RF-81 |
| RN-63 | Atualizações | RF-81 |
| RN-64 | Atualizações | RF-82 |
| RN-65 | Atualizações | RF-84 |
| RN-66 | Atualizações | RF-83, RNF-07 |
| RN-67 | Atualizações | RF-83, RNF-07 |
| RN-68 | Atualizações | RF-80, RF-82, RF-83, RNF-11, RNF-12 |
| RN-69 | Atualizações | RNF-08, RNF-20 |
| RN-70 | Atualizações | RNF-28 |
| RN-71 | Colaboração e tempo real | RF-41 |
| RN-72 | Colaboração e tempo real | RF-42 |
| RN-73 | Colaboração e tempo real | RF-95 |
| RN-74 | Colaboração e tempo real | RF-68, RF-85 |
| RN-75 | Colaboração e tempo real | RF-68 |
| RN-76 | Colaboração e tempo real | RF-68 |
| RN-77 | Parte A: mundos e conteúdo | RF-39 |
| RN-78 | Parte B: campanhas e permissões | RF-66 |
| RN-79 | Parte B: campanhas e permissões | RF-66 |
| RN-80 | Contas, papéis e acesso | RF-17 |
| RN-81 | Contas, papéis e acesso | RF-21, RF-85 |
| RN-82 | Contas, papéis e acesso | RF-21 |
| RN-83 | Contas, papéis e acesso | RF-18 |
| RN-84 | Contas, papéis e acesso | RF-19, RNF-05 |
| RN-85 | Contas, papéis e acesso | RF-20 |
| RN-86 | Contas, papéis e acesso | RF-20 |
| RN-87 | Parte C: mesa de jogo | RF-65, RF-91, RF-92 |
| RN-88 | Plugins | RF-75, RNF-17 |
| RN-89 | Instalação, acesso e rede | RF-02, RF-03, RF-05, RNF-02 |
| RN-90 | Parte C: mesa de jogo | RF-93 |
| RN-91 | Visão, escopo e princípios | *Fora do MVP (importação de outras ferramentas)* |
| RN-92 | Contas, papéis e acesso | RF-23 |
| RN-93 | Instalação, acesso e rede | RF-08 |
| RN-94 | Instalação, acesso e rede | RF-07 |
| RN-95 | Instalação, acesso e rede | RF-04 |
| RN-96 | Parte C: mesa de jogo | RF-93 |
| RN-97 | Instalação, acesso e rede | RF-06 |
| RN-98 | Contas, papéis e acesso | RF-24 |
| RN-99 | Contas, papéis e acesso | RF-24 |
| RN-100 | Contas, papéis e acesso | RF-25 |
| RN-101 | Parte A: mundos e conteúdo | RF-103 |
| RN-102 | Parte B: campanhas e permissões | RF-104 |
| RN-103 | Parte C: mesa de jogo | RF-105 |
| RN-104 | Parte A: mundos e conteúdo | RF-106 |
| RN-105 | Parte B: campanhas e permissões | RF-103 |
| RN-106 | Parte C: mesa de jogo | RF-105 |
| RN-107 | Parte A: mundos e conteúdo | RF-107 |
| RN-108 | Parte A: mundos e conteúdo | RF-108 |
| RN-109 | Backup, importação e publicação | RF-109 |
| RN-110 | Colaboração e tempo real | RF-110 |
| RN-111 | Parte B: campanhas e permissões | RF-114 |
| RN-112 | Instalação, acesso e rede | RF-01, RF-80 |
| RN-113 | Instalação, acesso e rede | RF-01 |
| RN-114 | Instalação, acesso e rede | RF-06 |
| RN-115 | Qualidade, privacidade e acessibilidade | RF-113 |
| RN-116 | Instalação, acesso e rede | RF-111 |
| RN-117 | Instalação, acesso e rede | RF-112 |
| RN-118 | Plugins | RF-100, RF-101 |
| RN-119 | Plugins | RF-100 |
| RN-120 | Contas, papéis e acesso | RF-26 |
| RN-121 | Parte C: mesa de jogo | RF-102, RNF-30 |
| RN-122 | Parte C: mesa de jogo | RF-97 |
| RN-123 | Parte C: mesa de jogo | RNF-30 |
| RN-124 | Visão, escopo e princípios | RNF-15 |
| RN-125 | Visão, escopo e princípios | RNF-16 |
| RN-126 | Qualidade, privacidade e acessibilidade | RF-120, RNF-32, RNF-33 |
| RN-127 | Qualidade, privacidade e acessibilidade | RF-115 |
| RN-128 | Contas, papéis e acesso | RF-116, RF-117 |
| RN-129 | Instalação, acesso e rede | RF-121 |
| RN-130 | Parte B: campanhas e permissões | RF-118 |

## 2. Casos de uso → requisitos funcionais

| Caso de uso | RF principais |
|---|---|
| UC-01 | RF-01 a RF-06 |
| UC-02 a UC-06 | RF-10 a RF-21, RF-24 |
| UC-10, UC-11 | RF-30 a RF-32 |
| UC-12, UC-13 | RF-33 a RF-35 |
| UC-14 a UC-16 | RF-36 a RF-38 |
| UC-17, UC-18 | RF-39, RF-40 |
| UC-19 | RF-41, RF-42 |
| UC-20 a UC-22 | RF-50 a RF-54, RF-57 |
| UC-30 a UC-32 | RF-55, RF-56, RF-60, RF-62, RF-69 |
| UC-33, UC-34 | RF-61, RF-63 a RF-65 |
| UC-35, UC-36 | RF-66 a RF-68 |
| UC-37 | RF-119 |
| UC-40 a UC-42 | RF-70 a RF-74 |
| UC-50, UC-51 | RF-80 a RF-83 |
| UC-60 a UC-66 | RF-90 a RF-99 |

## 3. Decisões de arquitetura → o que afetam

| ADR | Decisão | Requisitos e regras mais afetados |
|---|---|---|
| [ADR-001](../adr/ADR-001-stack-e-empacotamento.md) | Servidor C#/.NET, YDotNet, executável único | RN-45, RN-112, RNF-13, RNF-14, RNF-16 |
| [ADR-002](../adr/ADR-002-modelo-de-dados-e-armazenamento.md) | SQLite único, versões imutáveis, retenção | RN-41, RN-42, RN-103, RN-106, RN-108, RN-109, RF-108, RNF-11, RNF-12 |
| [ADR-003](../adr/ADR-003-tempo-real-e-colaboracao.md) | SignalR, Yjs como relé autorizado, servidor autoritativo | RN-17, RN-52 a RN-54, RN-71 a RN-76, RN-110, RF-41, RF-42, RF-68, RF-95 |
| [ADR-004](../adr/ADR-004-plugins-e-sandbox.md) | Plugins declarativos, script pós-MVP | RN-21, RN-22, RN-44, RN-57 a RN-59, RN-111, RF-70 a RF-75, RF-114 |
| [ADR-005](../adr/ADR-005-atualizador.md) | Atualização manual guiada no MVP | RN-60 a RN-70, RN-112, RN-113, RF-80 a RF-83 |
| [ADR-006](../adr/ADR-006-acesso-a-internet.md) | Modo local, portas guiadas e VPS, HTTPS | RN-94, RN-95, RN-97, RN-114 a RN-117, RF-04 a RF-07, RF-111, RF-112 |
| [ADR-007](../adr/ADR-007-licenciamento-do-plugin-de-referencia.md) | SRD 5.1 sob CC BY 4.0, plugins em repositórios separados | RN-26, RN-118, RN-119, RN-125, RF-100, RF-101 |
| [ADR-008](../adr/ADR-008-metas-numericas.md) | Metas numéricas e retenção | RNF-09, RNF-10, RNF-19, RNF-26, RNF-27, RNF-30, RNF-31, RN-82, RN-84, RN-120 |
| [ADR-009](../adr/ADR-009-framework-do-cliente-web.md) | Angular + TypeScript | RNF-01, RNF-15, RNF-24 |
| [ADR-010](../adr/ADR-010-biblioteca-do-mapa.md) | PixiJS com spike, núcleo em TypeScript | RN-122, RN-123, RF-95, RF-97, RF-99 |
| [ADR-011](../adr/ADR-011-estilizacao-do-cliente-web.md) | Tailwind, tokens de design e Angular CDK | RN-46, RN-124, RN-126 a RN-130, RF-115 a RF-121, RNF-01, RNF-24, RNF-32 a RNF-35 |
| [ADR-012](../adr/ADR-012-ferramentas-e-convencoes.md) | Versões, testes, API e idioma do código | RN-26, RN-124, RNF-21, RNF-22, RNF-27 |
