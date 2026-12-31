# ADR-012: Ferramentas e convenções de desenvolvimento

- **Estado:** **Aceito** (2026-12-31), com detalhes a confirmar no M0
- **Relacionado:** RN-26, RN-124, RNF-21, RNF-22, RNF-27. Complementa o [ADR-001](ADR-001-stack-e-empacotamento.md) (.NET) e o [ADR-009](ADR-009-framework-do-cliente-web.md) (Angular + TypeScript).

## Contexto

Os ADRs anteriores fixaram a stack, mas não as versões, as ferramentas de teste, o estilo da API nem o idioma do código. Essas escolhas precisam existir antes do esqueleto do M0, porque mudar depois exige reescrever código.

## Critérios

1. **Suporte longo** e ferramentas maduras.
2. **Licença** compatível com a GPL-3.0-or-later e sem uso comercial pago.
3. **Poucas ferramentas**, com o padrão de cada ecossistema.
4. Abertura a **contribuidores de fora**.

## Decisão

| # | Tema | Decisão |
|---|---|---|
| 1 | **.NET** | **.NET 10 (LTS)**, `net10.0`. SDK fixado no `global.json` |
| 2 | **Node** | **Node 26**, fixado no `.nvmrc`, com `npm` |
| 3 | **Testes no servidor** | **xUnit v3**, com as **asserções nativas** |
| 4 | **Testes no cliente** | **Vitest** (unitários) e **Playwright** (ponta a ponta) |
| 5 | **API HTTP** | **Minimal APIs**, agrupadas por funcionalidade, com documento **OpenAPI** do qual saem os tipos do cliente. O tempo real continua no SignalR ([ADR-003](ADR-003-tempo-real-e-colaboracao.md)) |
| 6 | **Idioma do código** | **Inglês** em identificadores, arquivos, tabelas, rotas, campos JSON, **comentários e commits**. Os nomes dos termos do domínio estão no [glossário](../glossario.md#nomes-no-código) |
| 7 | **Tipos do cliente** | **openapi-typescript**, isolado em `src/Client/tools/openapi/` com TypeScript 5, porque não aceita o TypeScript 6 exigido pelo Angular 22. Voltar às dependências normais quando aceitar |
| 8 | **Executor de testes .NET** | **Microsoft.Testing.Platform** |
| 9 | **Idioma da documentação** | **PT-BR** (fonte) e **inglês** (`.en.md`) |

**Textos:** os textos da interface vêm da localização PT-BR e EN (RN-124). Os nomes `conteudo` e `textoMestre`, usados em ADRs anteriores, correspondem no código a `content` e `gmNotes`.

**Dependências:** bibliotecas que passaram a exigir licença comercial em versões recentes (por exemplo, FluentAssertions, MediatR e AutoMapper) **não entram**. Toda dependência nova passa pela análise de licenças (RNF-27).

## Alternativas consideradas

| Tema | Alternativa | Por que não |
|---|---|---|
| .NET | **.NET 11** (STS) | Mais novo, mas sem o selo de suporte longo. Reavaliar no .NET 12 (próximo LTS) |
| Testes .NET | MSTest ou NUnit | Ambos servem. O xUnit é amplamente conhecido por quem contribui com .NET |
| API | Controllers (MVC) | Mais cerimônia para o mesmo resultado num processo único |
| Idioma | Português | Mistura com as APIs do .NET e do Angular e dificulta contribuições de fora |

## Consequências e riscos

| Risco | Mitigação |
|---|---|
| YDotNet ou outra biblioteca falhar no .NET 10 | Validar na PoC (M1, P-03) |
| Termos em inglês divergirem entre servidor e cliente | Glossário como fonte única e tipos gerados do OpenAPI |
| Fim do suporte do .NET 10 | Migrar para o LTS seguinte antes do fim, revisando este ADR |

## Perguntas em aberto

1. Quando traduzir para o inglês os documentos de `Documentation/` (P-32).
