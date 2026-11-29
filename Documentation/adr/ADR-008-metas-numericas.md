# ADR-008: Metas numéricas

- **Estado:** **Aceito** (2026-11-29), com revisão por marcos
- **Data:** 2026-11-29
- **Relacionado:** todos os ADRs anteriores e os requisitos RNF-09, RNF-10, RNF-19, RNF-21 a RNF-27, RN-74, RN-81, RN-83 a RN-85, RN-103, RN-106, RN-108, RN-109, RN-115.

## 1. Contexto e problema

Vários documentos deixaram valores para depois: latência da mesa, escala por instância, retenção de histórico, parâmetros de segurança, cobertura de testes, navegadores suportados, limites de arquivos. Sem números, **requisitos como "baixa latência" e "foco em desempenho" não são testáveis** (RNF-09, RNF-26).

Este ADR propõe **valores iniciais** e define **como medi-los**. São **hipóteses de trabalho**, **não promessas**: serão **revistos** com dados reais em marcos definidos (seção 9).

### Como ler as metas
Para os valores mais importantes há três níveis:

| Nível | Significado |
|---|---|
| **Mínimo** | Pior valor **aceitável**. Se um release ficar abaixo, **a meta falhou** e há correção antes de lançar. |
| **Alvo** | Valor **esperado** no uso normal. É o que os testes de carga perseguem. |
| **Ambicioso** | Valor **desejável**, sem compromisso. Orienta decisões de projeto. |

## 2. Princípios

1. **Percentis, não médias:** latência medida em **p95** (e p99 como informação). Média esconde travadas.
2. **Perfis de referência:** metas valem para **hardware e rede definidos**, não para "qualquer máquina" (seção 3).
3. **Medir antes de otimizar:** valores só passam de "proposto" a "meta" depois da **PoC** e das primeiras medições.
4. **Sem telemetria:** as medições vêm de **testes automatizados** e de **métricas locais** do servidor, mostradas ao Administrador (RN-69). Nada é enviado ao projeto.
5. **Orçamento, não otimização prematura:** limites servem para **detectar regressões** no CI e para **proteger** o servidor.

## 3. Perfis de referência

### 3.1 Servidor de referência
| Item | Valor |
|---|---|
| **Processador** | 2 núcleos (x64), ~2,5 GHz |
| **Memória** | 2 GB |
| **Disco** | SSD, 10 GB livres |
| **Sistema** | Windows 10/11 x64 ou Linux x64 recente |
| **Rede (rede local)** | Gigabit ou Wi-Fi 5 |
| **Rede (internet)** | **Envio (upload) de 10 Mbps**, latência de ida e volta de 50 ms |

**Plataformas:** Windows 10 (22H2) e 11 x64 e Linux x64 são **alvo (Must)**. **Linux ARM64** (por exemplo, Raspberry Pi) e **macOS** ficam **fora do MVP** e serão considerados **depois** dele.

### 3.2 Cliente de referência
| Item | Valor |
|---|---|
| **Celular** | Android intermediário de ~2020 (4 GB RAM) |
| **Computador** | Notebook de entrada (2 núcleos, 4 GB), navegador atual |
| **Tela mínima** | 320 pixels CSS de largura (reflow, WCAG 1.4.10) |
| **Rede** | 20 Mbps de download, 50 ms |

### 3.3 Perfis de uso (escala)
| Perfil | Descrição | Papel |
|---|---|---|
| **P1 Pequeno** | 1 Mestre, até 6 jogadores, 1 sessão ativa | **Alvo do MVP** |
| **P2 Típico** | Até 30 usuários cadastrados, até 3 sessões simultâneas, até 20 conexões por sessão (inclui espectadores) | **Alvo do MVP** |
| **P3 Grande** | Até 100 usuários cadastrados, até 10 sessões simultâneas | **Tolerado** (pode degradar, sem perder dados) |

## 4. Desempenho e escala

### 4.1 Latência da Parte C (RNF-09)
Medida **ponta a ponta** (do envio no cliente à exibição em outro cliente) em **p95**, no perfil **P2**.

| Interação | Rede local: mínimo / alvo / ambicioso | Internet (50 ms): mínimo / alvo / ambicioso |
|---|---|---|
| **Mensagem de chat** | 250 / 120 / 60 ms | 400 / 250 / 150 ms |
| **Resultado de rolagem** | 300 / 150 / 80 ms | 500 / 300 / 200 ms |
| **Confirmação do servidor ao mover token** | 150 / 80 / 40 ms | 300 / 200 / 120 ms |
| **Token visto por outros jogadores** | 250 / 120 / 60 ms | 450 / 250 / 150 ms |
| **Edição de texto visível a outros** (CRDT) | 300 / 150 / 80 ms | 500 / 300 / 200 ms |
| **Cursores e presença** | 400 / 200 / 100 ms | 600 / 350 / 200 ms |

- **Movimento de token no cliente de quem move:** **imediato** (previsão otimista, RN, ADR-003), com reconciliação.
- **Taxa de atualizações de arrastar token:** no máximo **30 por segundo** por cliente (agrupamento a cada ~33 ms). Cursores: no máximo **20 por segundo**.
- **Reconexão automática:** tentativas com intervalo crescente (0,5 s, 1 s, 2 s, 4 s, 8 s, 16 s, depois 30 s). **Janela de mesclagem automática:** 10 minutos (configurável de 5 a 10, RN-74).
- **Perda de estado do jogo numa queda do servidor:** no máximo **2 segundos** de ações comuns (persistência em lote a cada 2 s). **Eventos importantes** (início e fim de sessão, mudança de permissão, rolagem, mensagem de chat) são gravados **imediatamente**.

### 4.2 Interface e consultas (RNF-10)
| Métrica | Mínimo | Alvo | Ambicioso |
|---|---|---|---|
| **Primeira carga** (tempo até interativo), rede local, cliente de referência | 5 s | 3 s | 1,5 s |
| **Navegação entre páginas** do app (já carregado) | 800 ms | 400 ms | 200 ms |
| **Abrir uma entidade** com texto de 20 mil caracteres | 1 s | 500 ms | 250 ms |
| **Busca** em 5.000 entidades (resultado visível) | 600 ms | 300 ms | 150 ms |
| **Sugestão de vínculo** ao digitar `tipo:` | 300 ms | 150 ms | 80 ms |
| **Fluidez do mapa** (movimento, zoom) com 100 tokens | 30 quadros/s | 60 quadros/s | 60 quadros/s com 300 tokens |

### 4.3 Recursos do servidor (perfil P2)
| Métrica | Mínimo (teto) | Alvo | Ambicioso |
|---|---|---|---|
| **Memória em repouso** | 300 MB | 150 MB | 100 MB |
| **Memória com carga P2** | 1 GB | 600 MB | 400 MB |
| **CPU média com carga P2** (2 núcleos) | 60% | 30% | 15% |
| **Tempo de partida do servidor** | 15 s | 5 s | 2 s |
| **Tamanho do instalador** (comprimido) | 150 MB | 80 MB | 50 MB |

### 4.4 Orçamento de rede (importante para quem hospeda em casa)
Em conexões residenciais, o **envio** (upload) costuma ser o gargalo.

| Item | Meta |
|---|---|
| **Tráfego médio** por cliente durante a sessão (sem imagens) | até **50 kbit/s** |
| **Tráfego do servidor** com 10 clientes (sem imagens) | até **1 Mbit/s** em média |
| **Imagens** | Servidas por **HTTP com cache**, nunca pelo canal de tempo real. **Otimizadas no servidor** (formato **WebP**, redimensionadas) e, se viável, **comprimidas no cliente antes do envio** (RN-121). |
| **Pré-carga** | Ao "puxar" o conteúdo da sessão (UC-60), as imagens são **pré-carregadas** nos clientes **antes** do início, para não sobrecarregar o envio durante o jogo. |

> **Nota prática:** um mapa de 25 MB enviado a 10 jogadores soma **250 MB** de envio. Em um envio de 10 Mbps isso leva **mais de 3 minutos**. Por isso a **otimização e a pré-carga** são requisitos, não luxo.

### 4.5 Limites de tamanho
| Item | Limite inicial |
|---|---|
| **Atualização CRDT individual** | 256 KB |
| **Documento CRDT compactado** | 5 MB |
| **Mensagem do canal de tempo real** | 1 MB (imagens **não** passam por aqui) |
| **Mensagem de chat** | 2.000 caracteres |
| **Texto de uma entidade** (conteúdo, ou texto do mestre) | 500.000 caracteres |
| **Entidades por mundo** | 20.000 (testado até 5.000 no alvo) |
| **Mapa (imagem enviada)** | 25 MB e 8.192 × 8.192 pixels |
| **Handout (imagem)** | 10 MB |
| **Imagem de token** | 2 MB |
| **Pacote de plugin** | 50 MB |
| **Pacote de backup** (`.zip`) | Sem limite fixo. Aviso por espaço em disco. |
| **Espaço em disco** | Aviso ao Administrador a partir de **80%** de uso do volume. |

### 4.6 Compactação e persistência (CRDT)
| Gatilho | Valor |
|---|---|
| **Compactar o log** | Ao passar de **256 KB** ou **200 atualizações**, **30 segundos** após a última edição, ou quando o último cliente sai do documento |
| **Manter o log antigo** após compactar | **24 horas** (rede de segurança, risco R-T7) |
| **Criar versão legível do histórico** | Após **5 minutos** sem edição, ou ao compactar, ou ao fechar o editor |
| **Agrupar edições em uma versão** | Mesmo autor dentro de **5 minutos** |

## 5. Retenção e armazenamento

### 5.1 Versões e snapshots (RN-108)
| Item | Padrão inicial | Faixa configurável (Administrador) |
|---|---|---|
| **Idade máxima (X) de versões antigas** | **180 dias** | 30 dias a "sem limite" |
| **Quantidade máxima (Y) por entidade** | **100 versões** | 10 a "sem limite" |
| **Versão mais recente** | **Sempre mantida** | n/a |
| **Snapshots automáticos** | **30 dias** (decisão do desenvolvedor), sempre preservando o mais recente de cada tipo | 7 a 365 dias |
| **Snapshots manuais** | **Sem expiração automática** | n/a |
| **Backups pré-migração e pré-atualização** | **3 mais recentes** | 1 a 10 |
| **Aviso antes de poda grande** | Mostrar quantidade a ser apagada e pedir confirmação | n/a |

### 5.2 Backup automático da instância (RN-109, opt-in)
| Item | Padrão inicial |
|---|---|
| **Frequência** | **Diária**, desligada por padrão |
| **Retenção** | Últimos **7** backups |
| **Pasta** | Configurável pelo Administrador |

### 5.3 Chat, rolagens e logs
| Item | Padrão inicial | Faixa |
|---|---|---|
| **Sessão mais recente** | Em **cache**, por tempo indeterminado, até ser substituída (RN-103) | n/a |
| **Sessões anteriores (armazenamento frio)** | **90 dias** (RN-106) | Mestre: 7 a 365 dias, ou "nunca apagar" |
| **Aviso antes de apagar sessão antiga** | **7 dias** antes, com opção de baixar | n/a |
| **Registros de segurança** (login, IP) | **90 dias** (RN-115) | 7 a 365 dias |

## 6. Segurança

### 6.1 Senhas e códigos
| Item | Valor inicial |
|---|---|
| **Tamanho da senha** | Mínimo **8**, máximo **128** caracteres, qualquer caractere Unicode |
| **Lista de senhas comuns** | **10.000 mais comuns**, embutida. Também recusa senha igual ao usuário ou apelido |
| **Hash de senha** | **Argon2id**, parâmetros **calibrados** na instalação para levar **250 a 500 ms** na máquina do servidor, com mínimo de **19 MiB** de memória, 2 iterações, 1 de paralelismo |
| **Código de recuperação** | **128 bits** aleatórios, exibido em **grupos** legíveis (~26 caracteres em base 32), guardado só como hash |

### 6.2 Tentativas de login (atraso progressivo, RN-84)
Por **par (conta, origem)**, para que um atacante não atrase o usuário legítimo vindo de outro lugar.

| Falhas seguidas | Atraso antes da próxima tentativa |
|---|---|
| 1 e 2 | nenhum |
| 3 | 1 s |
| 4 | 2 s |
| 5 | 4 s |
| 6 | 8 s |
| 7 | 16 s |
| 8 | 32 s |
| 9 ou mais | **60 s** (teto) |

- **Zera** após login bem-sucedido ou **15 minutos** sem tentativas.
- **Sem bloqueio** de conta (RN-84).
- **Limite por IP:** mais de **10 falhas por minuto** do mesmo IP recebem resposta de "muitas tentativas" (HTTP 429) por **1 minuto**.

### 6.3 Limites de taxa por usuário
| Ação | Limite inicial |
|---|---|
| **Login** | 10 por minuto por IP |
| **Código de recuperação** | 5 por minuto por IP e 10 por hora por conta |
| **Criação de contas** | 20 por hora por Mestre |
| **Mensagens de chat** | 5 por segundo, rajada de 10 |
| **Rolagens** | 5 por segundo |
| **Comandos de token** | 30 por segundo |
| **Edições de campos simples** | 10 por segundo |
| **Uploads** | 10 por minuto |

Excedido o limite, o servidor **descarta com aviso** ao cliente. Abusos repetidos **derrubam a conexão**.

### 6.4 Sessões (RN-81, RN-82)
| Item | Valor |
|---|---|
| **Sessão do Administrador** | Expira com **30 minutos** de inatividade. Faixa: 5 minutos a 8 horas |
| **Outros papéis** | **Sem expiração por inatividade**, com **limite absoluto de 90 dias** (3 meses). Renovação exige novo login (RN-82 revisada) |
| **Dispositivo compartilhado** | Opção no login (RN-120). Sessão curta e limpeza do cache local ao sair (ver 7.4) |
| **Cookies** | `Secure` (com HTTPS), `HttpOnly`, `SameSite=Lax` |

## 7. Qualidade e compatibilidade

### 7.1 Testes (RNF-21 a RNF-27)
| Item | Meta |
|---|---|
| **Cobertura de linhas, geral (núcleo)** | **mínimo 70%**, alvo 80% |
| **Cobertura em módulos críticos** (autorização e permissões, CRDT e compactação, importação e exportação, migrações, avaliador de fórmulas, autenticação) | **mínimo 90%** |
| **Falha de CI** | Queda de cobertura abaixo do mínimo **bloqueia** o merge |
| **Testes ponta a ponta (fluxos críticos)** | 8 fluxos, listados abaixo, **todos verdes** para merge |
| **Duração do CI em cada pull request** | alvo **até 15 min**, teto 25 min |
| **Rotina noturna** | Carga e latência (RNF-26), acessibilidade ampla, migração entre versões, verificação de licenças. Alvo até **60 min** |
| **Acessibilidade automática** | **Zero** violações **graves ou críticas** nas telas principais |

**Fluxos críticos de ponta a ponta:**
1. Setup Wizard até o primeiro mundo.
2. Login, troca de senha e recuperação por código.
3. Criar mundo, entidade, vínculo e árvore genealógica.
4. Publicar campanha, conceder permissão e **ver como jogador** (sem vazamento do Texto do mestre).
5. Edição colaborativa de dois clientes com queda e reconexão (dentro e fora da janela).
6. Baixar e importar backup (com os snapshots antes e depois).
7. Sessão de mesa: chat nos dois canais, rolagem e movimento de token.
8. Ativar e desativar plugin (dados ocultos e restauração).

### 7.2 Testes de carga (RNF-26)
| Cenário | Descrição | Critério |
|---|---|---|
| **C1** | P2: 3 sessões de 20 conexões, atividades típicas, 10 min | Latências no nível **alvo** em p95, sem erros, memória estável |
| **C2** | P3 (tolerado): 10 sessões de 20 conexões, 10 min | Latências no nível **mínimo** em p95, sem perda de dados |
| **C3** | Edição concorrente: 10 editores no mesmo texto, 5 min | **Convergência** total, sem perda de edições |
| **C4** | Queda e retorno de 30% dos clientes | Ressincronização correta dentro e fora da janela |

Execução em **máquina de referência fixa** (não nos executores compartilhados do CI), comparando **tendência** entre versões. Regressão superior a **20%** na latência p95 gera alerta.

### 7.3 Navegadores e dispositivos
| Item | Meta |
|---|---|
| **Desktop** | Duas **últimas versões principais** de Chrome, Edge, Firefox e Safari |
| **Celular** | Duas últimas versões de **Safari (iOS)** e **Chrome (Android)** |
| **Navegadores antigos** | Não suportados. Mensagem clara de atualização |
| **Telas** | De **320** pixels CSS (celular) a monitores largos. Mapa de combate com **foco em tablet e computador**, celular **adequado ao uso** de consulta, fichas e chat |
| **Acessibilidade** | **WCAG 2.2 AA** em todas as telas (RNF-01) |
| **Idiomas** | PT-BR e EN, **100%** das telas traduzidas no MVP (RNF-15) |

### 7.4 Cache local do cliente (RN-05)
| Item | Meta |
|---|---|
| **Salvamento de rascunho** | A cada **2 segundos** de edição, ou a cada alteração relevante |
| **Espaço do cache de rascunhos e documentos** | Até **200 MB** por navegador e usuário, com **limpeza** dos mais antigos |
| **Retenção de rascunhos não enviados** | **30 dias** |
| **Limpeza no encerramento de sessão** | Rascunhos e conteúdo de **campanhas** são removidos ao **encerrar a sessão** em dispositivo marcado como **compartilhado** (opção do login) |

## 8. Como medir

| Meta | Como |
|---|---|
| **Latências ponta a ponta** | Clientes simulados (robôs) com relógio sincronizado, medindo o tempo do envio à recepção. Cenários C1 a C4. |
| **Recursos do servidor** | Contadores nativos da plataforma, expostos no painel do Administrador (local). |
| **Interface** | Testes de navegador automatizados com orçamento por página e verificação de acessibilidade (axe ou equivalente). |
| **Tamanho do instalador** | Verificação no CI de release. Falha se passar do **mínimo** (teto). |
| **Cobertura** | Relatório do CI. |
| **Segurança** | Testes automatizados de força bruta, limites de taxa, cabeçalhos e origem (RNF-05). |
| **Retenção** | Testes que simulam o tempo e verificam a poda (preservando versões referenciadas por snapshots). |

## 9. Marcos de revisão das metas

| Marco | O que revisar |
|---|---|
| **Fim da PoC** (ADR-001, ADR-009) | Latência do CRDT e da edição colaborativa, tamanho do binário e tempo de partida |
| **Fim da Parte A** | Interface, busca, tamanhos de documento e de mundo |
| **Fim da Parte B** | Sincronização por entidade, permissões em escala e retenção |
| **Meio da Parte C** | Latência do mapa, chat e rolagens, orçamento de rede, carga C1 a C4 |
| **Antes do MVP** | **Congelar** as metas do MVP. Documentar o que ficou abaixo do **alvo**, mas acima do **mínimo** |

## 10. Recomendação e riscos

### Recomendação
Adotar as **metas das seções 3 a 7 como valores iniciais**, com os **três níveis** (mínimo, alvo, ambicioso) nos itens de desempenho, e **revisá-las nos marcos da seção 9**. O **mínimo** vira **critério de bloqueio de release**. O **alvo** orienta a engenharia.

### Riscos
| ID | Risco | Mitigação |
|---|---|---|
| R-M1 | **Metas fora da realidade**, sem medição prévia. | Tratá-las como hipóteses, revisar nos marcos, e começar as medições **na PoC**. |
| R-M2 | **Medição instável** no CI compartilhado. | Máquina de referência fixa para carga, **tendência** e não valor absoluto. |
| R-M3 | **Envio doméstico** (upload) como gargalo. | Orçamento de rede, otimização de imagem, **pré-carga**, guia de expectativas (ADR-006). |
| R-M4 | **Atraso de login** de 60 s irritar usuários legítimos. | Contar por par (conta, origem), zerar com sucesso, mensagem clara de tempo restante. |
| R-M5 | **Cobertura alta** vira meta vazia (testes sem valor). | Foco nos **módulos críticos** e nos fluxos de ponta a ponta, revisão de qualidade dos testes. |
| R-M6 | **Limites** atrapalham casos legítimos (mapas grandes). | Limites **configuráveis** pelo Administrador, dentro de tetos de segurança. |
| **Consequência** | As metas viram **critérios de aceite** dos requisitos RNF-09, RNF-10, RNF-19, RNF-26 e RNF-27, e entram na **Definição de Pronto** do projeto. | n/a |

## 11. Decisão

Aceitas as metas das seções 3 a 7 como **valores iniciais**, com os **ajustes** abaixo:

1. **Escala:** o **perfil P2 Típico**, com o **servidor de referência**, é o alvo do **MVP**.
2. **Latências:** aceitos os três níveis. O **mínimo** é **critério de bloqueio de release**.
3. **Snapshots automáticos:** retenção de **30 dias** (ajuste em relação à proposta).
4. **Retenção de versões:** **X = 180 dias**, **Y = 100 versões**, conforme a proposta.
5. **Segurança:** aceito o **atraso progressivo com teto de 60 s** como suficiente para este tipo de aplicação, e o **Argon2id calibrado**.
6. **Sessões:**
   - **Administrador:** expira em **30 minutos** de inatividade (configurável).
   - **Demais papéis:** **limite absoluto de 90 dias** (3 meses) em vez de 1 ano (RN-82 revisada).
   - **Dispositivo compartilhado:** **entra como funcionalidade** (RN-120), com sessão curta e limpeza do cache local ao sair.
7. **Cobertura de testes:** **70% geral** e **90% nos módulos críticos**.
8. **Plataformas:** **somente Windows x64 e Linux x64** no MVP. **Linux ARM64**, macOS e outras **só depois do MVP**.
9. **Limites de arquivo:** mapa 25 MB, handout 10 MB, token 2 MB, conforme a proposta. **Avaliar** a **compressão de imagens no lado de quem envia**, convertendo, por exemplo, PNG em WebP antes do envio (RN-121).
10. **Celular:** o **mapa de combate** foca em **tablet e computador**, e o **celular** serve para **consulta, ficha e chat**.

### Regras de negócio novas e revisadas
- **RN-82 (revisada)** As sessões de Mestre, Jogador e Espectador **não expiram por inatividade**, mas têm **limite absoluto de 90 dias**, após o qual exigem novo login.
- **RN-120** No login, o usuário pode marcar **"dispositivo compartilhado"**. Nesse caso a sessão tem **expiração curta por inatividade** (padrão: **2 horas** de inatividade e **12 horas** no total, configuráveis pelo Administrador), o navegador **não guarda a senha nem a sessão** além disso, e o **cache local** (rascunhos e conteúdo de campanhas) é **apagado ao sair**.
- **RN-121** *(a avaliar)* O cliente pode **comprimir e converter imagens antes de enviar** (por exemplo, PNG para WebP), reduzindo o envio e o espaço. O **servidor sempre valida e reotimiza** a imagem e **nunca confia no cliente**. Ver pendência 1.

## 12. Pendências

1. **Compressão de imagens no cliente (RN-121):** avaliar **suporte de codificação WebP/AVIF nos navegadores** (o suporte de codificação varia, principalmente no Safari), **uso de CPU em celulares**, e **qualidade** (opção sem perdas para mapas). Considerar **manter o original** como opção, **remover metadados** (EXIF, privacidade) e **fallback para o servidor** quando o navegador não codificar. Decidir na **Parte C** com medições, junto com o ADR-010.
2. **Valores do dispositivo compartilhado (RN-120): RESOLVIDA (2026-11-29).** Confirmados **2 horas de inatividade e 12 horas no total** como padrão, configuráveis pelo Administrador.
3. **Medições iniciais** na **PoC** (ADR-001, ADR-009) para validar as latências do CRDT e o tamanho do binário.
4. **Máquina de referência fixa** para carga (RNF-26): definir onde roda.

### Perguntas originais (arquivadas)

1. **Perfis de escala (P1 a P3):** o **P2 Típico** (30 usuários, 3 sessões, 20 conexões) representa o seu público? Quer outro número?
2. **Latências:** aceita os **três níveis** (mínimo, alvo, ambicioso) e o uso do **mínimo** como **critério de bloqueio**?
3. **Retenção:** aceita **X = 180 dias**, **Y = 100 versões** e **snapshots automáticos: 10 ou 30 dias**?
4. **Segurança:** aceita o **atraso progressivo** da seção 6.2 (teto de **60 s**) e **Argon2id calibrado** (250 a 500 ms)?
5. **Sessões dos demais papéis:** manter **sem expiração por inatividade**, mas com **limite técnico absoluto** (por exemplo, **1 ano**), e a opção **"dispositivo compartilhado"** (7.4)? Ou **sem limite algum**?
6. **Cobertura:** aceita **70% geral** e **90% nos módulos críticos**?
7. **Plataformas:** aceita **Linux ARM64** (Raspberry Pi) como **Should** e **macOS fora do MVP**?
8. **Limites de arquivos** (mapa 25 MB, handout 10 MB, token 2 MB): adequados?
9. **Tela do celular:** aceita que o **mapa de combate** tenha foco em **tablet e computador**, com o **celular adequado a consulta, ficha e chat**?
