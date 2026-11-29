# ADR-001: Stack e empacotamento

- **Estado:** **Aceito** (2026-11-29), com plano B definido
- **Data:** 2026-11-29
- **Relacionado:** RN-45, RN-23, RN-24, RN-21, RN-52, RN-73, RNF-09, RNF-13 a RNF-17, RNF-21 a RNF-29. Influencia ADR-002, ADR-003, ADR-004 e ADR-005.

## 1. Contexto e problema

O RPGFree precisa de um **servidor** que o usuário leigo instale e rode sozinho (RN-45), com **dados locais** (RN-23), **tempo real** de baixa latência para editor colaborativo e mesa (RN-52, RN-73), **plugins** de terceiros (RN-21) e **permissões filtradas no servidor** (RN-30, RN-53). O cliente é **web** (RN-24), com mobile e desktop como evolução.

Esta decisão define a **linguagem e a plataforma do servidor**, a **tecnologia do cliente web** e a **forma de empacotamento** (binário Windows, pacote Linux). Ela é a que mais condiciona as demais.

Restrições do projeto:
- Um desenvolvedor no início, **contribuição aberta** depois.
- Licença **GPL ≥ 3**: todas as dependências precisam ser compatíveis.
- Experiência do desenvolvedor: **.NET, MERN (Node/React) e Python**.
- MVP grande (Partes A, B e C parcial), com **foco em desempenho na Parte C**.

## 2. Critérios de decisão

| # | Critério | Peso |
|---|---|:-:|
| C1 | **Empacotamento simples** (executável único ou quase, Windows e Linux, sem instalar runtime) | Alto |
| C2 | **Desempenho e concorrência** para tempo real (mapa, chat, muitos WebSockets) | Alto |
| C3 | **Ecossistema de edição colaborativa** (CRDT, editor rich text) | Alto |
| C4 | **Produtividade do desenvolvedor** (experiência atual, velocidade no MVP) | Alto |
| C5 | **Segurança e isolamento de plugins** (sandbox) | Alto |
| C6 | **Facilidade de contribuição** (tamanho da comunidade, curva de aprendizado) | Médio |
| C7 | **Testabilidade e CI** (testes unitários, integração, ponta a ponta, GitHub Actions) | Médio |
| C8 | **Evolução para mobile e desktop** | Médio |
| C9 | **Maturidade e manutenção a longo prazo** | Médio |
| C10 | **Compatibilidade de licenças** com a GPL | Alto (eliminatório) |

## 3. Observações que valem para todas as opções

1. **Cliente web:** em qualquer opção o front-end é **TypeScript** no navegador. O editor de texto colaborativo mais maduro (ProseMirror/TipTap + Yjs) é do ecossistema JavaScript, então o cliente fica em **React + TypeScript** (ou equivalente) independentemente do servidor. A decisão de framework de interface é secundária e pode ser um ADR curto depois.
2. **Servidor como relé de CRDT:** com o `textoMestre` e o `conteudo` em **documentos colaborativos separados** (modelo de domínio, seção 4.2), o servidor verifica a **permissão por documento** e **transmite e persiste** as atualizações. Para isso ele **não precisa interpretar o conteúdo** na maioria dos casos, mas precisa de uma implementação do CRDT para **compactar e consultar** documentos. Essa é a principal diferença entre as opções (C3).
3. **Banco de dados:** não depende desta decisão. **SQLite** (arquivo local, sem instalação) atende ao uso local em todas as opções e será tratado no ADR-002.
4. **Aplicativo desktop e mobile:** podem reutilizar o cliente web (PWA, ou casca de desktop). Não condicionam o servidor.

## 4. Opções consideradas

### Opção A: .NET (ASP.NET Core) no servidor

- **Servidor:** C#, ASP.NET Core, **SignalR** (ou WebSockets diretos) para tempo real.
- **Empacotamento:** `dotnet publish` **autocontido, arquivo único**, para Windows (`win-x64`) e Linux (`linux-x64`, `linux-arm64`). O runtime vai embutido. Opcional: AOT nativo (mais rápido na partida, restringe reflexão).
- **CRDT:** Yjs no cliente. No servidor, via **YDotNet** (bindings do `yrs`) ou **Ycs** (porta em C#). Ambos menos maduros que o Yjs em JS. Alternativa: servidor relé que persiste as atualizações **sem interpretá-las** e compacta com YDotNet.
- **Plugins:** sandbox por **WebAssembly** (Wasmtime para .NET) ou processo isolado.

**Vantagens**
- **Experiência do desenvolvedor** com .NET (C4), o que acelera o MVP.
- Desempenho bom, **concorrência madura** e SignalR pronto para grupos, reconexão e escala (C2).
- **Executável único** autocontido, sem exigir runtime no usuário (C1).
- Tipagem forte, ferramentas de teste maduras e boa integração com GitHub Actions (C7).
- Bibliotecas Microsoft sob MIT/Apache, compatíveis com a GPL (C10).

**Desvantagens**
- **CRDT no servidor** depende de bindings menos maduros (risco em C3).
- Duas linguagens no projeto (C# e TypeScript), o que aumenta o custo de contribuição e o de manter modelos duplicados (C6).
- Binário autocontido é grande (dezenas de MB), embora aceitável.

### Opção B: Node.js com TypeScript no servidor ("full stack TS")

- **Servidor:** TypeScript, Fastify ou NestJS, WebSockets (ex.: `ws`, Socket.IO).
- **Empacotamento:** executável único via **Node SEA**, `pkg` ou **Bun/Deno compile**. Mais frágil que .NET ou Go, com módulos nativos (SQLite) exigindo cuidado por plataforma.
- **CRDT:** **Yjs nativo no servidor** (o mesmo código do cliente), com o ecossistema de provedores existentes.
- **Plugins:** sandbox por **QuickJS/isolated-vm** ou **WebAssembly**.

**Vantagens**
- **Uma linguagem** do cliente ao servidor, modelos e validações compartilhados (C6, C4).
- **Melhor ecossistema de CRDT e editor colaborativo** (C3).
- Grande comunidade de contribuidores (C6) e experiência do desenvolvedor (MERN).
- Plugins em JavaScript/TypeScript são naturais para a comunidade.

**Desvantagens**
- **Empacotamento** menos robusto (C1): atualização de runtime, módulos nativos, tamanho.
- **Desempenho** de tempo real inferior a .NET, Go ou Rust sob carga, e processo de thread única exige cuidado (C2). Aceitável para grupos pequenos.
- Sandbox de plugin em JS é mais difícil de endurecer (C5), principalmente com módulos nativos.

### Opção C: Go no servidor

- **Servidor:** Go, WebSockets (`gorilla/websocket` ou `nhooyr`), `chi` ou `echo`.
- **Empacotamento:** **binário estático**, **trivial** de compilar para Windows e Linux (C1 excelente).
- **CRDT:** **sem implementação madura do Yjs**. Alternativa: relé opaco que só persiste atualizações, ou bindings do `yrs` via cgo (complica o empacotamento).
- **Plugins:** **WebAssembly** (wazero, sem cgo) é muito bom.

**Vantagens**
- Melhor empacotamento (C1), concorrência excelente (C2) e binário pequeno.
- Sandbox por WASM com **wazero** é limpo (C5).

**Desvantagens**
- **Nova linguagem para o desenvolvedor** (C4 baixo), atrasa o MVP.
- **CRDT** é o ponto fraco (C3).
- Comunidade de plugins menor (precisa compilar para WASM).

### Opção D: Rust no servidor

- **Servidor:** Rust, Axum/Tokio. **CRDT oficial `yrs`** (Yjs em Rust). **Wasmtime** nativo para plugins.
- **Empacotamento:** binário estático.

**Vantagens**
- **Melhor desempenho** e uso de memória (C2). **`yrs` nativo** (C3). Sandbox WASM excelente (C5).

**Desvantagens**
- **Curva de aprendizado alta** e desenvolvimento mais lento (C4, C6). O risco de prazo é grande num MVP desse tamanho feito por uma pessoa.

### Opção E: Python (FastAPI) no servidor

- **Servidor:** FastAPI, WebSockets/ASGI. **CRDT:** `pycrdt` (bindings do `yrs`).
- **Empacotamento:** PyInstaller/Nuitka, **frágil**, com antivírus e tamanho (C1 ruim).
- **Desempenho:** inferior para muitos WebSockets simultâneos (C2).

**Vantagens:** experiência do desenvolvedor, produtividade (C4), `pycrdt` existe.
**Desvantagens:** empacotamento e desempenho são os pontos fracos justamente nos requisitos mais fortes (C1, C2). **Não recomendada** para este projeto.

### Opção F: Híbrida (.NET ou Go no núcleo + processo auxiliar Node para CRDT)

O servidor principal em linguagem de alto desempenho e um **processo auxiliar Node** só para o Yjs.
- **Vantagem:** Yjs nativo e núcleo robusto.
- **Desvantagem:** **dois runtimes** no pacote, mais complexidade de empacotamento e atualização, contra o princípio de "poucas dependências" (C1). Só vale como plano B se os bindings de CRDT se mostrarem insuficientes.

## 5. Comparação

Notas de 1 (ruim) a 5 (ótimo). C10 é eliminatório e todas as opções passam (as bibliotecas citadas têm licenças permissivas ou compatíveis).

| Critério | A .NET | B Node/TS | C Go | D Rust | E Python | F Híbrida |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| C1 Empacotamento | 4 | 3 | 5 | 5 | 2 | 3 |
| C2 Desempenho tempo real | 4 | 3 | 5 | 5 | 2 | 4 |
| C3 CRDT / editor colaborativo | 3 | 5 | 2 | 4 | 3 | 5 |
| C4 Produtividade (experiência atual) | 5 | 5 | 2 | 1 | 5 | 3 |
| C5 Sandbox de plugins | 4 | 3 | 5 | 5 | 2 | 4 |
| C6 Facilidade de contribuição | 3 | 5 | 3 | 2 | 4 | 3 |
| C7 Testabilidade e CI | 5 | 4 | 4 | 4 | 4 | 3 |
| C8 Evolução mobile/desktop | 4 | 5 | 3 | 3 | 2 | 3 |
| C9 Maturidade | 5 | 4 | 5 | 4 | 4 | 3 |
| **Soma** | **37** | **37** | **34** | **33** | **28** | **31** |

A soma empata entre **A (.NET)** e **B (Node/TS)**. O que decide é o **peso** que você dá a cada critério.

## 6. Recomendação

**Opção A (.NET)**, com o cliente em **React + TypeScript**, mantendo a **Opção F** como plano B, e com uma **prova de conceito (spike)** do CRDT antes de fechar a decisão.

Motivos:
1. O **empacotamento** e o **desempenho** da Parte C são requisitos mais duros do que a conveniência do CRDT, e o .NET os atende bem (C1, C2).
2. É a stack em que o desenvolvedor tem **mais produtividade** com um MVP grande (C4).
3. O servidor pode funcionar como **relé de CRDT**: por documento, ele aplica a **permissão**, **persiste** e **retransmite**, sem interpretar o conteúdo. Com YDotNet ou Ycs ele também compacta e consulta. O risco de CRDT fica **isolado** e **testável cedo**.
4. O sandbox por **WebAssembly** funciona bem em .NET (Wasmtime) e é independente da linguagem do plugin (RN-21, sem preferência de linguagem).

A **Opção B (Node/TS)** é a alternativa **mais segura para o CRDT e para contribuição**, e é a minha segunda escolha. Ela passa à frente se: (a) o spike de CRDT em .NET falhar, ou (b) você valorizar mais **uma linguagem só** e a comunidade de contribuidores do que o empacotamento e o desempenho do servidor.

### Spike proposto (antes de aceitar)
Prova de conceito curta, com critérios objetivos:
1. Servidor .NET relaya e persiste atualizações Yjs entre dois clientes web, com **permissão por documento** (texto do mestre separado).
2. Compactação e restauração de um documento a partir do armazenamento (YDotNet ou Ycs).
3. Geração do **executável único** para Windows e Linux e execução em máquina limpa.
4. Medição simples de latência e memória com dezenas de clientes simulados.

Se os itens 1 e 2 falharem ou ficarem instáveis, adotar a **Opção F** ou a **Opção B**.

## 7. Empacotamento e distribuição (válido para a Opção A)

| Plataforma | Formato | Observações |
|---|---|---|
| **Windows** | Executável autocontido (`.exe`) e instalador opcional | Assinatura de código recomendada para evitar alertas do SmartScreen. |
| **Linux** | Tarball com executável e script `.sh` de instalação; `.deb`/`.rpm` e AppImage como evolução | Serviço `systemd` opcional. |
| **Dados** | Pasta de dados do usuário (banco local, mídia, plugins) | Separada do executável, para atualizar sem perder dados. |
| **Cliente web** | Arquivos estáticos **embutidos** no executável | O usuário abre o navegador e acessa o endereço. |
| **Releases** | Geradas por CI no GitHub (RN-70) | Artefatos assinados, checksums e changelog. |

## 8. Decisão

**Opção A: servidor em C# (.NET)**, com **YDotNet** para o CRDT.

- **Linguagem e plataforma do servidor:** C# sobre .NET (ASP.NET Core), com tempo real por SignalR ou WebSockets.
- **CRDT:** **YDotNet** (bindings do `yrs`) no servidor, com Yjs no cliente.
- **Plano B:** se o CRDT em .NET se mostrar problemático ao longo do desenvolvimento, adota-se uma **implementação híbrida** (Opção F): o núcleo continua em .NET e um **processo auxiliar** cuida do CRDT (por exemplo, Node com Yjs).
- **Empacotamento:** executável autocontido de arquivo único, Windows e Linux, conforme a seção 7.
- **Cliente:** **Angular + TypeScript** ([ADR-009](ADR-009-framework-do-cliente-web.md), aceito).

**Racional do desenvolvedor:** o .NET atende às necessidades do projeto. A troca de abordagem só ocorre se surgir complicação concreta no caminho.

**Gatilhos para acionar o plano B** (para evitar decidir por impressão):
1. Perda ou corrupção de dados do CRDT reproduzível em testes automatizados.
2. Falha de compactação ou restauração de documentos grandes.
3. Falta de suporte a recurso necessário do Yjs, sem solução em prazo razoável.
4. Problemas de empacotamento do componente nativo (`yrs`) em alguma plataforma-alvo (Windows ou Linux).

**Observação:** o spike de CRDT sugerido na seção 6 deixa de ser condição para aceitar o ADR. Continua **recomendado como primeira entrega técnica**, para detectar cedo os gatilhos acima.

## 9. Consequências e riscos

- **R-A1:** bindings de CRDT em .NET menos maduros. **Mitigação:** spike antes de aceitar, plano B (Opções F ou B).
- **R-A2:** duas linguagens (C# e TypeScript). **Mitigação:** contratos de API tipados e gerados (OpenAPI/esquema compartilhado) para reduzir duplicação.
- **R-A3:** binário grande. **Mitigação:** corte (trimming) e compressão. Aceitável para o público.
- **R-A4:** menor número de contribuidores .NET em RPG/web livre. **Mitigação:** boa documentação, ADRs e guia de contribuição. O cliente e os plugins continuam em TypeScript/WASM, e os plugins podem ser escritos em várias linguagens.
- **Consequência para os ADRs seguintes:** ADR-003 (CRDT) e ADR-004 (plugins por WASM) partem desta escolha. ADR-002 usa **SQLite**.

## 10. Pendências

1. **Spike de CRDT:** recomendado como primeiro marco técnico (não bloqueia a decisão).
2. **Cliente:** o cliente usará **Angular + TypeScript**, conforme o [ADR-009](ADR-009-framework-do-cliente-web.md) (aceito). O **spike de CRDT** passa a incluir **TipTap + Yjs em Angular**.
3. **AOT:** não decidido. Avaliar depois, junto com a compatibilidade das bibliotecas (YDotNet usa componente nativo, o que pesa na avaliação).
4. **Compatibilidade de licenças:** confirmar as licenças do YDotNet e do `yrs` com a GPL ≥ 3 (esperado compatível, a verificar).

### Perguntas originais (arquivadas)

1. **Peso entre critérios:** o que pesa mais para você: **produtividade e desempenho no servidor** (favorece .NET) ou **uma linguagem só e comunidade de contribuição** (favorece Node/TS)?
2. **Conforto com .NET para um projeto longo:** você se vê mantendo o servidor em C# por anos, com contribuidores que talvez prefiram outras linguagens?
3. **Aceita fazer o spike de CRDT** antes de marcar o ADR como Aceito?
4. **Cliente:** aceita **React + TypeScript** como padrão do cliente, deixando a escolha do framework de interface e do editor (TipTap/ProseMirror) para um ADR curto depois?
5. **AOT:** interessa o empacotamento AOT (arranque rápido e menor consumo), sabendo que restringe bibliotecas que usam reflexão?
