# ADR-010: Biblioteca do mapa de combate

- **Estado:** **Aceito** (2026-11-29), condicionado ao spike no início da Parte C
- **Relacionado:** RN-52, RN-73, RN-121 a RN-123, RF-95, RF-97, RF-98, RF-99, RNF-01, RNF-09, RNF-24, RNF-26. Parte dos [ADR-003](ADR-003-tempo-real-e-colaboracao.md), [ADR-008](ADR-008-metas-numericas.md) e [ADR-009](ADR-009-framework-do-cliente-web.md).

## Contexto

O mapa é o componente mais exigente da Parte C. No MVP precisa de **imagem de fundo grande** (até 25 MB e 8.192 × 8.192 px) com zoom e arrasto, **grade quadrada** com ajuste dos tokens, **tokens** (mover, ocultar, controlar), atualização em **tempo real** com **previsão otimista**, **acessibilidade** (RF-97) e **toque**. No celular o uso é de consulta. Depois do MVP: neblina de guerra, régua, desenho, **grade hexagonal** (vertical e horizontal) e linha de visão.

**Metas** ([ADR-008](ADR-008-metas-numericas.md)): **60 quadros/s com 100 tokens** (mínimo 30; ambicioso 300 tokens), movimento **imediato** para quem move, 20 conexões por sessão, cliente de referência **Android intermediário de 2020**.

**Pontos técnicos:**
- **Canvas não é acessível:** qualquer biblioteca exige uma **camada acessível paralela** em DOM (RNF-01).
- **Limite de textura da GPU:** muitos aparelhos limitam a 4.096 × 4.096. Uma imagem de 8.192 × 8.192 ocupa **256 MB** descomprimida, então o **servidor** deve gerar **versões reduzidas** (e, depois, mosaicos).
- O mapa roda **fora da zona do Angular** ([ADR-009](ADR-009-framework-do-cliente-web.md)).
- **Tokens ocultos não chegam** ao cliente do jogador ([ADR-003](ADR-003-tempo-real-e-colaboracao.md)), e a **neblina de guerra é decidida no servidor**: uma máscara só visual deixaria "enxergar" por inspeção do navegador.

## Decisão

1. **PixiJS** como renderizador, com **spike no início da Parte C**. Se não atingir os critérios, vale o plano B, **Konva**, ajustando as metas do ADR-008 por decisão explícita.
2. **Núcleo do mapa em TypeScript puro**, sem Angular (modelo da cena, grade, ajuste à grade, transformações, reconciliação com os eventos do servidor), com a biblioteca **só para desenhar**. O componente Angular é fino. Isso permite **testes sem navegador** e **trocar a biblioteca** com custo menor.
3. **Camada acessível obrigatória no MVP** (RN-122): lista de tokens com posição em texto, atalhos de teclado (selecionar, mover, confirmar), região `aria-live` configurável, **texto alternativo** do mapa e dos tokens (fortemente sugerido no mapa, obrigatório em handouts).
4. **Imagens grandes:** o servidor gera **versões reduzidas** já no MVP (RN-123); **mosaicos com níveis de detalhe** só quando neblina e zoom pedirem.
5. **Sem WebGL:** no MVP, o sistema **detecta a falta de suporte** e mostra **aviso claro**; a camada acessível continua utilizável. Um **renderizador de reserva** sem WebGL será **reavaliado depois da 1.0**.
6. **Grade hexagonal:** **depois do MVP**.
7. **Previsão otimista** no cliente com reconciliação; arrasto agrupado a **30 por segundo**; quadro a 60 por segundo com interpolação para tokens de outros jogadores.

| Fase | Escopo |
|---|---|
| **MVP** | Fundo, grade quadrada, tokens (mover, ocultar, controlar), zoom e arrasto, toque, camada acessível, imagens reduzidas |
| Should | Neblina de guerra e áreas ocultas (RF-99), mosaicos, régua |
| Could | Grade hexagonal, desenho e marcadores, linha de visão, iniciativa sobre o mapa |

### Critérios do spike (cliente de referência)
1. **60 quadros/s com 100 tokens** (mínimo 30) e arrasto fluido, em tablet e notebook de entrada.
2. Mapa de **8.192 × 8.192** sem travar nem estourar memória, com a versão reduzida e, se preciso, mosaicos.
3. **Neblina** em protótipo sem cair abaixo de 30 quadros/s.
4. **Gestos de toque** (pinça, arrasto) sem conflito com a rolagem da página.
5. **Camada acessível** funcional (teclado e leitor de tela).
6. Uso **fora da zona do Angular** sem **vazamento de memória** após abrir e fechar o mapa dezenas de vezes.
7. **Licença e versão** confirmadas.

## Alternativas consideradas

| Opção | Resumo | Soma* | Observação |
|---|---|:-:|---|
| **A. PixiJS** | Renderização 2D na GPU (WebGL/WebGPU), máscaras e filtros | 39 | **Escolhida**: única com folga para 100 a 300 tokens com neblina |
| B. Konva | Canvas 2D, simples, toque pronto | 39 | **Plano B**: desempenho menor com muitos objetos |
| C. Fabric.js | Edição de objetos | 32 | Pensada para editores, não para cenas animadas |
| D. Phaser | Framework de jogos | 33 | Grande demais, estrutura que colide com Angular |
| E. Leaflet/OpenLayers | Mosaicos nativos, marcadores em DOM | 40 | Pensadas para mapas geográficos; grade, tokens e neblina seriam adaptados à força |
| F. SVG/DOM | Acessibilidade nativa | 37 | Cai com centenas de elementos e imagens grandes |
| G. Híbrida (GPU + tokens em DOM) | Tokens acessíveis nativamente | 37 | Sincronizar duas camadas é trabalhoso e limita tokens |
| H. Motor 3D | n/a | n/a | Excessivo para um mapa 2D |
| I. Canvas puro | Controle total | 33 | Reinventa camadas, gestos e otimizações |

\*Notas 1 a 5 em dez critérios (desempenho, imagens grandes, efeitos, acessibilidade, Angular e TypeScript, toque, aprendizado, pacote, maturidade, compatibilidade). A pontuação **empata** entre três candidatos. Decidiu o **requisito mais difícil**: 60 quadros/s com 100 a 300 tokens, neblina e imagens grandes, em aparelho intermediário. Todas têm licença permissiva (a confirmar).

## Consequências e riscos

| Risco | Mitigação |
|---|---|
| **Sem WebGL ou GPU fraca** | Aviso claro, camada acessível, Konva como plano B, reserva após a 1.0 |
| **Vazamento de memória** da GPU | Disciplina de descarte e teste de abrir e fechar repetidamente |
| **Estouro de memória com imagens grandes** | Versões reduzidas no servidor, limite de textura por aparelho |
| **Acessibilidade como remendo** | Camada acessível desde o início, testes com leitor de tela (Helena) |
| **Vazamento pela neblina** | O servidor decide o que enviar (teste de autorização, RNF-23) |
| **Acoplamento ao domínio** | Núcleo em TypeScript puro |
| **Versões maiores quebram o código** | Fixar versões e camada de adaptação fina |

## Pendências

1. **Executar o spike** no início da Parte C e registrar o resultado como adendo a este ADR.
2. **Renderizador sem WebGL** como reserva: reavaliar após a 1.0.
3. **Pipeline de imagem do servidor** (formatos, reduções, limites por dispositivo), junto com a compressão no cliente (RN-121, [ADR-008](ADR-008-metas-numericas.md)).
4. **Grade hexagonal, mosaicos, neblina, régua e linha de visão:** depois do MVP.
