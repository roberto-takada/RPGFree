# ADR-003: Tempo real e colaboração

- **Estado:** **Aceito** (2026-11-29)
- **Relacionado:** RN-14, RN-17, RN-30, RN-52 a RN-54, RN-71 a RN-77, RN-87, RN-90, RN-96, RN-110, RNF-03, RNF-09, RNF-23, RNF-26. Parte dos [ADR-001](ADR-001-stack-e-empacotamento.md), [ADR-002](ADR-002-modelo-de-dados-e-armazenamento.md) e [ADR-009](ADR-009-framework-do-cliente-web.md).

## Contexto

O tempo real tem **três naturezas** que não devem ser forçadas a uma solução só:

| Natureza | Exemplos | Estratégia |
|---|---|---|
| **Documentos colaborativos** | Textos de entidades (`conteudo`, `textoMestre`), anotações | **CRDT** (Yjs): edições concorrentes convergem, inclusive após queda |
| **Estado autoritativo** | Tokens, visibilidade, fichas | **Comandos e eventos**, com o servidor decidindo (RN-73) |
| **Fluxos de eventos** | Chat, rolagens, presença | Eventos **ordenados** e filtrados pelo servidor |

Restrições: **permissões no servidor, inclusive no tempo real** (RN-53); **janela offline de 10 minutos** (RN-74 a RN-76); servidor **autoritativo** no mapa e nas rolagens; "último vence com aviso" em campos simples (RN-72); **foco em desempenho** e **um processo só**, sem infraestrutura externa.

## Decisão

### Transporte
**SignalR com MessagePack**, **uma conexão por cliente**, com **provedor próprio e fino do Yjs** sobre ele (mensagens de sincronização e presença do `y-protocols`). **Plano B:** dois canais (SignalR para eventos e WebSocket no protocolo padrão do Yjs).

### Documentos (CRDT)
- **Um documento Yjs por campo de texto**; a **autorização é por documento**.
- O servidor é **relé com persistência**: ao inscrever, verifica papel e permissão (`ver`/`alterar`); troca *state vectors*; **grava** no log e **retransmite** só aos inscritos; atualizações de quem só pode `ver` são **rejeitadas**. Ele **não interpreta o conteúdo**: usa YDotNet só para **compactar**, **extrair texto simples** e **gerar versões legíveis** do histórico (RN-77).
- **Compactação** por limiar de tamanho ou tempo, com testes de convergência pós-compactação. Limites de **tamanho e taxa** por conexão e documento.
- **Permissão revogada:** o servidor remove a inscrição na hora e rejeita novas atualizações. **Limitação aceita:** o que já foi entregue ao navegador **não pode ser "desentregue"**; o Mestre é **avisado ao liberar conteúdo**.
- O `textoMestre` **nunca** é inscrito por não-Mestre (não há "versão filtrada").

### Presença e cursores
*Awareness* do Yjs **só entre inscritos do mesmo documento**, então os cursores do `textoMestre` só aparecem a Mestres (RN-54). Presença por campanha mostra apenas quem está online. Cursores com **taxa limitada**. O Mestre pode **ocultar os espectadores** da presença (RN-110). Eventos de presença têm **representação textual** para leitor de tela.

### Reconexão e janela offline
O cliente edita **localmente** durante a queda. **Até 10 minutos** (5 a 10, configurável): reinscreve com **autorização revalidada** e o CRDT converge. **Acima**: **não mescla**, baixa o estado do servidor, guarda as alterações locais em documento separado e abre a **revisão** (manter, descartar, copiar). Permissão retirada na queda: edições **rejeitadas** e usuário informado. Eventos e comandos têm **número de sequência** por fluxo, para recuperar o que faltou ou pedir o estado completo (o SignalR não reentrega).

### Campos simples
**Comandos com número de revisão** (concorrência otimista), não `Y.Map`. Revisão desatualizada: vale o último, a versão anterior vai ao histórico e o usuário sobrescrito é **avisado** (RN-72).

### Mapa, tokens e estado de jogo
O cliente envia a **intenção** (`MoverToken`); o servidor **valida** (controle, posição, sessão ativa), **aplica** e **difunde**. O cliente **prevê e reconcilia** (movimento otimista, **no MVP**). **Uma fila por sala**, processada em ordem. **Estado ao vivo em memória**, persistido em lote, aceitando perder só alguns segundos numa queda, com **gravação imediata nos eventos importantes**. **Filtragem por destinatário:** tokens ocultos não são enviados a jogadores. A sincronização mundo → campanha emite um evento **por entidade** (RN-56).

### Chat e rolagens
Mensagens **ordenadas pelo servidor**, com sequência por canal e entrega só a quem pode ler (RN-87). Moderação dos espectadores com **efeito imediato** (RN-90, RN-96). **Rolagens geradas no servidor** com fonte aleatória criptográfica. **Rolagens secretas** só ao Mestre.

### Autenticação e escala
A conexão usa a **sessão de login**. **Papel e permissões vêm sempre do servidor.** Cada inscrição é autorizada no pedido e **revalidada** quando as permissões mudam. Encerrar a sessão **derruba as conexões**. **Um processo** no MVP; o SignalR permite *backplane* no futuro.

### Testes
Convergência com clientes simulados (inclusive com queda e reconexão), compactação, **permissões em todos os eventos** (RNF-23, regressão por tipo de evento), janela offline, e carga e latência (RNF-26; metas no [ADR-008](ADR-008-metas-numericas.md)).

## Alternativas consideradas (transporte)

| Opção | Resumo | Soma* | Por que não |
|---|---|:-:|---|
| **T-A. SignalR** (escolhida) | Grupos, autenticação, reconexão, cliente TypeScript, *backplane* | 35 | n/a |
| T-B. WebSockets diretos | Controle total | 24 | Tudo à mão (salas, autenticação, reconexão): risco e custo |
| T-C. Dois canais | Reaproveita provedores prontos do Yjs | 26 | Duas conexões e duas autenticações. **Plano B** |
| T-D. SSE + HTTP | Simples | 26 | Unidirecional, ruim para cursores e mapa |

\*Notas 1 a 5 em oito critérios (segurança, latência, reconexão, simplicidade, aderência ao Yjs, testes, evolução, manutenção por uma pessoa).

## Consequências e riscos

| Risco | Mitigação |
|---|---|
| **Provedor próprio do Yjs** exige manutenção | Só o necessário do `y-protocols`, testes de convergência, plano B |
| **Vazamento por evento** que esquece o filtro | Filtro **centralizado** na montagem do evento por destinatário e teste obrigatório por tipo |
| **Revogação não desentrega** | Aviso ao liberar, limitação documentada |
| **Abuso** (mensagens enormes, taxa alta) | Limites, derrubada de conexões abusivas |
| **Estado em memória** se perde numa queda | Persistência em lote e nos eventos importantes |
| **Compactação com bug** | Testes de convergência, log antigo mantido por 24 h |

O [ADR-004](ADR-004-plugins-e-sandbox.md) precisa definir como plugins expõem comandos e eventos sem acesso direto ao tempo real.

## Pendências

1. **Validar na PoC** (M1) o provedor do Yjs sobre SignalR, a compactação e a convergência.
2. Metas de latência e limites: [ADR-008](ADR-008-metas-numericas.md).
3. Interface do **aviso ao Mestre** ao liberar conteúdo.
