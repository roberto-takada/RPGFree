# RPGFree — Documentação

> **Versão consolidada 1.0** (2026-11-29). Ponto de entrada da documentação do projeto. Tudo em Markdown, versionado junto do código.

## Mapa dos documentos

| # | Documento | Para que serve |
|---|---|---|
| 01 | [Engenharia de Software](01-engenharia-de-software.md) | Visão, escopo do MVP, arquitetura, práticas de engenharia, Definição de Pronto e marcos |
| 02 | [Engenharia de Requisitos](02-engenharia-de-requisitos/README.md) | Escopo, priorização e controle de mudanças |
| 02a | [Regras de negócio](02-engenharia-de-requisitos/regras-de-negocio.md) | Catálogo único das 125 regras (RN) |
| 02b | [Requisitos funcionais](02-engenharia-de-requisitos/requisitos-funcionais.md) | O que o sistema faz (RF) |
| 02c | [Requisitos não funcionais](02-engenharia-de-requisitos/requisitos-nao-funcionais.md) | Qualidade, segurança, desempenho e testes (RNF) |
| 02d | [Rastreabilidade](02-engenharia-de-requisitos/rastreabilidade.md) | RN → requisitos, casos de uso e ADRs |
| 03 | [Personas](03-personas.md) | Quem usa o sistema e por quê |
| 04 | [Casos de uso](04-casos-de-uso.md) | Como cada ator usa o sistema (UC) |
| 05 | [Modelo de domínio](05-modelo-de-dominio.md) | Entidades, relações, visibilidade e invariantes |
| 06 | [Riscos e pendências](06-riscos-e-pendencias.md) | Painel de riscos e do que falta fazer |
| 07 | [Glossário](07-glossario.md) | Termos usados em todos os documentos |
| — | [ADRs](adr/README.md) | Decisões de arquitetura (ADR-001 a ADR-010) |
| — | [Histórico](historico/) | Documentos originais das rodadas de levantamento, **arquivados** |

## Por onde começar

| Se você quer… | Leia |
|---|---|
| Entender o projeto | [Engenharia de Software](01-engenharia-de-software.md), seções 1 a 3 |
| Saber o que o sistema faz | [Requisitos funcionais](02-engenharia-de-requisitos/requisitos-funcionais.md) e [Casos de uso](04-casos-de-uso.md) |
| Saber por que algo é assim | [Regras de negócio](02-engenharia-de-requisitos/regras-de-negocio.md) e o [ADR](adr/README.md) correspondente |
| Implementar uma funcionalidade | Regra → requisito → caso de uso → [Modelo de domínio](05-modelo-de-dominio.md) |
| Criar um plugin | [ADR-004](adr/ADR-004-plugins-e-sandbox.md) e [ADR-007](adr/ADR-007-licenciamento-do-plugin-de-referencia.md) |
| Ver o que falta | [Riscos e pendências](06-riscos-e-pendencias.md) |

## Convenções

| Sigla | Significado |
|---|---|
| **RN-nn** | Regra de negócio |
| **RF-nn / RNF-nn** | Requisito funcional / não funcional |
| **UC-nn** | Caso de uso |
| **ADR-nnn** | Decisão de arquitetura |
| **R-xx / P-nn** | Risco / pendência |
| **M / S / C** | Must / Should / Could (MoSCoW) |

- **Números nunca são reaproveitados.** Regras novas recebem o próximo número.
- **Cada documento tem um dono de assunto**: regras no catálogo, requisitos nos requisitos, tecnologia nos ADRs. Evite repetir: aponte com link.
- Regras revisadas ficam registradas em [Regras de negócio](02-engenharia-de-requisitos/regras-de-negocio.md#regras-revisadas-ao-longo-do-projeto).

## Como atualizar a documentação

1. **Regra mudou?** Edite o [catálogo](02-engenharia-de-requisitos/regras-de-negocio.md) e registre a revisão.
2. **Requisito mudou?** Ajuste os requisitos e a [rastreabilidade](02-engenharia-de-requisitos/rastreabilidade.md).
3. **Decisão técnica nova?** Crie um ADR (ou adendo) e atualize o [índice](adr/README.md).
4. **Risco ou pendência nova?** Registre em [Riscos e pendências](06-riscos-e-pendencias.md).
5. Faça tudo **na mesma pull request** da mudança de código.

## Estado atual

Fase de **Engenharia de Software e Requisitos**: a documentação está consolidada e os **dez ADRs estão aceitos**. Ainda **não há código**. Os próximos passos são o **roadmap em marcos** (P-01), a **organização dos repositórios** (P-02) e a **PoC de CRDT** (P-03).
