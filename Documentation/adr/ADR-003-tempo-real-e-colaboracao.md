# ADR-003: Tempo real e colaboração

- **Estado:** **Aceito** (2026-11-29)
- **Data:** 2026-11-29
- **Relacionado:** ADR-001 (C#/.NET, YDotNet, plano B), ADR-002 (log de atualizações, versões imutáveis), ADR-009 (Angular, TipTap + Yjs), RN-14, RN-17, RN-30, RN-52 a RN-54, RN-71 a RN-77, RN-87, RN-90, RN-96, RF-41, RF-42, RF-61, RF-68, RF-91 a RF-99, RNF-03, RNF-09, RNF-23, RNF-26.

## 1. Contexto e problema

O tempo real aparece em **três naturezas diferentes**, que não devem ser forçadas a uma única solução:

| Natureza | Exemplos | Característica | Estratégia natural |
|---|---|---|---|
| **Documentos colaborativos** | Texto rich text de entidades, `conteudo` e `textoMestre`, anotações | Edições concorrentes que precisam **convergir** sem intervenção, inclusive após queda de rede | **CRDT** (Yjs) |
| **Estado autoritativo** | Posição de tokens, visibilidade, fichas, neblina | O servidor decide o estado final (RN-73) | **Comandos e eventos**, servidor como autoridade |
| **Fluxos de eventos** | Chat nos dois canais, rolagens, presença, avisos de permissão | Ordem e entrega a quem tem direito | **Eventos ordenados** pelo servidor |

Restrições principais:
- **Permissões no servidor, inclusive no tempo real** (RN-53): ninguém recebe, por nenhum evento, o que não pode ver. O `textoMestre` nunca chega a quem não é Mestre (RN-30, RN-54).
- **Janela de reconexão de 10 minutos** (padrão, 5 a 10 configurável) com mesclagem automática e revisão manual acima disso (RN-74, RN-75). O servidor revalida permissões ao reconectar (RN-76).
- **Servidor como autoridade** no mapa, nos tokens e nas rolagens (RN-73, UC-63).
- **Campos simples**: "último a escrever vence" com **aviso** a quem foi sobrescrito (RN-72).
- **Foco em desempenho** na Parte C (RN-20) e instalação simples (um processo, sem infraestrutura externa).
- Servidor em **C#/.NET** com **YDotNet**, e cliente **Angular** com **TipTap + Yjs** (ADR-001, ADR-009).

## 2. Critérios de decisão

| # | Critério | Peso |
|---|---|:-:|
| T1 | **Segurança**: autorização por documento, sala e evento, sem vazamentos | Alto |
| T2 | **Latência e desempenho** (mapa, chat, cursores) | Alto |
| T3 | **Robustez de reconexão** e ressincronização | Alto |
| T4 | **Simplicidade** (menos código próprio, um processo, uma conexão) | Alto |
| T5 | **Aderência a Yjs/TipTap** (reaproveitar o ecossistema do cliente) | Médio |
| T6 | **Testabilidade** (clientes simulados, testes de convergência e de permissão) | Alto |
| T7 | **Evolução** (mais usuários, nuvem, vários nós no futuro) | Médio |
| T8 | **Manutenção por uma pessoa** | Alto |

## 3. Decisões em partes

Este ADR tem várias decisões relacionadas. Elas são apresentadas separadas para você escolher parte a parte.

### 3.1 Transporte

#### Opção T-A: SignalR (com protocolo binário MessagePack)
**Vantagens:** grupos nativos (salas), autenticação integrada, **reconexão automática**, cliente TypeScript oficial, fallback de transporte, suporte a *backplane* para escalar depois (T7), bom desempenho e **um só canal** para tudo (T4).
**Desvantagens:** **não reentrega mensagens perdidas** na reconexão (o cliente precisa ressincronizar, o que o CRDT e o número de sequência já resolvem). Camada extra sobre WebSockets. Acopla o cliente ao protocolo SignalR (aceitável).

#### Opção T-B: WebSockets diretos
**Vantagens:** controle total, menor sobrecarga, protocolo próprio ou o do `y-websocket`.
**Desvantagens:** **tudo é feito à mão**: salas, autenticação, batimento, reconexão, limitação de taxa (T4, T8). Mais risco de falhas de segurança.

#### Opção T-C: Dois canais (SignalR para eventos e WebSocket no protocolo padrão do Yjs para documentos)
**Vantagens:** reaproveita **provedores prontos do Yjs** no cliente (T5).
**Desvantagens:** **duas conexões, duas autenticações, duas formas de reconexão**, mais pontos de falha (T4, T1). O servidor teria de implementar o protocolo do Yjs de qualquer forma.

#### Opção T-D: Server-Sent Events + requisições HTTP
**Vantagens:** simples, bom com proxies.
**Desvantagens:** **unidirecional**, ruim para cursores, mapa e latência (T2). Não recomendada.

**Recomendação (3.1): T-A, SignalR com MessagePack, em uma única conexão.** O provedor do Yjs no cliente é um **provedor próprio e fino** sobre SignalR (mensagens binárias de sincronização e presença, definidas pelo protocolo do `y-protocols`), compatível com o TipTap. A **Opção T-C** é o plano B se o provedor próprio se mostrar caro de manter.

### 3.2 Arquitetura de sincronização de documentos (CRDT)

**Modelo proposto:**

1. **Um documento Yjs por campo de texto** (`conteudo` e `textoMestre` de cada entidade são documentos distintos, ADR-002). A **autorização é por documento**.
2. O servidor atua como **relé com persistência**:
   - **Entrada:** o cliente se inscreve num documento. O servidor verifica o papel e a permissão (`ver` ou `alterar`). Sem `ver`, a inscrição é recusada.
   - **Sincronização inicial:** troca de *state vectors* (passos 1 e 2 do protocolo do Yjs).
   - **Atualizações:** cada atualização recebida de quem tem `alterar` é **gravada no log** (ADR-002) e **retransmitida** só aos inscritos do documento.
   - **Quem só pode `ver`** recebe, mas suas atualizações são **rejeitadas** pelo servidor.
3. **O servidor não interpreta o conteúdo** na retransmissão (atualizações são bytes). Usa **YDotNet** apenas para:
   - **compactar** o log em um estado único;
   - **extrair o texto simples** (busca e vínculos);
   - **gerar as versões legíveis** do histórico (ADR-002, RN-77).
4. **Compactação:** por limiar de tamanho ou de tempo, com testes automatizados de convergência após compactação (gatilho 2 do ADR-001).
5. **Versões legíveis do histórico:** criadas ao compactar e após um intervalo de inatividade da edição (por exemplo, alguns minutos), registrando o autor predominante do intervalo (apelido, RN-100).
6. **Limites de segurança:** tamanho máximo de atualização, limite de taxa por conexão e por documento, para impedir abuso. Atualizações malformadas são descartadas, e a conexão pode ser encerrada.
7. **Permissão revogada (RN-76):** o servidor **remove a inscrição imediatamente** e rejeita novas atualizações. **Limitação inevitável:** o que já foi entregue ao navegador do jogador **não pode ser "desentregue"**. A revogação impede o acesso **futuro**, e o cliente é instruído a remover o conteúdo da tela e do cache local. Quem quiser evitar a divulgação de algo não deve liberá-lo.

**Nota sobre o `textoMestre`:** ele **nunca** é inscrito por um não-Mestre. Não há "versão filtrada" do documento: o isolamento é por documento, e não por trecho (RN-29).

### 3.3 Presença e cursores

- **Presença por documento:** usa o mecanismo de *awareness* do Yjs, mas **o servidor só difunde awareness entre inscritos do mesmo documento**. Assim, os cursores do `textoMestre` só aparecem para Mestres (RN-54).
- **Presença por campanha** (lista de quem está online): difundida a todos os participantes da campanha. Revela apenas **quem está conectado**, nunca o que cada um está lendo em conteúdo não liberado.
- **Frequência:** cursores são **limitados em taxa** (agrupados no servidor) para não saturar a rede.
- **Acessibilidade (RNF-01):** os eventos de presença têm representação textual para leitores de tela (anúncios discretos, configuráveis).

### 3.4 Reconexão e janela offline

- **Cliente:** mantém o **documento Yjs local** (e cache, RN-05) com as atualizações ainda não enviadas. A queda de rede não interrompe a edição.
- **Reconexão dentro da janela (padrão 10 min):** o cliente se reinscreve (a autorização é **revalidada**), troca *state vectors* e envia as atualizações pendentes. O CRDT converge sozinho.
- **Reconexão fora da janela:** **não mescla automaticamente** (RN-75). O cliente baixa o estado atual do servidor, mantém as alterações locais em um **documento separado**, e apresenta a tela de **revisão** (manter, descartar, copiar). Só depois de a pessoa decidir é que algo é enviado.
- **Servidor:** registra o **último momento de contato por cliente e documento** para calcular a janela. A janela é **regra de produto** aplicada por servidor e cliente, e não limitação do CRDT.
- **Permissão retirada durante a queda (RN-76):** as atualizações pendentes são **rejeitadas** e o usuário é informado.
- **Eventos e comandos** (mapa, chat): como o SignalR não reentrega mensagens, cada fluxo tem **número de sequência**. Ao reconectar, o cliente pede os eventos posteriores ao seu último número, ou o **estado completo** se estiver muito defasado.

### 3.5 Campos simples (último a escrever vence, com aviso)

- Campos como nome, nome curto, atributos e campos de ficha **não** usam CRDT. Usam **comandos de edição com número de revisão** (concorrência otimista).
- Se a revisão enviada estiver **desatualizada**, o servidor aplica a regra (**o último vence**), grava a versão anterior no histórico (ADR-002) e **avisa** o usuário sobrescrito (RN-72, UC-19).
- Alternativa descartada: usar `Y.Map` para tudo. Ele resolve por "último vence" sem informar o autor sobrescrito, e mistura a regra de permissão por campo com a de documento.

### 3.6 Mapa, tokens, fichas e estado de jogo (servidor autoritativo)

- **Modelo de comandos e eventos:** o cliente envia a **intenção** (ex.: `MoverToken(id, posição)`). O servidor **valida** (o jogador controla o token? a posição é válida? a sessão está ativa?), **aplica** ao estado e **difunde o resultado** (evento) a quem pode ver. O cliente pode **prever** localmente e **reconciliar** com o servidor.
- **Uma "sala" por campanha/sessão**, processada **em ordem** (uma fila por sala). Isso evita *race conditions* sem travas complexas, simplifica a ordenação e é eficiente.
- **Estado ao vivo em memória**, persistido em **lote** e em marcos (ADR-002, risco R-D1).
- **Filtragem por destinatário:** tokens ocultos (e áreas ocultas, no futuro) **não são enviados** a jogadores. O servidor monta cada evento por papel (RN-14, RN-52). Isso é testado por RNF-23.
- **Atualizações de alta frequência** (arrastar token): taxa limitada e agrupamento. O destino final é sempre confirmado pelo servidor.
- **Fichas:** campos simples (3.5) e, se o plugin definir campos de texto longo, documentos CRDT (3.2).
- **Sincronização mundo → campanha (UC-35):** o servidor emite um evento **por entidade** aos participantes que podem vê-la, sem recarregar a campanha (RN-56).

### 3.7 Chat e rolagens

- **Mensagens ordenadas pelo servidor**, com **número de sequência por canal** (jogadores e espectadores) e **entrega só a quem tem direito de leitura** (RN-87). O Espectador escreve apenas no canal dos espectadores. O Mestre pode silenciar, desativar o canal ou desligar a leitura por sessão (RN-90, RN-96) com **efeito imediato**.
- **Rolagens:** o **servidor** gera o resultado com **fonte aleatória criptográfica**, aplicando a regra do plugin. **Rolagens secretas** são enviadas **só ao Mestre** (UC-63). Cada rolagem tem número de sequência e fica registrada.
- **Persistência:** a sessão atual no banco, e as anteriores no armazenamento frio (ADR-002, RN-103).

### 3.8 Autenticação e autorização no tempo real

- A conexão se autentica com a **sessão de login** (RN-85). **O papel e as permissões vêm sempre do servidor**, nunca do cliente.
- **Cada inscrição** (documento, sala, canal) é autorizada no momento do pedido e **revalidada** quando as permissões mudam (revogação, remoção de participante, troca de papel, encerramento de sessão).
- **Encerrar a sessão** de um usuário (RN-85) **derruba suas conexões** imediatamente.
- **Limites:** número de conexões por usuário, tamanho de mensagem, taxa por tipo de evento.

### 3.9 Escala e implantação

- **Um processo, sem infraestrutura externa** no MVP: salas em memória no próprio servidor. Atende às dezenas de usuários por instância (RNF-19).
- **Evolução:** SignalR permite **backplane** (por exemplo, Redis) e salas por afinidade, caso um dia haja vários nós. Não implementar agora.

### 3.10 Testes (RNF-21 a RNF-26)

- **Convergência:** testes automatizados com vários clientes simulados editando concorrentemente, inclusive com **queda e reconexão**, verificando que todos chegam ao mesmo estado.
- **Compactação:** o estado após compactar é idêntico ao do log completo.
- **Permissões no tempo real (RNF-23):** nenhum evento, atualização, presença ou histórico chega a um papel sem direito. **Teste de regressão por tipo de evento.**
- **Janela offline:** casos abaixo e acima do limite, e com permissão revogada durante a queda.
- **Carga e latência (RNF-26):** clientes simulados no mapa e no chat, medindo latência e uso de memória. Metas no ADR-008.

## 4. Comparação do transporte

Notas de 1 (ruim) a 5 (ótimo).

| Critério | T-A SignalR | T-B WebSocket | T-C Dois canais | T-D SSE + HTTP |
|---|:-:|:-:|:-:|:-:|
| T1 Segurança | 5 | 3 | 3 | 4 |
| T2 Latência | 4 | 5 | 4 | 2 |
| T3 Robustez de reconexão | 4 | 2 | 3 | 3 |
| T4 Simplicidade | 5 | 2 | 2 | 4 |
| T5 Aderência a Yjs/TipTap | 3 | 4 | 5 | 2 |
| T6 Testabilidade | 4 | 3 | 3 | 4 |
| T7 Evolução | 5 | 3 | 4 | 3 |
| T8 Manutenção por uma pessoa | 5 | 2 | 2 | 4 |
| **Soma** | **35** | **24** | **26** | **26** |

## 5. Recomendação resumida

1. **Transporte:** **SignalR com MessagePack**, uma conexão por cliente (T-A). Plano B: dois canais (T-C).
2. **Documentos:** **Yjs** com o servidor como **relé com persistência e autorização por documento**, `conteudo` e `textoMestre` em documentos separados. O servidor só usa YDotNet para compactar, extrair texto e gerar versões.
3. **Presença:** *awareness* restrita aos inscritos de cada documento.
4. **Reconexão:** documento local no cliente. Mescla automática até a janela e revisão manual depois dela. Autorização revalidada sempre.
5. **Campos simples:** comandos com número de revisão, "último vence" com aviso.
6. **Mapa e jogo:** **servidor autoritativo**, comandos e eventos, **uma fila por sala**, estado em memória persistido em lote, filtragem por destinatário.
7. **Chat e rolagens:** ordenados e filtrados no servidor, com RNG criptográfico.
8. **Escala:** um processo no MVP, com caminho para *backplane*.

## 6. Riscos e consequências

| ID | Risco | Mitigação |
|---|---|---|
| R-T1 | **Provedor do Yjs próprio** sobre SignalR exige manutenção e pode divergir de atualizações do ecossistema. | Implementar só o necessário (`y-protocols`), com testes de convergência. Plano B: Opção T-C. Validar na **PoC** (ADR-001 e ADR-009). |
| R-T2 | **Vazamento por evento** (um evento novo que esquece o filtro de papel). | Filtro **centralizado** na montagem de eventos por destinatário e **teste obrigatório por tipo de evento** (RNF-23). Revisão de código focada. |
| R-T3 | **Revogação não desentrega** o conteúdo já visto. | Aviso na interface ao liberar conteúdo (visível ao Mestre, boa prática de usabilidade). Documentar a limitação. |
| R-T4 | **Abuso** (mensagens enormes, taxa alta). | Limites de tamanho e taxa, encerramento de conexões abusivas, métricas no log do Administrador. |
| R-T5 | **Estado ao vivo em memória** se perde em queda do servidor. | Persistência em lote e em marcos (início/fim de sessão, ações importantes). Perda máxima limitada e documentada. |
| R-T6 | **Ordem e concorrência** em salas muito movimentadas. | Uma fila por sala, métricas de atraso e teste de carga (RNF-26). |
| R-T7 | **Compactação** com bug pode corromper documentos. | Testes de convergência pós-compactação, **backup do log** antes de compactar por um período, gatilho do plano B (ADR-001). |
| **Consequência** | O ADR-004 (plugins) precisa definir como plugins **expõem comandos e eventos** sem acesso direto ao tempo real. O ADR-008 define latências-alvo e limites. | n/a |

## 7. Decisão

Aceitas as recomendações da seção 5, com as confirmações abaixo:

1. **Transporte:** **SignalR com MessagePack**, uma conexão por cliente, com **provedor próprio e fino do Yjs**. A **opção de dois canais** (T-C) é **mantida como plano B**, a ser avaliada se o provedor próprio se mostrar caro ou instável.
2. **Campos simples:** **comandos com número de revisão**, "último vence" com aviso (e não `Y.Map`).
3. **Revogação de permissão:** aceita a limitação de que o conteúdo já entregue **não pode ser desentregue**. O Mestre é **avisado ao liberar conteúdo**, e a limitação é documentada.
4. **Estado do jogo em memória:** aceita perder, numa queda do servidor, apenas o que ocorreu desde o último ponto de persistência (poucos segundos), com **gravação imediata nos eventos importantes**.
5. **Previsão no cliente:** o **movimento otimista de tokens com reconciliação** **entra no MVP**.
6. **Presença por campanha:** o Mestre pode **ocultar os espectadores** da lista de presença para não distrair os jogadores (**RN-110**).

### Regra de negócio nova
- **RN-110** O Mestre pode **ocultar a presença dos espectadores** para os jogadores (por campanha ou sessão). Espectadores ocultos continuam vendo o que está ao vivo e usando o canal dos espectadores. O Mestre sempre vê todos os presentes.

## 8. Pendências

1. **Validar na PoC** (ADR-001 e ADR-009) o provedor próprio do Yjs sobre SignalR, a compactação e a convergência.
2. **Metas de latência e limites** (taxa, tamanho): ADR-008.
3. **Interface de aviso** ao Mestre ao liberar conteúdo (usabilidade, RF-62).

### Perguntas originais (arquivadas)

1. **Confirma SignalR (com MessagePack)** como transporte único, com o provedor próprio do Yjs, e a Opção T-C como plano B?
2. **Campos simples:** concorda com **comandos com número de revisão** (e não Y.Map) para "último vence com aviso"?
3. **Revogação de permissão:** aceita a limitação de que o que já foi entregue **não pode ser desentregue**, com aviso ao Mestre ao liberar conteúdo?
4. **Estado do jogo em memória:** aceita perder, em queda do servidor, apenas o que aconteceu desde o último ponto de persistência (por exemplo, alguns segundos), com persistência imediata nos eventos importantes?
5. **Previsão no cliente** (movimento otimista de tokens com reconciliação): entra no MVP ou o cliente espera sempre a confirmação do servidor?
6. **Presença por campanha:** pode mostrar a todos quem está online, ou o Mestre deve poder ocultar a lista (por exemplo, espectadores invisíveis)?
