# RPGFree

Ecossistema **open source** (GNU GPL v3 ou posterior), **gratuito**, **self-hosted** e extensível por **plugins**, para **criar mundos de RPG, gerir campanhas e jogar online**. Agnóstico de sistema de regras.

> **Estado:** fase de **Engenharia de Software e Requisitos**. A documentação está consolidada e os dez ADRs estão aceitos. **Ainda não há código.**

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
| [Engenharia de Software](Documentation/01-engenharia-de-software.md) | Visão, escopo, arquitetura e práticas |
| [Engenharia de Requisitos](Documentation/02-engenharia-de-requisitos/README.md) | Regras de negócio, requisitos e rastreabilidade |
| [Personas](Documentation/03-personas.md) | Quem usa o sistema |
| [Casos de uso](Documentation/04-casos-de-uso.md) | Como cada ator usa o sistema |
| [Modelo de domínio](Documentation/05-modelo-de-dominio.md) | Entidades e regras de visibilidade |
| [Riscos e pendências](Documentation/06-riscos-e-pendencias.md) | O que falta fazer |
| [ADRs](Documentation/adr/README.md) | Decisões de arquitetura |
| [Glossário](Documentation/07-glossario.md) | Termos do projeto |

## Licença

O núcleo será licenciado sob **GNU GPL v3 ou posterior**. Plugins têm licença própria, declarada no manifesto. A consulta jurídica sobre licenças e marca está planejada antes do primeiro lançamento público.
