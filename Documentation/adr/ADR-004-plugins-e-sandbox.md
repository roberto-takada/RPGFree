# ADR-004: Plugins e sandbox

- **Estado:** **Aceito** (2026-11-29)
- **Data:** 2026-11-29
- **Relacionado:** ADR-001 (C#/.NET), ADR-002 (dados de plugin), ADR-003 (comandos e eventos), ADR-009 (Angular), ADR-007 (licenças), RN-21, RN-22, RN-29, RN-30, RN-44, RN-57 a RN-59, RN-88, RN-104, RF-70 a RF-75, RF-94, RF-96, RNF-01, RNF-06, RNF-17, RNF-21 a RNF-25.

## 1. Contexto e problema

O núcleo do RPGFree é **agnóstico de sistema de regras**. Todo o conhecimento de um sistema (fichas, tipos de entidade, regras de dados, elementos de interface) vem de **plugins da comunidade** (RN-21). Os plugins:

- são **copiados para uma pasta** (RN-57), **autorizados pelo Administrador** (RF-71) e **ativados pelo Mestre por campanha** (RN-58);
- **rodam no servidor do usuário** e chegam ao navegador de todos os participantes (RN-22), então são **código de terceiros** em dois ambientes: o servidor e o cliente;
- **declaram permissões** e não acessam o `textoMestre` fora das regras do núcleo (RN-44, RN-104);
- guardam **dados próprios** que ficam **preservados e ocultos** se o plugin for desativado ou removido (RN-59);
- devem ser **estáveis para quem os escreve**: API versionada, documentação e plugin de exemplo (RNF-17);
- não têm **linguagem de preferência** (rodada 2), mas o MVP exige apenas que o **SRD d20** funcione como plugin de referência (RF-96, ADR-007).

Este ADR define **o que um plugin pode ser**, **como ele é executado com segurança** e **como é entregue e atualizado**.

## 2. Critérios de decisão

| # | Critério | Peso |
|---|---|:-:|
| P1 | **Segurança**: nenhum plugin executa código arbitrário no servidor ou no navegador dos outros, nem lê o `textoMestre` | Alto (eliminatório) |
| P2 | **Acessibilidade e consistência** da interface dos plugins (WCAG 2.2 AA, RNF-01) | Alto |
| P3 | **Barreira de entrada** para autores (comunidade) | Alto |
| P4 | **Poder expressivo** (cobrir sistemas reais, como o d20) | Médio |
| P5 | **Desempenho** (fichas e rolagens em tempo real) | Médio |
| P6 | **Liberdade de linguagem** (sem preferência definida) | Médio |
| P7 | **Esforço de implementação** no MVP (um desenvolvedor) | Alto |
| P8 | **Manutenção e estabilidade da API** | Alto |
| P9 | **Testabilidade** (RNF-21, RNF-25) | Médio |

## 3. Observação central: o que um plugin precisa fazer

Os quatro tipos de contribuição de RN-21 têm naturezas diferentes. A maior parte é **dados e regras declarativas**, não código arbitrário:

| Contribuição | Natureza | Pode ser declarativa? |
|---|---|---|
| **Tipos de entidade** (ex.: "Classe", "Magia", "Monstro") | Esquema de campos, tipos e validações | **Sim** |
| **Fichas** (personagem, NPC) | Esquema + **layout** + **campos calculados** (ex.: modificador = (atributo - 10) / 2) | **Sim**, com uma **linguagem de expressões** segura |
| **Regras de dados** | Expressões de rolagem (`1d20+@pericia`), vantagem, explosão, mantém melhores | **Sim**, com gramática própria |
| **Elementos de interface** | Componentes de ficha e de mesa | **Em grande parte**, com catálogo de componentes |
| **Dados do sistema** (magias, itens, monstros, tabelas) | Conteúdo estruturado | **Sim**, como pacotes de dados |
| **Automação** (ex.: "aplicar dano e reduzir PV", efeitos de condição) | Lógica imperativa | **Não**: precisa de **script** |
| **Interface totalmente customizada** | Código de interface | **Não**: precisa de **código no cliente** |

Por isso o desenho natural é em **camadas**: começar pela camada declarativa, que cobre o MVP, e deixar a camada de código para depois, com um modelo de segurança forte.

## 4. Opções consideradas

### Opção A: somente declarativa (manifesto + esquemas + expressões + componentes)

O plugin é um **pacote de dados**: manifesto, esquemas de entidades e fichas, layout em componentes padrão, fórmulas em uma **linguagem de expressões** simples, regras de dados e pacotes de conteúdo. **Nenhum código de terceiros é executado.**

**Vantagens**
- **Segurança máxima** (P1): sem execução de código, o risco de sandbox some.
- **Acessibilidade garantida** (P2): o núcleo renderiza os componentes, cumprindo WCAG uma vez só.
- **Barreira baixa** (P3): JSON ou YAML, qualquer linguagem gera esse formato (P6).
- **Desempenho** previsível (P5) e **testes** simples (esquemas e avaliador de expressões) (P9).
- Cobre o **SRD d20** (fichas, modificadores, perícias, rolagens, listas de magias e monstros).

**Desvantagens**
- **Expressividade limitada** (P4): sem automações complexas nem interface livre.
- Exige **projetar e manter**: formato de manifesto, linguagem de expressões, catálogo de componentes (P7, P8). Uma API mal desenhada é difícil de mudar depois.
- O **avaliador de expressões** precisa ser **idêntico no servidor (C#) e no cliente (TypeScript)**, para a ficha responder na hora ao editar. Exige uma especificação e **testes de conformidade compartilhados**.

### Opção B: declarativa + script em JavaScript no servidor (interpretador embutido, ex.: Jint)

Acrescenta à A **scripts JavaScript** para automações, executados em um **interpretador embutido** (ex.: Jint, gerenciado e sem acesso ao sistema), com **limites de tempo e memória**, sem rede nem arquivos, e acesso só a uma API de capacidades.

**Vantagens:** linguagem popular, **barreira média** (P3), expressividade alta (P4), mesma linguagem do cliente (P8 menor), **sem dependências nativas** (empacotamento simples, ADR-001).
**Desvantagens:** o **desempenho** do interpretador é menor (P5). Escapes de sandbox e laços infinitos exigem **limites rígidos** (P1). **Fixa o JavaScript** como linguagem de script (P6).

### Opção C: declarativa + WebAssembly (WASM)

Acrescenta à A módulos **WASM** executados em um *runtime* embutido (ex.: Wasmtime), com **capacidades explícitas**, limite de memória e de CPU ("combustível").

**Vantagens:** **isolamento forte** (P1), **desempenho alto** (P5), **qualquer linguagem** que compile para WASM (P6), o que alinha com "sem preferência de linguagem".
**Desvantagens:** **barreira alta** para autores (cadeia de ferramentas, interop de strings e estruturas) (P3), **esforço de implementação alto** (P7), e o **Wasmtime** traz componentes nativos (empacotamento, ADR-001). Mais difícil de depurar (P8, RNF-17).

### Opção D: plugins em processo separado (qualquer linguagem, comunicação por pipes ou gRPC)

**Vantagens:** **qualquer linguagem** (P6), poder total (P4), isolamento por processo.
**Desvantagens:** **isolamento real exige recursos do sistema operacional** (Windows e Linux de formas diferentes), e a **segurança depende de configuração**, difícil para o público leigo (P1). Cada plugin vira um **executável de terceiros** na máquina do Mestre, o que **contraria a premissa de segurança** (RN-22). **Não recomendada.**

### Opção E: assemblies .NET carregados no processo do servidor

**Vantagens:** poder total e desempenho.
**Desvantagens:** **sem isolamento**: o plugin tem as mesmas permissões do servidor, pode ler o banco inteiro, inclusive o `textoMestre` (P1). **Rejeitada** para plugins de terceiros (admitida só para **extensões internas** do próprio projeto, se necessário).

### Interface livre (qualquer opção que a permita no futuro)
Plugins com **interface totalmente customizada** só podem rodar em **`iframe` isolado** (atributo `sandbox`, CSP restritiva, comunicação por `postMessage`, sem acesso ao DOM, aos cookies nem à API do núcleo além do que for exposto). Isso sacrifica a **acessibilidade garantida** (P2): o autor passa a ser responsável. Fica para **fase posterior**.

## 5. Comparação

Notas de 1 (ruim) a 5 (ótimo).

| Critério | A Declarativa | B + JS | C + WASM | D Processo | E Assembly .NET |
|---|:-:|:-:|:-:|:-:|:-:|
| P1 Segurança | 5 | 3 | 4 | 2 | 1 |
| P2 Acessibilidade garantida | 5 | 4 | 4 | 3 | 3 |
| P3 Barreira de entrada | 5 | 4 | 2 | 3 | 2 |
| P4 Poder expressivo | 2 | 4 | 5 | 5 | 5 |
| P5 Desempenho | 5 | 3 | 5 | 4 | 5 |
| P6 Liberdade de linguagem | 4 | 2 | 5 | 5 | 2 |
| P7 Esforço no MVP | 3 | 2 | 1 | 2 | 4 |
| P8 Manutenção da API | 3 | 3 | 2 | 2 | 2 |
| P9 Testabilidade | 5 | 3 | 3 | 2 | 3 |
| **Soma** | **37** | **28** | **31** | **28** | **27** |

P1 é eliminatório: as opções **D** e **E** ficam fora para plugins de terceiros.

## 6. Recomendação

**Abordagem em camadas, com a Opção A (declarativa) no MVP**, **projetada para receber script depois**, sem decidir agora entre JavaScript (B) e WebAssembly (C).

### Camada 1 (MVP, Must): plugins declarativos
- **Manifesto** (`plugin.json`): `id`, nome, versão, `apiVersion`, autor, licença, **permissões declaradas**, dependências, idiomas e arquivos.
- **Tipos de entidade** e **esquemas de campos** (texto, número, escolha, lista, tabela, referência a outra entidade, recursos como PV).
- **Fichas**: layout em **componentes padrão** (seção, abas, grupo, campo, tabela, barra de recurso, botão de rolagem, imagem) e **campos calculados** por **expressões**.
- **Regras de dados**: gramática de rolagens (`NdM`, vantagem e desvantagem, manter maiores ou menores, explosão, bônus, referências a campos como `@forca.mod`).
- **Pacotes de dados**: magias, itens, monstros, tabelas, em formatos estruturados e traduzíveis (PT-BR e EN).
- **Linguagem de expressões**: pequena, **determinística e sem efeitos colaterais** (aritmética, comparações, condicionais, funções puras, referências a campos). Especificada e com **testes de conformidade** compartilhados entre C# e TypeScript.
- **Ferramenta de validação** (`rpgfree plugin validate`) para autores e para o CI de plugins.
- **Todo tipo de entidade de plugin tem `textoMestre`** gerido pelo núcleo (RN-104), nunca pelo plugin.

### Camada 2 (Should, pós-MVP): automação por script
- Decisão **entre JavaScript embutido e WebAssembly** em **ADR próprio**, quando houver demanda concreta (por exemplo, automação de combate do d20). **Critérios** de entrada: sandbox com limites de tempo e memória, **sem rede nem arquivos**, API de **capacidades** declaradas e autorizadas, testes de escape.
- O desenho da Camada 1 já reserva **pontos de extensão** (eventos como "antes de rolar", "depois de alterar campo") para onde o script se conectaria.

### Camada 3 (Could): interface livre em `iframe` isolado
- Para autores que precisem de interface própria, com as limitações de acessibilidade descritas.

### Segurança comum a todas as camadas
1. **Permissões declaradas e autorizadas** pelo Administrador, mostradas **em linguagem simples**. O hash do pacote é registrado na autorização. **Se os arquivos mudarem, a autorização é perdida** e o plugin volta a "aguardando autorização".
2. **Sem rede, sem arquivos, sem acesso ao banco**. O plugin só vê o que a API do núcleo entrega, **já filtrado** por papel e permissão (RN-14, RN-30).
3. **Dados do plugin isolados** por plugin e campanha (`plugin_dados`, ADR-002). Plugin desativado ou removido: dados **preservados e ocultos**, visíveis só ao Administrador (RN-59).
4. **Limites de recursos**: tamanho do pacote, número de campos, profundidade e custo das expressões (tempo máximo por avaliação).
5. **Validação na instalação**: esquema do manifesto, versão da API compatível, arquivos permitidos (sem executáveis na Camada 1), tamanhos e codificação.
6. **Nada de código do plugin é executado no navegador dos outros** na Camada 1: o cliente só interpreta dados e expressões.

### Ciclo de vida
1. **Instalar:** copiar o pacote (pasta ou `.zip`) para a pasta de plugins.
2. **Detectar e validar:** estado *aguardando autorização* se válido, ou *inválido* com o motivo.
3. **Autorizar** (Administrador, vendo as permissões) ou **bloquear**.
4. **Ativar na campanha** (Mestre) (RN-58).
5. **Atualizar:** nova versão do mesmo `id`. Se compatível, mantém os dados. Se o esquema mudou de forma incompatível, os dados antigos ficam **preservados e sinalizados**, e o plugin pode trazer **regras de migração declarativas**.
6. **Desativar ou remover:** dados preservados e ocultos (RN-59). O Mestre vê antes o que ficará indisponível.
7. **Backup e importação:** os pacotes registram `id` e versão dos plugins usados. Se o plugin não estiver instalado na importação, os dados ficam preservados, ocultos, com aviso (RN-51, RN-59).

### Versionamento da API de plugins (RNF-17)
- `apiVersion` em **semver**. Mudanças compatíveis aumentam a versão menor, e quebras aumentam a maior.
- Política: o núcleo suporta a **versão maior atual e a anterior** por um período anunciado.
- **JSON Schema** publicado para o manifesto e para os esquemas, **documentação**, um **plugin de exemplo** (o SRD d20) e a ferramenta de validação.

### Modo desenvolvedor (RN-88, Should)
Recarga a quente do plugin, **mensagens de validação detalhadas**, visualizador de expressões e rolagens, e **log** de avaliações. Habilitado só pelo Administrador.

## 7. Riscos e consequências

| ID | Risco | Mitigação |
|---|---|---|
| R-P1 | **API ou formato mal desenhado** é difícil de mudar depois que existirem plugins da comunidade. | Começar com o **d20 como único plugin real**, publicar a API como **instável (0.x)** até a Parte C estabilizar, e só então congelar a 1.0. |
| R-P2 | **Expressividade insuficiente** frustra autores de sistemas complexos. | Pontos de extensão reservados para script (Camada 2). Coletar casos reais do d20 antes de definir a camada. |
| R-P3 | **Divergência** entre o avaliador C# e o TypeScript. | Especificação única, **testes de conformidade compartilhados** e executados no CI (RNF-21). Alternativa: avaliar só no servidor e usar cálculo otimista no cliente (custo de latência). |
| R-P4 | **Denegação de serviço** por expressões caras ou pacotes enormes. | Limites de custo e tamanho, tempo máximo, testes. |
| R-P5 | **Vazamento do `textoMestre` por plugin.** | O plugin **nunca** recebe o `textoMestre`. O núcleo o gerencia (RN-104). Testes de autorização (RNF-23). |
| R-P6 | **Plugin malicioso por engenharia social** (permissões amplas aceitas sem leitura). | Permissões **poucas e legíveis**, destaque para as sensíveis, hash na autorização e **sem execução de código na Camada 1**. |
| R-P7 | **Licenças** misturadas (plugins sob OGL ou outras, núcleo GPL). | ADR-007. Plugins declarativos são **dados**, o que simplifica a separação. |
| **Consequência** | Entregar o **d20 declarativo** é o teste da arquitetura de plugins no MVP. O catálogo de componentes de ficha vira parte da API estável. | n/a |

## 8. Decisão

Aceita a recomendação da seção 6, com as confirmações abaixo:

1. **Camadas:** no **MVP** só a **Camada 1 (declarativa)**. A **Camada 2 (script)** fica para **pós-MVP**, com **inclinação para a Opção B (JavaScript embutido)**. A escolha formal entre JavaScript e WebAssembly será feita em **ADR próprio** quando houver demanda concreta. A **Camada 3 (interface livre em `iframe`)** fica para depois.
2. **Visibilidade por campo (RN-111):** o plugin pode declarar, no esquema, campos **visíveis só ao Mestre** (`visibilidade: mestre | todos`). O **núcleo** aplica a regra no servidor, inclusive nos eventos em tempo real (RN-53). Isso complementa a RN-29: o `textoMestre` continua sendo o campo de texto privado de toda entidade, e os campos estruturados de fichas podem ter visibilidade própria.
3. **Avaliador de fórmulas:** implementado **nos dois lados (C# e TypeScript)**, com **testes de conformidade compartilhados** no CI.
4. **API de plugins:** publicada como **instável (0.x)** até depois da Parte C. Congelamento na 1.0 só quando o d20 e a mesa estiverem estáveis.
5. **Entrega:** **somente manual** (copiar para a pasta de plugins). **Catálogo ou loja** ficam para **depois de versões estáveis** (RN-27).
6. **Formato do manifesto:** **JSON** como formato oficial, com **JSON Schema** publicado.

### Regra de negócio nova
- **RN-111** Esquemas de tipos de entidade e fichas de plugin podem declarar **visibilidade por campo** (`mestre` ou `todos`). O núcleo filtra no servidor. Campos `mestre` nunca são enviados a jogadores ou espectadores, nem em histórico, busca ou eventos.

## 9. Pendências

1. Especificar o **formato do manifesto**, o **catálogo de componentes de ficha** e a **linguagem de expressões** (documento próprio, junto da API 0.x).
2. Entregar o **plugin de referência SRD d20** como teste da arquitetura (ADR-007 para licenciamento).
3. ADR futuro da **Camada 2** (JavaScript ou WASM), com inclinação para JavaScript.
4. Definir a política do **catálogo/loja** só depois de versões estáveis.

### Perguntas originais (arquivadas)

1. **Aceita a abordagem em camadas**: declarativa no MVP, script (JavaScript ou WASM) decidido em ADR futuro, interface livre em `iframe` apenas depois?
2. **Visibilidade por campo em fichas:** um plugin deve poder marcar campos que **só o Mestre vê** (por exemplo, PV de um NPC ou notas secretas)? Isso conflita com a regra de dois campos de texto (RN-29), mas é comum em fichas. Sugiro **sim**, com visibilidade declarada no esquema (`visibilidade: mestre | todos`), aplicada pelo núcleo.
3. **Avaliação de expressões:** aceita implementar o avaliador **nos dois lados (C# e TypeScript)** com testes de conformidade, para a ficha responder na hora? Ou prefere avaliar **só no servidor** no MVP, aceitando latência de ida e volta?
4. **Estabilidade da API:** aceita publicá-la como **instável (0.x)** até depois da Parte C, e congelar a 1.0 só quando o d20 e a mesa estiverem estáveis?
5. **Entrega de plugins:** apenas **manual** (copiar para a pasta), sem catálogo ou loja, conforme RN-27? Posso detalhar um **formato de pacote `.zip`** com hash e assinatura opcional do autor para depois.
6. **Linguagem do manifesto:** **JSON** (universal, com JSON Schema) ou **YAML** (mais legível para autores)? Sugiro **JSON** como formato oficial, com YAML aceito como conveniência no futuro.
