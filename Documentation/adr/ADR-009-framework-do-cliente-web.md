# ADR-009: Framework do cliente web

- **Estado:** **Aceito** (2026-11-29)
- **Data:** 2026-11-29
- **Relacionado:** ADR-001 (stack), ADR-003 (tempo real e CRDT), RNF-01, RNF-02, RNF-09, RNF-15, RNF-24, RF-33 a RF-41, RF-95.

## 1. Contexto e problema

O ADR-001 definiu o servidor em C#/.NET e assumiu **React + TypeScript** no cliente. O desenvolvedor esclareceu o critério: **React só será usado se Angular + TypeScript for mais lento e menos estável para este tipo de aplicação**. Este ADR avalia essa condição.

O cliente precisa de: editor rich text colaborativo com cursores (RF-33, RF-41), mapa de combate com tokens em tempo real (RF-95), formulários e telas administrativas, **PT-BR e EN** (RNF-15), **WCAG 2.2 AA** (RNF-01) e **testes automatizados no CI** (RNF-21 a RNF-24).

## 2. Observação central

As partes mais pesadas do cliente **não dependem do framework de interface**:

| Parte | Tecnologia provável | Depende do framework? |
|---|---|---|
| Editor colaborativo | ProseMirror/TipTap + Yjs | **Não.** O núcleo é independente. Há wrappers para Angular e React. |
| Mapa de combate | Canvas/WebGL (PixiJS, Konva ou similar) | **Não.** Roda em um elemento de canvas controlado fora do ciclo do framework. |
| Tempo real | SignalR (cliente TypeScript) e Yjs | **Não.** |
| Dados, regras e permissões | Código TypeScript puro | **Não.** |

Por isso, a diferença de **desempenho de renderização** entre Angular e React tem pouco efeito aqui. O cuidado relevante é manter o **mapa e o editor fora do ciclo de detecção de mudanças** do framework, o que vale para os dois.

## 3. Critérios

| # | Critério | Peso |
|---|---|:-:|
| F1 | **Desempenho e estabilidade** para app de tempo real (condição do desenvolvedor) | Alto |
| F2 | **Integração com editor colaborativo e canvas** | Alto |
| F3 | **Acessibilidade** (ferramentas e componentes) | Alto |
| F4 | **Internacionalização** PT-BR e EN | Médio |
| F5 | **Estrutura e produtividade** para quem vem do .NET | Médio |
| F6 | **Facilidade de contribuição** (tamanho da comunidade) | Médio |
| F7 | **Testabilidade e CI** | Médio |
| F8 | **Estabilidade a longo prazo** (versionamento, migrações) | Médio |

## 4. Opções

### Opção A: Angular + TypeScript
- **Desempenho (F1):** com **signals**, componentes *standalone* e, nas versões atuais, detecção de mudanças sem zone.js, o desempenho é **comparável** ao do React para este perfil. Atualizações pontuais de alta frequência (presença, cursores) funcionam bem com signals.
- **Integração (F2):** TipTap e ProseMirror funcionam em Angular por **wrappers da comunidade** (por exemplo, `ngx-tiptap`) ou **direto sobre o núcleo**, que é independente de framework. Yjs e canvas são independentes. Há **menos exemplos prontos** de editor colaborativo em Angular do que em React.
- **Acessibilidade (F3):** o **Angular CDK** traz utilitários de a11y (gestão de foco, anúncios para leitores de tela, navegação por teclado, overlays) que ajudam a cumprir a WCAG.
- **I18n (F4):** **internacionalização nativa** (e bibliotecas como Transloco).
- **Estrutura (F5):** framework **completo e opinativo**, TypeScript em primeiro lugar, injeção de dependência, formulários tipados e RxJS. Costuma parecer **familiar para quem vem do .NET**.
- **Contribuição (F6):** comunidade grande, porém **menor que a do React** em projetos open source de tempo real.
- **Testes (F7):** boas ferramentas de testes unitários, de componentes e ponta a ponta, integráveis ao CI.
- **Estabilidade (F8):** versões **maiores a cada seis meses**, com **migrações automatizadas** (`ng update`) e política de suporte clara.

### Opção B: React + TypeScript
- **Desempenho (F1):** excelente e bem estudado. Em apps com atualizações muito frequentes, exige disciplina (memoização, estado local) para evitar renderizações em excesso.
- **Integração (F2):** o **maior ecossistema** de editores colaborativos, componentes de canvas e exemplos prontos (TipTap + Yjs, y-prosemirror, bibliotecas de mapa).
- **Acessibilidade (F3):** boas bibliotecas (Radix, React Aria), mas **escolhidas e integradas por você**. Sem um conjunto oficial.
- **I18n (F4):** depende de bibliotecas (i18next, FormatJS).
- **Estrutura (F5):** biblioteca **minimalista**. Roteamento, formulários, estado e estrutura exigem **escolhas** (mais liberdade, mais decisões e variações entre contribuidores).
- **Contribuição (F6):** **a maior comunidade** de contribuidores em front-end.
- **Estabilidade (F8):** ecossistema muito dinâmico, com mudanças de bibliotecas e padrões ao longo do tempo.

### Outras (não recomendadas para este caso)
- **Vue:** bom, comunidade menor para editor colaborativo.
- **Svelte/Solid:** desempenho excelente, ecossistema e comunidade menores.
- **Blazor (C#):** uma linguagem só, mas **editor colaborativo e canvas** dependem de interoperabilidade com JavaScript, o payload inicial é maior, e o ecossistema de CRDT/editor é pior. Pode reduzir contribuidores.

## 5. Comparação

| Critério | A Angular | B React |
|---|:-:|:-:|
| F1 Desempenho e estabilidade | 4 | 4 |
| F2 Editor colaborativo e canvas | 3 | 5 |
| F3 Acessibilidade | 5 | 4 |
| F4 Internacionalização | 5 | 4 |
| F5 Estrutura para quem vem do .NET | 5 | 3 |
| F6 Contribuição | 3 | 5 |
| F7 Testes e CI | 4 | 4 |
| F8 Estabilidade a longo prazo | 5 | 3 |
| **Soma** | **34** | **32** |

## 6. Avaliação da condição do desenvolvedor

A condição era: **React só se Angular for mais lento e menos estável**. Para este projeto:

- **Mais lento?** Não de forma que importe. O custo está no editor e no mapa, que ficam fora do framework, e a detecção de mudanças moderna do Angular lida bem com atualizações frequentes.
- **Menos estável?** Não. Os lançamentos são previsíveis, com migração automatizada.

Portanto, pela condição colocada, **a escolha é Angular + TypeScript**. O que Angular perde é **ecossistema pronto** de editor colaborativo e **tamanho da comunidade**, não desempenho nem estabilidade.

## 7. Recomendação

**Angular + TypeScript**, com estas diretrizes:
1. Usar **signals** e componentes *standalone*, e avaliar a detecção de mudanças **sem zone.js**.
2. **Isolar o editor (TipTap/ProseMirror + Yjs) e o mapa (canvas) do ciclo do framework**, usando os núcleos independentes de framework e encapsulando-os em componentes finos. Isso reduz a dependência de wrappers da comunidade e permite trocar o framework no futuro.
3. Manter **lógica de domínio e de permissões em TypeScript puro**, testável sem Angular.
4. Usar o **Angular CDK** para a11y e o i18n nativo, com testes de acessibilidade no CI (RNF-24).
5. Gerar o **cliente da API a partir de contrato** (OpenAPI), compartilhando tipos com o servidor .NET.

### Riscos
- **R-F1:** menos exemplos e wrappers menos mantidos do editor colaborativo em Angular. **Mitigação:** usar os núcleos do TipTap/ProseMirror e Yjs diretamente, com um *spike* junto ao do CRDT.
- **R-F2:** menos contribuidores familiarizados com Angular. **Mitigação:** guia de contribuição e arquitetura clara. O código de domínio em TS puro é reaproveitável.
- **R-F3:** o mapa e o editor são onde o desempenho importa. **Mitigação:** testes de carga e latência (RNF-26) já na Parte C.

## 8. Decisão

**Angular + TypeScript** no cliente web.

- Decisão tomada segundo o critério do desenvolvedor: React só seria adotado se Angular fosse mais lento e menos estável, o que a avaliação não confirmou.
- As diretrizes da seção 7 passam a valer.
- **Prova de conceito (PoC) integrada:** o spike de CRDT do ADR-001 será feito **já com TipTap + Yjs em Angular**, junto com o servidor .NET (YDotNet). Critérios adicionais da PoC para o cliente:
  1. Editor TipTap rodando em componente Angular fino, com Yjs sincronizando entre dois clientes.
  2. Cursores e presença de múltiplos usuários, sem degradação perceptível.
  3. Atualização frequente (presença, cursores) sem renderização excessiva (signals, fora do ciclo do framework).
  4. Documentos separados (`conteudo` e `textoMestre`) com permissão por documento.
- **Gatilho de reavaliação:** se a PoC mostrar que o editor colaborativo em Angular é instável ou lento de forma reproduzível, este ADR é reavaliado (React passa a ser a alternativa).
- **Biblioteca do mapa:** decidida em **ADR próprio, o último da lista** (ver índice).

## 9. Pendências

1. Executar a PoC descrita na seção 8 (marco técnico compartilhado com o ADR-001).
2. ADR da biblioteca do mapa (PixiJS, Konva ou outra), ao final da lista.

### Perguntas originais (arquivadas)

1. **Confirma Angular + TypeScript**, nos termos acima?
2. **Aceita incluir no spike do ADR-001** a verificação do editor colaborativo (TipTap + Yjs em Angular) junto ao CRDT no servidor? Se o editor se mostrar problemático, o gatilho passa a ser reavaliar este ADR.
3. **Biblioteca do mapa** (PixiJS, Konva ou outra): decidir mais tarde, em ADR próprio, na época da Parte C.
