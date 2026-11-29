# ADR-006: Acesso pela internet e mitigação de exposição

- **Estado:** **Aceito** (2026-11-29), com escopo do MVP restrito
- **Relacionado:** RN-23, RN-25, RN-27, RN-69, RN-84, RN-85, RN-94, RN-95, RN-97, RN-112, RN-114 a RN-117, RF-04 a RF-07, RF-111, RF-112, RNF-03, RNF-05, RNF-08. Parte dos [ADR-001](ADR-001-stack-e-empacotamento.md), [ADR-003](ADR-003-tempo-real-e-colaboracao.md) e [ADR-005](ADR-005-atualizador.md).

## Contexto

Para jogar com amigos **fora da mesma rede**, o servidor do Mestre precisa ser alcançado pela internet. Isso é o que mais **aumenta o risco** do projeto: um servidor exposto é varrido por robôs e atacado, e o público-alvo **não sabe operar isso com segurança**.

**Já decidido:** o Wizard do MVP só configura **"só neste computador"** e **"rede local"** (RN-95); a abertura para a internet pelo Wizard é **Could** (RN-94); fora da rede local, o sistema oferece **guia** (RN-97); hospedagem em **nuvem** é prevista (RN-23); **sem telemetria** nem serviço do projeto (RN-27, RN-69).

**Fatos técnicos:**
- **CGNAT:** muitos provedores não dão IP público; abrir portas no roteador **não funciona** nesses casos.
- **IP que muda** exige um nome (DNS dinâmico). **HTTPS exige nome de domínio.**
- Na **rede local** usa-se HTTP: a senha trafega **sem cifra** e o navegador restringe APIs de "contexto seguro". O MVP **não depende** dessas APIs fora de `localhost`.
- **UPnP** costuma estar desligado nos roteadores e é visto como risco.
- Um servidor exposto sofre **varreduras em minutos**.

## Decisão

| Caminho | No MVP |
|---|---|
| **Modo local** (`localhost` e rede local) | **Suportado e padrão.** HTTP, **sem HTTPS**, com aviso de que a senha trafega sem cifra |
| **Abertura de portas no roteador (Opção A), guiada** | **Suportada como opção**, com **guia** na documentação e na ajuda contextual (a automação no Wizard continua Could) |
| **Hospedagem em VPS (Opção E)** | **Suportada como opção**, com guia e **HTTPS automático** (ACME) |
| Túnel de terceiros (C) e rede em malha (D) | **Fora do MVP**; podem voltar em ADR futuro. O guia **não os promove** |
| UPnP automático (B) e relé do projeto (F) | **Rejeitados** |

1. O guia da Opção A **explica o CGNAT** e indica a **Opção E** quando o provedor não der IP público.
2. **HTTPS (RN-117):** com o servidor **exposto**, o sistema **tenta usar HTTPS** (ACME automático ou certificado informado); sem ele, o painel exibe **alerta forte e permanente**. O modo local não exige HTTPS.
3. **Painel do Administrador (RN-116):** no **modo público**, acessível **só da rede local** por padrão, com opção de liberar conscientemente.
4. **Registros de segurança (RN-115):** IPs e tentativas de login por **90 dias** (configurável), documentados na política de privacidade da instância.
5. **`SECURITY.md`** com canal de divulgação de vulnerabilidades quando o repositório for público.
6. **Modo público explícito:** o servidor **nunca** o liga sem ação do usuário, e o Wizard não o oferece no MVP.

### Linha de base de segurança do servidor (obrigatória desde o MVP)

| Área | Medida |
|---|---|
| Autenticação | Atraso progressivo (RN-84), política de senha (RN-83), sessões encerráveis (RN-85), mensagens de erro genéricas |
| Limites | **Taxa por IP e por conta** em login, recuperação e criação de conta; limite de conexões e de tamanho de mensagem |
| Cabeçalhos web | CSP restritiva, HSTS em HTTPS, `X-Content-Type-Options`, `Referrer-Policy`, cookies `Secure`, `HttpOnly`, `SameSite` |
| Origem | Verificação de **origem** em WebSockets/SignalR, CORS restrito, proteção contra CSRF |
| Registro | Tentativas de login e eventos de segurança visíveis ao Administrador, sem dados sensíveis |
| Avisos | Painel mostra modo de escuta, exposição, HTTPS ativo e alertas (por exemplo, "público sem HTTPS") |
| Testes | Cabeçalhos, limites, força bruta e origem inválida no CI (RNF-05, RNF-23) |

### HTTPS por situação

| Situação | Tratamento |
|---|---|
| `localhost` | HTTP (contexto seguro) |
| Rede local | HTTP com **aviso claro**, para redes confiáveis |
| VPS ou porta aberta | **HTTPS tentado**: ACME com domínio, ou certificado informado |
| Autoassinado | Permitido como opção avançada, **não** para leigos |
| Autoridade certificadora local | Fora do MVP |

### Privacidade
O projeto **não opera** serviço de conexão. Qualquer serviço de terceiros (VPS, túnel) é **escolha e responsabilidade do Mestre**, e o guia informa o que cada um pode ver. O Mestre é o **controlador dos dados** dos jogadores na sua instância.

## Alternativas consideradas

| Opção | Resumo | Soma* | Situação |
|---|---|:-:|---|
| **A. Redirecionamento de portas** | Sem terceiro no tráfego, sem custo | 35 | **Escolhida**; falha com CGNAT e expõe direto |
| B. UPnP automático | Mais simples para o Mestre | 28 | **Rejeitada**: segurança fraca, falha com CGNAT |
| C. Túnel de terceiro | Atravessa CGNAT, HTTPS pronto | 31 | Fora do MVP: tráfego passa por terceiro, termos de uso |
| D. Rede em malha (mesh VPN) | Nada exposto, cifrado | 33 | Fora do MVP: cada jogador instala programa e cria conta |
| **E. VPS pelo Mestre** | IP estável, sem CGNAT, HTTPS automático | 33 | **Escolhida**; o Mestre vira administrador de um servidor exposto |
| F. Relé operado pelo projeto | A mais simples | 23 | **Rejeitada**: contra RN-27 e RN-69 |
| G. WebRTC ponto a ponto | Sem servidor exposto | n/a | **Rejeitada**: não combina com o servidor autoritativo |

\*Notas 1 a 5 em nove critérios (segurança, CGNAT, simplicidade ao Mestre e aos jogadores, privacidade, custo, dependência, esforço, coerência com os princípios). **Não há vencedor único**: o caminho certo depende do cenário (rede local para quem está junto; VPS para grupos grandes e jogo frequente; portas para quem tem IP público).

## Consequências e riscos

| Risco | Mitigação |
|---|---|
| **Exposição insegura** ao seguir um tutorial | Modo público explícito, linha de base de segurança, alertas, HTTPS tentado |
| **Terceiros mudam termos ou somem** | O projeto não depende de nenhum; o guia não promete serviços específicos |
| **Senha em HTTP na rede local** | Aviso e uso em redes confiáveis; HTTPS local depois do MVP |
| **Expectativa de que o Wizard "resolva tudo"** | O Wizard do MVP não abre a internet; a ajuda contextual deixa isso claro |
| **ACME e domínio** dão trabalho | Instruções passo a passo; assistente de nuvem pós-MVP |
| **Superfície de ataque do servidor** | Testes de segurança no CI, dependências atualizadas, `SECURITY.md` |

O servidor precisa de **modos de escuta**, **suporte a HTTPS (ACME e certificado manual)** e a **linha de base de segurança** já no MVP.

## Pendências

1. **Texto do guia** para as Opções A e E (CGNAT, IP dinâmico, segurança, privacidade).
2. **Suporte a ACME** e a certificado manual no servidor.
3. **`SECURITY.md`** e **política de privacidade da instância**.
4. **Reavaliar** as Opções C e D depois do MVP.
