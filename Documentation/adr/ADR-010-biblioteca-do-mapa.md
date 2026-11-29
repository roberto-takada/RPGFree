# ADR-010: Biblioteca do mapa de combate

- **Estado:** **Aceito** (2026-11-29), condicionado ao spike no início da Parte C
- **Data:** 2026-11-29
- **Relacionado:** ADR-003 (servidor autoritativo, previsão otimista), ADR-008 (metas de desempenho, limites de imagem, compressão no cliente), ADR-009 (Angular, componentes finos fora do ciclo do framework), RN-52, RN-73, RF-95, RF-97, RF-98, RF-99, RNF-01, RNF-09, RNF-24, RNF-26.

## 1. Contexto e problema

O **mapa de combate** é o componente mais exigente da Parte C. Ele precisa, no MVP, de:

- exibir uma **imagem de fundo** grande (até 25 MB e 8.192 × 8.192 pixels, ADR-008), com **zoom e arrasto**;
- uma **grade** (quadrada no MVP, hexagonal desejável) e **ajuste dos tokens à grade**;
- **tokens** (personagens, NPCs, criaturas) com imagem, nome, **arrastar**, **ocultar** dos jogadores e **controle por jogador** (RF-95, RN-102);
- atualização **em tempo real** com **previsão otimista** no cliente e **reconciliação** com o servidor (ADR-003);
- **acessibilidade**: alternativa textual e operação por teclado (RF-97, RNF-01);
- **toque** (tablet) e mouse. No **celular** o uso é para consulta (ADR-008).

E, depois do MVP ou como Should: **neblina de guerra** e áreas ocultas (RF-99), medição de distâncias, desenho e marcadores, ordem de iniciativa sobre o mapa, linha de visão.

### Metas de desempenho (ADR-008)
- **60 quadros por segundo** com **100 tokens** (alvo) e mínimo de **30 quadros/s**. Ambicioso: **300 tokens** a 60 quadros/s.
- Movimento de token **imediato** para quem o move.
- Servidor com **até 20 conexões por sessão**, e orçamento de rede limitado (imagens por HTTP, pré-carga).
- Cliente de referência: **Android intermediário de 2020** (tablet) e notebook de entrada.

## 2. Critérios de decisão

| # | Critério | Peso |
|---|---|:-:|
| M1 | **Desempenho** (muitos tokens, zoom e arrasto fluidos em dispositivo intermediário) | Alto |
| M2 | **Imagens grandes** (limites de textura da GPU, memória, detalhamento por nível de zoom) | Alto |
| M3 | **Efeitos** (máscaras e neblina de guerra, grade, filtros, camadas) | Médio |
| M4 | **Acessibilidade** (viabilidade de camada acessível paralela, teclado, leitor de tela) | Alto |
| M5 | **Integração com Angular e TypeScript** (tipos, execução fora da zona do framework) | Alto |
| M6 | **Toque e gestos** (pinça, arrasto, rolagem) | Alto |
| M7 | **Curva de aprendizado e manutenção por uma pessoa** | Alto |
| M8 | **Tamanho do pacote** e tempo de carga | Médio |
| M9 | **Maturidade e manutenção** do projeto, comunidade | Alto |
| M10 | **Licença compatível com a GPL** | Alto (eliminatório) |
| M11 | **Compatibilidade de dispositivos** (WebGL ausente, GPU fraca, modo de segurança do navegador) | Médio |

## 3. Pontos técnicos que condicionam o desenho

1. **Canvas não é acessível por si.** Qualquer solução gráfica **exige uma camada acessível paralela** (RF-97): lista de tokens com posição em texto, **controles de teclado** para mover e selecionar, e **região de anúncios** (`aria-live`) para eventos importantes. Isso vale **para qualquer biblioteca** e deve ser projetado desde o início (RNF-01, RNF-24).
2. **Limites de textura da GPU.** Muitos celulares e tablets limitam texturas a **4.096 × 4.096** ou menos. Uma imagem de 8.192 × 8.192 **não cabe** como uma textura única. Soluções: **reduzir** a imagem para o limite do aparelho, ou usar **mosaicos (tiles)** com **níveis de detalhe**, gerados pelo **servidor** (ADR-008, otimização de imagem).
3. **Memória:** 8.192 × 8.192 em 4 bytes por pixel ocupa **256 MB** descomprimida. Isso inviabiliza a imagem inteira em celulares, e mostra que o **servidor deve gerar versões reduzidas e mosaicos**.
4. **Ciclo do Angular:** o mapa deve rodar **fora da zona** do framework, atualizando por **signals** e **eventos explícitos** apenas o que a interface (painéis, listas) precisa (ADR-009).
5. **Servidor autoritativo e previsão (ADR-003):** a biblioteca desenha o **estado local** (otimista). A **reconciliação** é lógica nossa e independe da biblioteca.
6. **Visibilidade por destinatário:** tokens ocultos **não chegam** ao cliente do jogador (ADR-003), então a biblioteca **nunca desenha o que o cliente não sabe**. A neblina de guerra, quando existir, deve **ser decidida no servidor** (o cliente do jogador não recebe a área oculta), e **não** apenas uma máscara visual (senão dá para "enxergar" por inspeção do navegador).
7. **Toque:** pinça para zoom, arrasto com um dedo para mover o mapa e arrasto de token precisam de **tratamento de gestos** próprio, evitando conflito com a rolagem da página.

## 4. Opções consideradas

### Opção A: PixiJS (renderização 2D acelerada por GPU)
Biblioteca de **renderização 2D** em WebGL e WebGPU, orientada a desempenho, com **grafo de cena**, **sprites**, **texto bitmap**, **máscaras**, **filtros** e **contêineres** com zoom e arrasto.

**Vantagens**
- **Melhor desempenho** entre as opções 2D para **muitos objetos** (M1). Milhares de sprites são viáveis.
- **Máscaras e filtros** adequados para **neblina de guerra**, iluminação e efeitos (M3).
- **Texto e sprites** eficientes (nomes dos tokens, ícones).
- **Escrita em TypeScript** e **uso fora do Angular** simples (M5).
- Licença **MIT** (M10). **Comunidade grande** e muitos exemplos de mapas e jogos de tabuleiro (M9).
- Suporta **mosaicos** e texturas em níveis de detalhe com código próprio (M2).

**Desvantagens**
- Exige **WebGL** (ou WebGPU). Em dispositivos sem aceleração ou com modo de segurança, o **desempenho cai** ou falha (M11). *(o suporte atual a um renderizador de reserva em canvas 2D, na versão vigente, é a verificar)*
- **Mais conceitos** a aprender (texturas, contexto GPU, descarte de recursos), com risco de **vazamento de memória** se mal usado (M7).
- **Tamanho do pacote** maior que bibliotecas simples, mas aceitável e modular (M8).
- **Acessibilidade e hit-testing**: tudo precisa de camada paralela (vale para todas).

### Opção B: Konva (grafo de cena sobre Canvas 2D)
Biblioteca de **Canvas 2D** com **formas, camadas, eventos de arrasto e de toque** prontos e uma API simples.

**Vantagens**
- **Curva de aprendizado baixa** (M7). **Arrastar, selecionar e eventos de toque** prontos (M6).
- Funciona em **qualquer navegador**, sem depender de GPU (M11).
- **Licença MIT**, pacote **menor** (M8, M10). Boa documentação.

**Desvantagens**
- **Desempenho menor** com muitos objetos e imagens grandes, porque usa **Canvas 2D** (M1). Pode não atingir **60 quadros/s com 100 a 300 tokens** em dispositivo intermediário.
- **Máscaras e neblina** são **mais caras** e menos flexíveis (M3).
- Menos adequada a **imagens muito grandes** com níveis de detalhe (M2).

### Opção C: Fabric.js (Canvas 2D orientado a edição de objetos)
- **Vantagens:** manipulação de objetos pronta (selecionar, redimensionar, rotacionar), serialização.
- **Desvantagens:** pensada para **editores gráficos**, com **desempenho** inferior ao do PixiJS em cenas animadas (M1). Pouco adequada para mapa de jogo.

### Opção D: Phaser (framework de jogos 2D)
- **Vantagens:** **muito completo** (cenas, física, animação, entrada, áudio), forte desempenho com WebGL.
- **Desvantagens:** **grande demais** para a necessidade (M8, M7), impõe **estrutura de jogo** que **colide** com Angular e com o servidor autoritativo. **Não recomendada.**

### Opção E: Leaflet ou OpenLayers (mapas em mosaicos)
Bibliotecas de **mapas geográficos**, com **mosaicos**, **zoom** por níveis e **marcadores**.
- **Vantagens:** **imagens enormes por mosaicos** nativos (M2), zoom e arrasto maduros, **marcadores acessíveis** em DOM (M4), leves.
- **Desvantagens:** pensadas para **mapas geográficos**, com **grade, ajuste a grade, tokens arrastáveis em alta frequência e neblina** adaptados "à força" (M3, M1). **Pipeline de mosaicos** exige geração no servidor (que o ADR-008 já prevê, de qualquer forma).

### Opção F: SVG ou DOM (elementos da página)
Tokens como **elementos HTML ou SVG** posicionados com transformações CSS.
- **Vantagens:** **acessibilidade nativa** (elementos focáveis, rótulos, leitores de tela) (M4), eventos e foco **prontos**, simples.
- **Desvantagens:** **desempenho** cai com **centenas de elementos** e animações (M1). **Imagens grandes** e **neblina** por máscaras DOM são **difíceis e lentas** (M3, M2).

### Opção G: híbrida (Canvas/WebGL para o fundo e efeitos; DOM para os tokens)
Fundo, grade e neblina em **PixiJS ou Konva**, e **tokens como elementos DOM** posicionados sobre o canvas, sincronizados com o zoom e o arrasto.
- **Vantagens:** **acessibilidade dos tokens nativa** (foco, rótulo, teclado) (M4), desempenho do **fundo** pela GPU (M1, M2).
- **Desvantagens:** **sincronizar** duas camadas em zoom e arrasto dá trabalho e **limita** o número de tokens por causa do custo do DOM (M1). **Complexidade** de manutenção (M7).

### Opção H: motor 3D (Three.js, Babylon.js)
**Excessivo** para o mapa 2D (M7, M8). Só faria sentido se houvesse **cenário em 3D**, o que **não** é requisito.

### Opção I: Canvas 2D "puro", sem biblioteca
**Controle total** e pacote mínimo, mas **reinventa** hit-testing, camadas, gestos e otimizações (M7). **Não recomendada.**

## 5. Comparação

Notas de 1 (ruim) a 5 (ótimo). Todas as bibliotecas citadas têm **licença permissiva** (M10), a **confirmar** no momento da adoção.

| Critério | A PixiJS | B Konva | C Fabric | D Phaser | E Leaflet/OL | F DOM/SVG | G Híbrida | I Canvas puro |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| M1 Desempenho | 5 | 3 | 2 | 5 | 3 | 2 | 4 | 3 |
| M2 Imagens grandes | 4 | 3 | 2 | 4 | 5 | 1 | 4 | 3 |
| M3 Efeitos e neblina | 5 | 3 | 3 | 5 | 2 | 1 | 4 | 3 |
| M4 Acessibilidade (viabilidade) | 3 | 3 | 3 | 2 | 4 | 5 | 5 | 2 |
| M5 Angular e TypeScript | 4 | 4 | 4 | 3 | 4 | 5 | 4 | 4 |
| M6 Toque e gestos | 4 | 5 | 3 | 4 | 4 | 3 | 3 | 2 |
| M7 Aprendizado e manutenção | 3 | 5 | 4 | 2 | 4 | 5 | 2 | 1 |
| M8 Tamanho do pacote | 3 | 4 | 3 | 1 | 4 | 5 | 3 | 5 |
| M9 Maturidade | 5 | 4 | 3 | 4 | 5 | 5 | 4 | 5 |
| M11 Compatibilidade | 3 | 5 | 5 | 3 | 5 | 5 | 4 | 5 |
| **Soma** | **39** | **39** | **32** | **33** | **40** | **37** | **37** | **33** |

A pontuação **empata** em três candidatos porque cada um é bom em coisas diferentes. O que decide é **o requisito mais difícil**: **60 quadros/s com 100 a 300 tokens em um aparelho intermediário, com neblina de guerra e imagens grandes.** Nesse ponto, a **GPU** (PixiJS) é a única escolha com folga, enquanto o **DOM** (F) e o **Konva** (B) **podem não alcançar** o alvo. A acessibilidade (M4), que penaliza o PixiJS, **precisa de camada paralela de qualquer forma** (seção 3).

## 6. Recomendação

**PixiJS** como renderizador do mapa de combate, com **camada acessível paralela** em DOM, **e uma prova de conceito (spike) no início da Parte C**, com **Konva como plano B**.

### Arquitetura sugerida
1. **Componente Angular fino** (`mapa-combate`) que **cria e destrói** o canvas, **fora da zona do Angular** (ADR-009), e se comunica com a aplicação por **signals** e **eventos**.
2. **Núcleo do mapa em TypeScript puro**, **sem Angular**: modelo da cena, grade, regras de **ajuste à grade**, **transformações** (zoom e arrasto), **reconciliação** com os eventos do servidor (ADR-003). Isso permite **testes unitários** sem navegador (RNF-21) e **trocar a biblioteca** de renderização com custo menor.
3. **Camadas** do renderizador, de baixo para cima: fundo (imagem ou mosaicos), grade, tokens, efeitos (neblina), interface sobre o mapa (marcadores, régua).
4. **Imagens grandes:** o **servidor** gera, na carga (ADR-008): **versão reduzida** para o limite de textura mais comum e, se necessário, **mosaicos com níveis de detalhe**. O cliente escolhe o nível conforme o **zoom** e a **GPU**.
5. **Neblina de guerra (Should):** a área oculta é decidida **no servidor**, que **não envia** ao jogador o que ele não vê (seção 3, ponto 6). A máscara no cliente é **apenas visual**, nunca a única proteção.
6. **Camada acessível (RF-97):**
   - **lista de tokens** (nome, tipo, posição em coordenadas da grade) em um painel **navegável por teclado e leitor de tela**;
   - **atalhos de teclado** para **selecionar**, **mover** (setas, ajuste à grade) e **confirmar**;
   - **região de anúncios** (`aria-live`) para movimentos relevantes, **configurável** para não ser excessiva;
   - **descrição textual do mapa** (texto alternativo do mapa e dos tokens, **obrigatório** no handout e **fortemente sugerido** no mapa, RN do ADR-007 e requisitos).
7. **Fallback:** se **WebGL/WebGPU não estiver disponível**, mostrar **aviso claro** e oferecer **modo reduzido** (por exemplo, **lista de tokens** e **grade simples**) em vez de falha silenciosa. Avaliar o **renderizador de reserva** da biblioteca **(a verificar)**.
8. **Previsão otimista:** o cliente desenha a posição **local imediatamente** e **corrige** quando o servidor confirmar ou rejeitar (ADR-003).
9. **Taxa de envio:** arrasto agrupado a **30 por segundo** (ADR-008), e quadro desenhado a **60 por segundo** com interpolação para tokens de **outros jogadores**.

### Fases
| Fase | Escopo |
|---|---|
| **MVP (Parte C)** | Mapa com fundo, **grade quadrada**, **tokens** (mover, ocultar, controlar), zoom e arrasto, toque, camada acessível, **imagens reduzidas**. |
| **Should** | **Neblina de guerra e áreas ocultas** (RF-99), **mosaicos com níveis de detalhe**, **régua** de distâncias. |
| **Could** | **Grade hexagonal**, desenho e marcadores, **linha de visão**, ordem de iniciativa sobre o mapa. |

### Spike da biblioteca (início da Parte C)
Critérios objetivos, no **cliente de referência** (ADR-008):
1. **60 quadros/s com 100 tokens** (mínimo 30) e arrasto fluido, em tablet e notebook de entrada.
2. **Mapa de 8.192 × 8.192** carregado **sem travar** nem estourar a memória, usando a versão reduzida e, se necessário, mosaicos.
3. **Neblina de guerra** em protótipo (Should) sem queda abaixo de 30 quadros/s.
4. **Gestos de toque** (pinça, arrasto) sem conflito com a rolagem da página.
5. **Camada acessível** funcional (teclado e leitor de tela) sobre o protótipo.
6. **Uso fora da zona do Angular** sem **vazamento de memória** após **abrir e fechar o mapa dezenas de vezes**.
7. **Licença** e **versão** confirmadas.

Se o PixiJS **não atingir** os critérios 1 a 4 de forma estável, adotar **Konva** (Opção B) com **menos tokens e efeitos**, ajustando as metas do ADR-008 por decisão explícita.

## 7. Riscos e consequências

| ID | Risco | Mitigação |
|---|---|---|
| R-MP1 | **Aparelhos sem WebGL ou GPU fraca** deixam o mapa inutilizável. | Detecção e **aviso claro**, **modo reduzido**, testes no cliente de referência, e **Konva** como plano B. |
| R-MP2 | **Vazamento de memória** ao abrir e fechar o mapa (recursos GPU não liberados). | Disciplina de **descarte**, teste automatizado de **abrir e fechar repetidamente**, monitoramento de memória no spike e no CI noturno. |
| R-MP3 | **Estouro de memória** com imagens grandes em celulares e tablets. | **Versões reduzidas e mosaicos** gerados no servidor, **limite de textura** por aparelho, **liberação** de níveis não usados. |
| R-MP4 | **Acessibilidade** tratada como remendo. | Projetar a **camada acessível desde o início**, **testes com leitor de tela** (Helena) e critérios do RNF-01 no aceite do mapa. |
| R-MP5 | **Vazamento de informação** pela neblina (máscara só visual). | **Servidor decide** o que é enviado, **teste de autorização** (RNF-23) que inspeciona o que o cliente do jogador **recebe**. |
| R-MP6 | **Acoplamento** do domínio do mapa à biblioteca. | **Núcleo em TypeScript puro**, a biblioteca só **desenha**. Trocar custa pouco. |
| R-MP7 | **Mudanças de versão maior** da biblioteca quebram o código. | **Fixar versões**, camada de adaptação fina, atualizações planejadas. |
| R-MP8 | **Desempenho em celulares** abaixo do alvo. | Escopo do **celular** = consulta (ADR-008). Mapa completo em **tablet e computador**. |
| **Consequência** | O **servidor** ganha o pipeline de **redução e mosaicos de imagem** (já previsto no ADR-008), e o requisito de **texto alternativo** do mapa e dos tokens. A **camada acessível** passa a ser **parte do escopo** do mapa. | n/a |

## 8. Decisão

Aceita a recomendação da seção 6, com estas confirmações:

1. **Biblioteca:** **PixiJS** como renderizador do mapa, **com prova de conceito (spike)** no início da Parte C, conforme os critérios da seção 6. **Se não se sair bem, adota-se o Konva** (plano B), ajustando as metas do ADR-008 por decisão explícita.
2. **Arquitetura:** **núcleo do mapa em TypeScript puro**, sem Angular, com a biblioteca apenas para **desenhar**. O componente Angular é fino e roda **fora da zona** do framework (ADR-009).
3. **Acessibilidade:** **camada acessível paralela obrigatória no MVP** (lista de tokens, teclado, região de anúncios), com a **descrição textual do mapa fortemente sugerida**.
4. **Imagens grandes:** o **servidor gera versões reduzidas** já no MVP. **Mosaicos com níveis de detalhe** ficam para quando a **neblina de guerra e o zoom** (Should) pedirem.
5. **Sem WebGL:** **reavaliar depois de uma versão 1.0 estável**. O desenvolvedor **considera** ter um **renderizador sem dependência de WebGL como reserva**. **Até lá, no MVP**, o sistema **detecta a falta de suporte** e mostra um **aviso claro**, e a **camada acessível** (lista de tokens e controles de teclado) continua **utilizável**, sem renderizador de reserva completo.
6. **Grades hexagonais** (verticais e horizontais): **depois do MVP**.

### Regras de negócio novas
- **RN-122** O mapa de combate tem **camada acessível obrigatória** (lista de tokens com posição em texto, controle por teclado e anúncios configuráveis) e aceita **texto alternativo** do mapa e dos tokens.
- **RN-123** O servidor gera **versões reduzidas** das imagens de mapa para os limites de textura dos dispositivos. A **neblina de guerra** (Should), quando existir, é **decidida no servidor**, que **não envia** ao jogador a área oculta.

## 9. Pendências

1. **Executar o spike** no início da Parte C, com os sete critérios da seção 6, e registrar o resultado como **adendo** a este ADR.
2. **Renderizador sem WebGL como reserva:** **reavaliar após a 1.0 estável**. Estudar então a opção de um **renderizador em Canvas 2D** (pelo próprio PixiJS, se houver suporte, ou por outra biblioteca).
3. **Pipeline de imagem do servidor:** definir formatos, tamanhos de redução e limites por dispositivo, **junto** com a compressão no cliente (ADR-008, RN-121).
4. **Grade hexagonal** (vertical e horizontal), **mosaicos**, **neblina**, **régua** e **linha de visão**: planejar **depois do MVP**, na ordem da seção 6.

### Perguntas originais (arquivadas)

1. **Aceita o PixiJS como escolha inicial**, com o **spike no início da Parte C** e o **Konva como plano B**?
2. **Aceita separar** o núcleo do mapa em **TypeScript puro**, com a biblioteca apenas para desenhar (custo extra pequeno, grande ganho em testes e troca futura)?
3. **Camada acessível obrigatória** no MVP (lista de tokens, teclado, anúncios), com a **descrição textual do mapa** fortemente sugerida?
4. **Imagens grandes:** aceita que o **servidor gere versões reduzidas** já no MVP, deixando **mosaicos com níveis de detalhe** para quando a **neblina e o zoom** (Should) pedirem?
5. **Sem WebGL:** aceita um **modo reduzido** (lista de tokens e grade simples) em vez de tentar um renderizador completo de reserva?
6. **Grade hexagonal:** fica **Could** (depois do MVP)?
