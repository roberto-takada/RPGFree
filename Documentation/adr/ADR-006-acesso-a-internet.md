# ADR-006: Acesso pela internet e mitigação de exposição

- **Estado:** **Aceito** (2026-11-29), com escopo do MVP restrito
- **Data:** 2026-11-29
- **Relacionado:** ADR-001 (servidor .NET, instalação por usuário), ADR-003 (SignalR/WebSockets), ADR-005 (atualização manual no MVP), RN-23, RN-25, RN-27, RN-69, RN-84, RN-85, RN-94, RN-95, RN-97, RN-112, R-05, R-06, RF-04 a RF-07, RNF-03, RNF-05, RNF-08.

## 1. Contexto e problema

O RPGFree é **self-hosted**. Para jogar com amigos que **não estão na mesma rede**, o servidor do Mestre precisa ser alcançado pela internet. Isso é o que mais **aumenta o risco** do projeto (R-05): um servidor aberto à internet é varrido por robôs, ataques de senha e exploração de falhas, e o público-alvo (Marina, Joãozinho) **não tem conhecimento para operar isso com segurança**.

### O que já está decidido
- **No MVP, o Setup Wizard só configura "só neste computador" e "rede local"** (RN-95). A abertura para a internet pelo Wizard é **Could Have** (RN-94).
- Para convidar amigos **fora da rede local** no MVP, o sistema oferece **guia na documentação e na ajuda contextual**, com as opções, os riscos e a hospedagem em nuvem (RN-97).
- **Hospedagem em nuvem pelo Mestre** é prevista (RN-23).
- **Sem telemetria**, sem serviços operados pelo projeto que coletem dados (RN-69). O projeto **não quer ampliar** o escopo de segurança, LGPD e moderação (RN-27).
- **Atraso progressivo de login** (RN-84), **sessões encerráveis** (RN-85), instalação **por usuário** (RN-112).

### O que este ADR decide
1. **Quais caminhos** de acesso remoto o projeto **documenta e suporta**, e **em que ordem**.
2. **O que o próprio servidor deve garantir** para ser exposto com um mínimo de segurança (independentemente do caminho).
3. **Como tratar HTTPS e endereço** para usuários leigos.
4. **O que um futuro Wizard** (RN-94) poderia automatizar, sem implementá-lo agora.

## 2. Critérios de decisão

| # | Critério | Peso |
|---|---|:-:|
| X1 | **Segurança**: menor superfície exposta, tráfego protegido | Alto |
| X2 | **Funciona atrás de CGNAT** e de roteadores comuns | Alto |
| X3 | **Simplicidade para o Mestre leigo** | Alto |
| X4 | **Simplicidade para os jogadores** (idealmente, só abrir um link) | Alto |
| X5 | **Privacidade e LGPD** (quem vê o tráfego e os metadados) | Alto |
| X6 | **Custo** para o Mestre | Médio |
| X7 | **Risco de dependência** de terceiros (termos de uso, mudanças, indisponibilidade) | Médio |
| X8 | **Esforço do projeto** (código a manter) | Alto |
| X9 | **Coerência com o princípio** "funciona offline e sem serviço do projeto" | Alto |

## 3. Fatos técnicos relevantes

1. **CGNAT:** muitos provedores residenciais não dão IP público ao cliente. Nesse caso, **abrir portas no roteador não funciona**, por mais que o Mestre acerte a configuração.
2. **IP que muda:** mesmo com IP público, ele pode mudar. É preciso um **nome (domínio)** que acompanhe o IP (DNS dinâmico).
3. **HTTPS exige nome:** certificados de confiança (por exemplo, Let's Encrypt) são emitidos para **nomes de domínio**, não para IPs privados.
4. **Rede local usa HTTP simples** (ou HTTPS com certificado que o navegador não confia). Em HTTP, senhas trafegam **sem cifra** na rede local, e o navegador **restringe APIs** que exigem "contexto seguro" (por exemplo, service workers e PWA, fora de `localhost`). O MVP deve **evitar depender dessas APIs** na rede local.
5. **UPnP/NAT-PMP** (abertura automática de portas) existe, mas **muitos roteadores o desativam** e ele é **visto como um risco** (qualquer programa da rede pode abrir portas).
6. **Túneis de terceiros** não abrem portas: o servidor faz uma **conexão de saída** a um serviço, que repassa o tráfego. Atravessam CGNAT e entregam HTTPS e nome. Em contrapartida, **o tráfego passa pelo terceiro** e depende dos **termos do serviço**.
7. **Redes privadas virtuais em malha** (mesh VPN) conectam **só os dispositivos autorizados**, sem expor nada à internet pública, mas **cada jogador precisa instalar um programa e ter conta** no serviço.
8. **Nuvem (VPS)** dá IP público e estável, mas o Mestre vira **administrador de um servidor exposto**.
9. **Servidor exposto** sofre **varreduras imediatas**. Mesmo um serviço sem divulgação é encontrado em minutos.

## 4. Opções de conectividade

### Opção A: redirecionamento de portas manual (guiado)
O Mestre abre uma porta no roteador e compartilha o IP ou um nome de DNS dinâmico.
- **Vantagens:** sem terceiros no tráfego (X5), sem custo (X6), o jogador só abre um link (X4), sem esforço de código (X8).
- **Desvantagens:** **não funciona com CGNAT** (X2), exige **configurar roteador, IP fixo ou DNS dinâmico e HTTPS** (X3), **expõe o servidor diretamente** (X1).

### Opção B: abertura automática de portas (UPnP/NAT-PMP) pelo Wizard
- **Vantagens:** muito mais simples para o Mestre (X3).
- **Desvantagens:** **não funciona com CGNAT** (X2), muitos roteadores **bloqueiam** (R-06), **segurança fraca** (X1). Ainda exige nome e HTTPS. Reforça a exposição sem o usuário perceber. **Não recomendada.**

### Opção C: túnel de terceiros (conexão de saída, sem abrir portas)
Exemplos de classes de serviço: túneis de empresas de CDN/redes, serviços de túnel por linha de comando, túneis integrados a redes privadas, e **túneis autohospedados** (por exemplo, `frp`, `rathole`, `bore`) em um VPS barato.
- **Vantagens:** **atravessa CGNAT** (X2), **sem abrir portas** (X1), entrega **nome e HTTPS** prontos, o jogador só abre um link (X4), simples para o Mestre (X3).
- **Desvantagens:** o **tráfego passa por um terceiro**, que pode ver metadados e, em geral, o conteúdo (o HTTPS termina no serviço), o que pesa em **privacidade e LGPD** (X5). **Dependência de termos de uso** e de planos gratuitos que mudam (X7). Pode exigir **conta** do Mestre. Alguns serviços **restringem** tráfego de mídia pesada ou WebSockets em planos gratuitos.

### Opção D: rede privada em malha (mesh VPN) entre Mestre e jogadores
Exemplos de classes: serviços de rede em malha baseados em WireGuard, com opções **autohospedáveis**.
- **Vantagens:** **nada exposto à internet pública** (X1), tráfego **cifrado ponta a ponta** entre dispositivos, atravessa CGNAT (X2), boa privacidade (X5).
- **Desvantagens:** **cada jogador instala um programa e cria conta** (X4), o que é uma barreira para pessoas como a Dona Lúcia. Dependência do serviço (X7). Os jogadores acessam por endereço privado, e o **HTTPS** depende dos recursos do serviço (X3).

### Opção E: hospedagem em nuvem pelo Mestre (VPS ou similar)
O servidor roda em uma máquina na internet, com IP público e nome de domínio. O RPGFree inclui **HTTPS automático** (certificado emitido e renovado pelo servidor quando há um domínio).
- **Vantagens:** **IP estável**, sem CGNAT (X2), o jogador só abre um link (X4), **funciona sem o computador do Mestre ligado**, sem terceiro no tráfego além do provedor da máquina.
- **Desvantagens:** **custo mensal** (X6), o Mestre vira **administrador de um servidor exposto** (X1, X3), o que é a persona Rafael, e **não** a Marina ou o Joãozinho. Exige **manter o servidor atualizado** (ADR-005, atualização manual no MVP).

### Opção F: serviço de retransmissão operado pelo projeto ("RPGFree Relay")
O projeto operaria um relé central que conecta Mestres e jogadores.
- **Vantagens:** a experiência mais simples para o leigo (X3, X4), atravessa CGNAT (X2).
- **Desvantagens:** **o projeto passa a operar infraestrutura, tráfego e dados** (LGPD, segurança, moderação, custos, disponibilidade), **contra RN-27 e RN-69** (X5, X7, X8, X9). **Rejeitada** por ora.

### Opção G: conexão ponto a ponto no navegador (WebRTC)
**Rejeitada:** o servidor autoritativo e o estado centralizado (ADR-003) não se encaixam, e exigiria infraestrutura de sinalização e retransmissão (a Opção F).

## 5. Comparação

Notas de 1 (ruim) a 5 (ótimo).

| Critério | A Port-forward | B UPnP | C Túnel de terceiro | D Mesh VPN | E Nuvem | F Relay do projeto |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| X1 Segurança | 2 | 1 | 4 | 5 | 3 | 3 |
| X2 Atrás de CGNAT | 1 | 1 | 5 | 5 | 5 | 5 |
| X3 Simplicidade ao Mestre | 2 | 4 | 4 | 3 | 2 | 5 |
| X4 Simplicidade aos jogadores | 5 | 5 | 5 | 2 | 5 | 5 |
| X5 Privacidade | 5 | 5 | 2 | 3 | 4 | 1 |
| X6 Custo | 5 | 5 | 3 | 4 | 2 | 1 |
| X7 Dependência de terceiros | 5 | 4 | 2 | 3 | 4 | 1 |
| X8 Esforço do projeto | 5 | 3 | 3 | 4 | 3 | 1 |
| X9 Coerência com os princípios | 5 | 4 | 3 | 4 | 5 | 1 |
| **Soma** | **35** | **28** | **31** | **33** | **33** | **23** |

**Não há vencedor único.** Cada caminho serve a um **perfil e a uma situação** diferentes, e a pontuação reflete as trocas entre segurança, simplicidade e privacidade. O que decide é o **cenário do Mestre**.

## 6. Recomendação

### 6.1 Princípio: o caminho recomendado depende do cenário

| Cenário | Caminho recomendado | Observação |
|---|---|---|
| **Todos na mesma casa ou rede** | **Modo rede local** (RN-95) | Sem exposição. Padrão do Wizard. |
| **Amigos remotos, Mestre leigo, grupo pequeno e fixo** | **Rede em malha (D)**, com opção de **túnel (C)** se os jogadores não puderem instalar nada | Nada exposto no caso D. Aviso de privacidade no caso C. |
| **Mestre avançado, grupo grande ou jogo constante** | **Nuvem (E)**, com HTTPS automático | É a forma "correta" de ficar público, com as responsabilidades de operar o servidor. |
| **Mestre avançado com IP público** | **Port-forward manual (A)** + proxy reverso, com HTTPS | Só com o **modo exposto** ligado (6.3). Documentado como avançado. |

A **Opção B (UPnP)** **não será oferecida**, e a **Opção F** fica **rejeitada**.

### 6.2 Entrega em fases

**MVP (sem automação):**
1. **Guia** (documentação e ajuda contextual, RN-97) com a **tabela de cenários** acima, os riscos de cada caminho e **passo a passo** para **D**, **C** e **E**, e instruções avançadas para **A**.
2. **Modos de escuta** do servidor: **só neste computador** (`127.0.0.1`), **rede local**, e **público** (explícito, desligado por padrão) (RN-95).
3. **Linha de base de segurança** do servidor (6.3), **obrigatória** desde o MVP, porque a nuvem (Opção E) e o port-forward (Opção A) já são possíveis manualmente.
4. **Suporte a HTTPS** no servidor (6.4).

**Depois do MVP (Wizard, RN-94, Could):**
- Integração guiada do Wizard com **um** caminho (provavelmente **D** ou **C**), depois de pesquisar **termos de uso, privacidade e custo** dos serviços candidatos, e de decidir se algum merece **suporte oficial** ou só documentação.
- **Teste de alcance**: um botão em que **o usuário** pede a um **amigo** para abrir o endereço, ou, se o usuário **consentir explicitamente**, um teste feito por serviço externo (que **revelaria o IP**). Sem telemetria (RN-69).
- **Assistente de nuvem**: script de instalação para um VPS com HTTPS automático.

### 6.3 Linha de base de segurança do servidor ("modo exposto")

Aplicável sempre que o servidor escutar além do `localhost`. O que pode ser **sempre ativo** deve estar ativo, e o que depende do modo é **reforçado** quando o modo público está ligado.

| Área | Medida |
|---|---|
| **Autenticação** | Atraso progressivo (RN-84), política mínima de senha (RN-83), **sessões encerráveis** (RN-85). Mensagens de erro **genéricas**. |
| **Limites** | **Limite de taxa** por IP e por conta nos pontos sensíveis (login, recuperação, criação de conta), **limite de conexões** e de tamanho de mensagem (ADR-003). |
| **Painel do Administrador** | Opção **"acesso do Administrador só da rede local"**, **ligada por padrão no modo público**. O Administrador acessa de longe só ao desligar essa proteção. |
| **Cabeçalhos web** | CSP restritiva, HSTS quando em HTTPS, `X-Content-Type-Options`, `Referrer-Policy`, cookies `Secure`, `HttpOnly` e `SameSite`. |
| **Origem** | Verificação de **origem** em WebSockets/SignalR e **CORS restrito**. Proteção contra CSRF. |
| **Registro** | **Registro de tentativas de login** e de eventos de segurança, visível ao Administrador, **sem dados sensíveis** (RNF-18). |
| **Avisos** | Painel do Administrador mostra o **modo de escuta atual**, se está **exposto**, se o **HTTPS está ativo**, e **alertas** quando algo é arriscado (por exemplo, "público sem HTTPS"). |
| **Padrões seguros** | O servidor **nunca** inicia em modo público sem **ação explícita**. O Setup Wizard **não** oferece essa opção no MVP. |
| **Atualização** | Aviso (documentação) de que servidores expostos **devem ser atualizados** (ADR-005). Mais um motivo para a verificação opt-in pós-MVP. |
| **Testes** | Testes de segurança automatizados (RNF-05, RNF-23): cabeçalhos, limites, tentativa de força bruta, origem inválida. Verificação do modo exposto no CI. |

### 6.4 HTTPS e endereço

| Situação | Tratamento |
|---|---|
| **Só neste computador** (`localhost`) | HTTP. É contexto seguro para o navegador. |
| **Rede local** | **HTTP** no MVP, com **aviso claro** de que a senha trafega sem cifra na rede local e que só deve ser usado em redes confiáveis. O MVP **não depende** de APIs que exijam contexto seguro. |
| **Rede em malha (D)** | HTTPS conforme os recursos do serviço, ou HTTP dentro do túnel cifrado (a documentação explica). |
| **Túnel (C) e Nuvem (E)** | **HTTPS obrigatório.** Na nuvem, o servidor oferece **certificado automático** (ACME, por exemplo Let's Encrypt) quando recebe um **domínio** e acesso às portas 80/443, ou **certificado informado** pelo Administrador. |
| **Certificado autoassinado** | **Permitido** (com aviso do navegador) como opção avançada. **Não** é o caminho para leigos. |
| **Autoridade certificadora local** (instalada em cada dispositivo) | **Fora do MVP:** barreira alta para jogadores. |

### 6.5 Privacidade (LGPD)
- O projeto **não opera** nenhum serviço de conexão (RN-27, RN-69). Qualquer **serviço de terceiros** (túnel, malha, nuvem) é **escolha e responsabilidade do Mestre**, e o guia **informa** o que cada um **pode ver**.
- O **servidor** registra o mínimo: IPs de acesso nos registros de segurança, com **retenção limitada e configurável**, e documentada na política de privacidade da instância (RNF-08).
- O **guia** orienta o Mestre, como **controlador dos dados** dos jogadores na sua instância, sobre seu papel (texto simples, sem aconselhamento jurídico).

## 7. Riscos e consequências

| ID | Risco | Mitigação |
|---|---|---|
| R-X1 | **Exposição insegura** por usuário leigo que segue um tutorial. | Modo público **explícito**, **linha de base de segurança** ativa, **alertas** no painel, guia com **avisos claros** e preferência por caminhos que **não abrem portas** (D, C). |
| R-X2 | **Serviços de terceiros mudam termos, preços ou somem.** | O projeto **não depende** de nenhum para funcionar. Guia **não promete** serviços específicos e é **revisado** a cada versão. |
| R-X3 | **Privacidade no túnel de terceiro** (conteúdo visível ao serviço). | Aviso explícito no guia. Preferência por D (cifra ponta a ponta) quando possível. |
| R-X4 | **Senha em HTTP na rede local.** | Aviso claro, orientação de rede confiável, evolução para HTTPS local depois do MVP. |
| R-X5 | **Expectativa de que o Wizard "resolva tudo".** | O Wizard do MVP **não abre a internet** (RN-94 é Could). A ajuda contextual deixa isso claro. |
| R-X6 | **ACME e domínio** dão trabalho ao Mestre. | Assistente de nuvem pós-MVP. No MVP, instruções passo a passo e certificado informado manualmente. |
| R-X7 | **Superfície de ataque do próprio servidor** (falhas na aplicação). | Testes de segurança no CI, dependências atualizadas, revisão do modo exposto, política de divulgação de vulnerabilidades (`SECURITY.md`). |
| **Consequência** | O servidor precisa de **modos de escuta**, **suporte a HTTPS (ACME e certificado manual)** e a **linha de base de segurança** já no MVP. O Wizard (RF-07) permanece **Could**. | n/a |

## 8. Decisão

Decisão do desenvolvedor, que **restringe a recomendação** da seção 6 aos caminhos abaixo para o **MVP**:

| Caminho | Situação no MVP |
|---|---|
| **Modo local** (`localhost` e **rede local**) | **Suportado e padrão** (RN-95). |
| **Opção A: abertura de portas no roteador, de forma guiada** | **Suportada como opção**, com guia passo a passo (documentação e ajuda contextual). |
| **Opção E: hospedagem em VPS** | **Suportada como opção**, com guia e HTTPS automático (ACME). |
| Opções C (túnel de terceiro) e D (rede em malha) | **Fora do MVP.** Podem voltar em ADR futuro. O guia **não as promove**. |
| Opção B (UPnP automático) e F (relé do projeto) | **Rejeitadas.** |

Detalhes:
1. **Modo local:** HTTP simples, **sem HTTPS**, com o aviso de que a senha trafega sem cifra na rede local e só deve ser usada em redes confiáveis.
2. **Opção A (guiada):** "guiada" significa **guia na documentação e na ajuda contextual** no MVP (RN-97). **A automação dentro do Setup Wizard continua Could Have** (RN-94). O guia **explica o CGNAT** e como reconhecê-lo, e indica a **Opção E** como alternativa quando o provedor não der IP público.
3. **Opção E (VPS):** instruções passo a passo e **HTTPS automático** quando houver domínio.
4. **Linha de base de segurança do servidor (6.3)** vale para A e E sem alterações, com o **modo público explícito**.
5. **Painel do Administrador** restrito à **rede local por padrão** no modo público, com opção de liberar (RN-116).
6. **Registros de segurança** com **retenção de 90 dias** por padrão, configurável pelo Administrador (RN-115).
7. **`SECURITY.md`** com canal de divulgação de vulnerabilidades quando o repositório for público.

### Regras de negócio novas
- **RN-114** No MVP, o acesso ao servidor é **local (localhost e rede local)**, por **abertura de portas guiada** ou por **VPS**. Os caminhos de túnel de terceiros e de rede em malha estão **fora do MVP**.
- **RN-115** Os **registros de segurança** (por exemplo, tentativas de login e IPs de acesso) são mantidos por **90 dias** por padrão, **configurável** pelo Administrador, e documentados na política de privacidade da instância.
- **RN-117** Com o servidor **exposto à internet**, o sistema **tenta usar HTTPS** (certificado automático por ACME ou informado). Sem HTTPS, o painel exibe **alerta forte e permanente**. O modo local não exige HTTPS.
- **RN-116** No modo público, o **painel do Administrador** é acessível **somente da rede local** por padrão. O Administrador pode liberar o acesso remoto conscientemente.

## 9. Pendências

1. **HTTPS (RESOLVIDA, 2026-11-29):** sempre que o servidor estiver **exposto à internet** (Opção A ou E), o sistema **tentará usar HTTPS** (ACME automático com domínio, ou certificado informado). O modo local continua em HTTP. Se o HTTPS **não puder ser estabelecido**, o painel do Administrador mostra **alerta forte** ("exposto sem HTTPS") e o guia explica como corrigir (RN-117).
2. **Texto do guia** para A e E, com avisos de CGNAT, IP dinâmico, segurança e privacidade.
3. **Suporte a ACME** e a certificado manual no servidor (RF a detalhar).
4. **`SECURITY.md`** e política de privacidade da instância.
5. **Reavaliar** as Opções C e D após o MVP, conforme a demanda.

### Perguntas originais (arquivadas)

1. **Aceita a abordagem por cenário** (nenhum caminho único) e a entrega em fases (guia no MVP, automação no Wizard depois)?
2. **Opções B e F:** confirma **não oferecer UPnP** e **não operar um relé do projeto**?
3. **Caminho prioritário no guia e no futuro Wizard:** **rede em malha (D)** ou **túnel (C)**? Sugiro **D** como primeiro (mais privado, nada exposto), com **C** como alternativa para jogadores que não possam instalar nada.
4. **HTTPS no MVP:** aceita **HTTP na rede local com aviso** e **HTTPS obrigatório** só fora dela (nuvem e túnel), com **ACME automático** na nuvem e certificado manual como alternativa?
5. **Painel do Administrador no modo público:** aceita que fique **restrito à rede local por padrão**, com opção de liberar?
6. **Registros de segurança** (IPs de acesso): aceita **retenção limitada e configurável** (sugiro 30 dias por padrão), com texto de privacidade da instância?
7. **Divulgação de vulnerabilidades:** aceita incluir um `SECURITY.md` com o canal de contato quando o repositório for público?
