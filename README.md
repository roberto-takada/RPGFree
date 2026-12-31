[English](README.en.md)

# RPGFree

Ecossistema **open source** (GNU GPL v3 ou posterior), **gratuito**, **self-hosted** e extensível por **plugins**, para **criar mundos de RPG, gerir campanhas e jogar online**. Agnóstico de sistema de regras.

> **Estado:** **código ativamente em desenvolvimento** (marco M0, Fundações). Os doze ADRs estão aceitos.

## O que é

Um fluxo completo para o Mestre, da ideia à mesa:

**Mundo (A)** → publicar → **Campanha (B)** → sessão agendada → **Mesa (C)**

- **A: Criador de Mundos:** personagens, locais, itens, bestiário, calendário, linha do tempo e árvores genealógicas, ligados por vínculos digitados (`tipo:nomecurto`), com edição colaborativa em tempo real.
- **B: Gestor de Campanhas:** publica o mundo como campanha, com jogadores e **visão parcial** controlada pelo Mestre (o *Texto do mestre* nunca chega aos jogadores).
- **C: Mesa de RPG:** chat, rolagem de dados, mapa de combate com tokens, handouts e fichas, com foco em **desempenho**.

## Princípios

- **Simples para o leigo:** instalação por usuário, Setup Wizard e padrões seguros.
- **Seus dados são seus:** dados locais, sem telemetria, backups portáveis.
- **Acessível e privado:** WCAG 2.2 AA e LGPD desde o MVP.
- **Plugins da comunidade:** sistemas de regras como pacotes de dados, com o D&D SRD 5.1 (CC BY 4.0) como plugin de referência, em repositório separado.

## Tecnologia (decisões aceitas)

C# / .NET no servidor (executável único, SQLite), Angular + TypeScript no cliente, SignalR e Yjs para o tempo real, PixiJS para o mapa. Detalhes nos [ADRs](Documentation/adr/README.md).

## Documentação

Comece pelo [índice da documentação](Documentation/README.md).

| Documento | Conteúdo |
|---|---|
| [Engenharia de Software](Documentation/01-engenharia-de-software/README.md) | Visão, escopo, arquitetura e práticas |
| [Engenharia de Requisitos](Documentation/02-engenharia-de-requisitos/README.md) | Regras de negócio, requisitos e rastreabilidade |
| [Personas](Documentation/02-engenharia-de-requisitos/personas.md) | Quem usa o sistema |
| [Casos de uso](Documentation/02-engenharia-de-requisitos/casos-de-uso.md) | Como cada ator usa o sistema |
| [Modelo de domínio](Documentation/03-modelo-de-dominio.md) | Entidades e regras de visibilidade |
| [Riscos e pendências](Documentation/01-engenharia-de-software/riscos-e-pendencias.md) | O que falta fazer |
| [ADRs](Documentation/adr/README.md) | Decisões de arquitetura |
| [Glossário](Documentation/glossario.md) | Termos do projeto |

## Contribuir

Veja o [guia de contribuição](CONTRIBUTING.md), o [código de conduta](CODE_OF_CONDUCT.md) e a [política de segurança](SECURITY.md).

## Licença

O núcleo será licenciado sob **GNU GPL v3 ou posterior**. Plugins têm licença própria, declarada no manifesto. A consulta jurídica sobre licenças e marca está planejada antes do primeiro lançamento público.
