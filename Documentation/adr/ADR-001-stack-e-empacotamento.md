# ADR-001: Stack e empacotamento

- **Estado:** **Aceito** (2026-11-29), com plano B definido
- **Relacionado:** RN-23, RN-24, RN-45, RN-112, RNF-13 a RNF-17. Condiciona os ADR-002 a ADR-005.

## Contexto

O servidor precisa ser **instalável por um leigo** (RN-45), com **dados locais**, **tempo real** de baixa latência, **plugins** de terceiros e **permissões filtradas no servidor**. Restrições: um desenvolvedor no início e contribuição aberta depois, licença **GPL ≥ 3**, experiência do dev em **.NET, MERN e Python**, MVP grande com **foco em desempenho na Parte C**.

## Decisão

1. **Servidor em C# sobre .NET** (ASP.NET Core), com tempo real por **SignalR** ([ADR-003](ADR-003-tempo-real-e-colaboracao.md)).
2. **CRDT no servidor com YDotNet** (bindings do `yrs`), com Yjs no cliente.
3. **Cliente em Angular + TypeScript** ([ADR-009](ADR-009-framework-do-cliente-web.md)).
4. **Empacotamento:** executável **autocontido de arquivo único**, Windows x64 e Linux x64, com o cliente embutido e a **pasta de dados separada** do programa. Instalação **por usuário** ([ADR-005](ADR-005-atualizador.md)).
5. **Banco:** SQLite ([ADR-002](ADR-002-modelo-de-dados-e-armazenamento.md)).
6. **Plano B** (CRDT híbrido, com um processo auxiliar, por exemplo Node com Yjs) se surgir complicação concreta. **Gatilhos objetivos:**
   - perda ou corrupção de dados do CRDT, reproduzível em testes automatizados;
   - falha de compactação ou restauração de documentos grandes;
   - falta de recurso necessário do Yjs, sem solução em prazo razoável;
   - problema de empacotamento do componente nativo (`yrs`) no Windows ou no Linux.

O **spike de CRDT** (servidor .NET + TipTap + Yjs em Angular) é a **primeira entrega técnica** (marco M1 do roadmap), mas **não condiciona** a aceitação deste ADR.

## Alternativas consideradas

| Opção | Resumo | Soma* | Por que não |
|---|---|:-:|---|
| **A. .NET** (escolhida) | Maior produtividade do dev, executável único simples, SignalR, desempenho bom | 37 | n/a |
| B. Node/TypeScript | Uma linguagem só, melhor ecossistema de CRDT, muitos contribuidores | 37 | Empacotamento mais frágil e desempenho de tempo real menor |
| C. Go | Melhor empacotamento e concorrência | 34 | Linguagem nova para o dev e CRDT fraco |
| D. Rust | Melhor desempenho e `yrs` nativo | 33 | Curva alta e risco de prazo num MVP grande |
| E. Python | Produtividade | 28 | Empacotamento e desempenho de WebSockets fracos |
| F. Híbrida (.NET + Node para CRDT) | Yjs nativo e núcleo robusto | 31 | Dois *runtimes* no pacote. **Fica como plano B** |

\*Soma de notas 1 a 5 em nove critérios (empacotamento, desempenho, CRDT, produtividade, sandbox de plugins, contribuição, testes, mobile/desktop, maturidade). Licença compatível com a GPL era eliminatória e todas passaram. A soma empatou A e B: o desempate foi o **peso do empacotamento, do desempenho da Parte C e da produtividade**.

**Por que o risco do CRDT é contido:** com `conteudo` e `textoMestre` em documentos separados, o servidor atua como **relé com persistência e autorização por documento**, sem interpretar o conteúdo. O YDotNet só é necessário para compactar, extrair texto e gerar versões.

## Empacotamento

| Plataforma | Formato |
|---|---|
| **Windows x64** | Executável autocontido (`.exe`), instalação por usuário. Assinatura de código é pós-MVP |
| **Linux x64** | Tarball com executável e script `.sh`. `.deb`, `.rpm` e AppImage como evolução |
| **Dados** | Pasta do usuário (banco, mídia, plugins), separada do programa, para atualizar sem perdê-los |
| **Releases** | Geradas por CI no GitHub, com `SHA256SUMS` |

## Consequências e riscos

| Risco | Mitigação |
|---|---|
| **CRDT em .NET** menos maduro que o Yjs em JavaScript | Spike no M1, gatilhos objetivos, plano B |
| **Duas linguagens** (C# e TypeScript) | Contratos de API tipados e gerados (OpenAPI) |
| **Binário grande** | *Trimming* e compressão. Aceitável |
| **Menos contribuidores .NET** | Boa documentação e ADRs. Cliente e plugins seguem em TypeScript e dados |

## Pendências

1. **Spike de CRDT** no M1.
2. **AOT** do .NET: não decidido, avaliar depois (o YDotNet usa componente nativo).
3. **Licenças** do YDotNet e do `yrs` com a GPL ≥ 3: confirmar (esperado compatível).
