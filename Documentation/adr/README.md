# RPGFree — Registro de Decisões de Arquitetura (ADRs)

> Cada ADR registra **uma** decisão: o contexto, as opções avaliadas, os critérios, a decisão e as consequências. Estados: **Proposto** (em discussão), **Aceito**, **Substituído**, **Rejeitado**.
> Os ADRs derivam dos requisitos em [Requisitos](../02-engenharia-de-requisitos/README.md) e do modelo em [Modelo de domínio](../03-modelo-de-dominio.md).

## Índice

| ADR | Tema | Estado |
|---|---|---|
| [ADR-001](ADR-001-stack-e-empacotamento.md) | Stack e empacotamento | **Aceito** (C#/.NET + YDotNet, plano B híbrido) |
| [ADR-002](ADR-002-modelo-de-dados-e-armazenamento.md) | Modelo de dados e armazenamento | **Aceito** (SQLite único, PostgreSQL como evolução) |
| [ADR-003](ADR-003-tempo-real-e-colaboracao.md) | Tempo real e colaboração (CRDT) | **Aceito** (SignalR + Yjs como relé autorizado; plano B: dois canais) |
| [ADR-004](ADR-004-plugins-e-sandbox.md) | Plugins e sandbox | **Aceito** (declarativo no MVP; script pós-MVP, inclinação JavaScript) |
| [ADR-005](ADR-005-atualizador.md) | Atualizador | **Aceito** (manual guiado no MVP; atualização no app pós-MVP) |
| [ADR-006](ADR-006-acesso-a-internet.md) | Acesso à internet (mitigação de exposição) | **Aceito** (MVP: modo local, abertura de portas guiada e VPS) |
| [ADR-007](ADR-007-licenciamento-do-plugin-de-referencia.md) | Licenciamento do plugin de referência (OGL e GPL) | **Aceito** (SRD 5.1 via CC BY 4.0; plugins em repositórios separados) |
| [ADR-008](ADR-008-metas-numericas.md) | Metas numéricas (desempenho, escala, retenção, cobertura de testes) | **Aceito** (valores iniciais, revisão por marcos) |
| [ADR-009](ADR-009-framework-do-cliente-web.md) | Framework do cliente web | **Aceito** (Angular + TypeScript) |
| [ADR-010](ADR-010-biblioteca-do-mapa.md) | Biblioteca do mapa de combate (canvas) | **Aceito** (PixiJS com spike; plano B Konva) |
| [ADR-011](ADR-011-estilizacao-do-cliente-web.md) | Estilização do cliente web (tokens de design) | **Aceito** (Tailwind com variáveis CSS; detalhes no M0) |
| [ADR-012](ADR-012-ferramentas-e-convencoes.md) | Ferramentas e convenções de desenvolvimento | **Aceito** (.NET 10, Node 26, xUnit v3, Vitest e Playwright, código em inglês) |

## Modelo de cada ADR

1. Contexto e problema
2. Critérios de decisão
3. Opções consideradas (vantagens, desvantagens)
4. Comparação
5. Recomendação
6. Decisão (preenchida após a escolha)
7. Consequências e riscos
8. Perguntas em aberto

## Registro de alterações

Entradas mais recentes no topo. Formato: `descrição, DD/MM/AAAA, HH:MM, dev`. Regras em [CLAUDE.md](../../CLAUDE.md).

- Registrado no ADR-012 o isolamento do openapi-typescript com TypeScript 5, 31/12/2026, 17:51, roberto-takada
- Ajustada no ADR-011 a ligação dos tokens ao Tailwind 4, 31/12/2026, 17:30, roberto-takada
- Atualizado o ADR-012 (openapi-typescript, Microsoft.Testing.Platform, commits em inglês, documentação em dois idiomas), 31/12/2026, 17:23, roberto-takada
- Definida no ADR-011 a origem de verdade dos tokens de design (arquivo no código), 31/12/2026, 14:01, roberto-takada
- Adicionado o ADR-012 (ferramentas e convenções de desenvolvimento), 31/12/2026, 13:55, roberto-takada
- Adicionado o ADR-011 (estilização do cliente web com Tailwind e tokens de design), 27/12/2026, 22:51, roberto-takada
- Condensados os ADR-001 a ADR-010 (decisão, alternativas, riscos e pendências), removidas as perguntas arquivadas e o anexo jurídico do ADR-007, 29/11/2026, 19:27, roberto-takada
- Criado o registro de alterações dos ADRs. Regras de atualização definidas no CLAUDE.md, 29/11/2026, 11:02, roberto-takada
