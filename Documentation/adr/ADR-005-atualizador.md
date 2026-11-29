# ADR-005: Atualizador

- **Estado:** **Aceito** (2026-11-29)
- **Data:** 2026-11-29
- **Relacionado:** ADR-001 (executável único, pasta de dados separada), ADR-002 (migrações, backups, versão do esquema), ADR-004 (compatibilidade de plugins), RN-45, RN-60 a RN-70, RF-80 a RF-84, RNF-07, RNF-12, RNF-25, RNF-28, RNF-29, R-05 (exposição à internet).

## 1. Contexto e problema

As regras de negócio das atualizações já foram decididas (rodada 3, RN-60 a RN-70). Este ADR decide **como implementá-las**: o mecanismo de download, verificação, substituição do programa, migração e reversão.

### O que já está decidido
- **Padrão manual** (RN-61). Verificação automática **opt-in**, no máximo uma vez por dia (RN-62, RN-63).
- A atualização só é aplicada quando o Administrador clica em **"Desejo Atualizar"** (RN-64). Nunca silenciosa. Alerta ou bloqueio se houver sessão de jogo ativa (RN-68).
- **Fonte:** GitHub Releases, com URL configurável (RN-60). Canais **estável** (padrão) e **pré-lançamento** (RN-65).
- **Verificação** de checksum SHA-256 e **assinatura**, com **chave pública embutida** no binário (RN-66, RN-67).
- **Snapshot antes**, migração versionada, **reversão** em caso de falha (RN-68).
- **Sem telemetria**, consulta opt-in e falha silenciosa sem internet (RN-69).
- Releases geradas por **CI** com artefatos assinados e changelog (RN-70, RNF-28).
- Prioridades: **manual é Must** (RF-80). Verificação, "Desejo Atualizar" e assinatura são **Should** (RF-81 a RF-83). Canais são **Could** (RF-84).

### O que falta decidir
1. **Mecanismo** de atualização (próprio, biblioteca existente ou gerenciadores de pacotes).
2. **Substituição do programa em execução**, principalmente no Windows.
3. **Esquema de assinatura** e como assinar o executável (SmartScreen).
4. **Semântica de reversão** depois que o banco foi migrado.
5. **Modelo de instalação** (por usuário ou para a máquina, serviço ou aplicativo).
6. **Fases** de entrega.

## 2. Critérios de decisão

| # | Critério | Peso |
|---|---|:-:|
| U1 | **Simplicidade para o usuário leigo** (Joãozinho, Marina): sem privilégios de administrador, sem terminal | Alto |
| U2 | **Segurança da cadeia** (assinatura, chave embutida, proteção contra adulteração) | Alto |
| U3 | **Robustez e reversão** (falha no meio não deixa o sistema quebrado) | Alto |
| U4 | **Esforço de implementação** e manutenção por uma pessoa | Alto |
| U5 | **Multiplataforma** (Windows e Linux) | Alto |
| U6 | **Funciona offline e manualmente** (sem depender do atualizador) | Médio |
| U7 | **Compatibilidade de licença** com a GPL | Alto (eliminatório) |
| U8 | **Privacidade** (sem telemetria, consulta mínima) | Alto |
| U9 | **Compatível com o modelo de dados** (pasta de dados separada, migrações) | Alto |

## 3. Pontos técnicos que condicionam o desenho

1. **Pasta de dados separada do programa** (ADR-001): atualizar o programa **nunca toca** nos dados. Isso reduz muito o risco.
2. **Executável em uso:** no **Windows**, um programa em execução não pode ser sobrescrito. A atualização precisa de um **segundo processo** (atualizador auxiliar) que espera o encerramento, troca os arquivos e reinicia. No **Linux**, é possível substituir o arquivo, mas o processo antigo continua rodando até reiniciar.
3. **Permissões:** instalar em pastas protegidas (Arquivos de Programas, `/usr`) exige privilégios elevados, o que **contraria U1**. Instalar **por usuário** (por exemplo `%LocalAppData%`, `~/.local`) evita isso.
4. **Migração do banco só vai para frente.** Não é prático escrever migrações reversas confiáveis. A **reversão** é por **restauração do backup** feito antes (ADR-002). **Consequência honesta:** voltar para a versão anterior **depois que a nova já gravou dados** significa **perder o que foi feito desde a atualização**. Isso precisa estar claro na interface.
5. **Proteção contra downgrade acidental:** o banco guarda a **versão do esquema**. Um binário **mais antigo** que o esquema do banco **se recusa a iniciar**, com mensagem clara, para não corromper dados.
6. **Plugins:** a atualização pode mudar a versão da API de plugins (ADR-004). Antes de atualizar, o sistema **lista os plugins que ficarão incompatíveis** e os marca depois da atualização, sem apagar dados (RN-59).
7. **Assinatura do executável no Windows:** executáveis sem assinatura de código disparam o **SmartScreen**, o que assusta o público leigo. Há opções de assinatura gratuita ou barata para projetos de código aberto (por exemplo, programas de assinatura para open source), a avaliar.
8. **Privacidade da consulta:** a API do GitHub exige cabeçalhos genéricos. O cliente envia **apenas um identificador genérico do programa**, **nunca** dados da instância (RN-69). Para respeitar limites de requisições, usa **requisições condicionais** (ETag) e espaça as consultas.

## 4. Opções consideradas

### Opção A: somente manual (baixar e substituir)

O Administrador baixa o pacote da página de releases, fecha o programa e instala por cima. A interface apenas **avisa** que existe versão nova (se a verificação estiver habilitada).

**Vantagens:** **esforço mínimo** (U4), **funciona offline** (U6), privacidade máxima (U8), nenhum código de substituição para dar errado.
**Desvantagens:** usuário leigo pode **errar o procedimento** (U1) e esquecer de atualizar. Não cumpre o botão "Desejo Atualizar" (RF-82).

### Opção B: atualizador próprio (processo auxiliar escrito pelo projeto)

O programa baixa o pacote, verifica checksum e assinatura, grava na pasta de preparo e inicia um **atualizador auxiliar** que espera o encerramento, troca os arquivos, inicia a nova versão e, em caso de falha, restaura os arquivos anteriores.

**Vantagens:** **controle total** do fluxo e da segurança (U2, U3), sem dependência externa, alinhado a cada regra decidida.
**Desvantagens:** **código crítico e delicado** para escrever e manter sozinho (U4): casos de borda no Windows (antivírus, arquivos bloqueados), permissões e várias distribuições Linux. Risco de bugs de atualização, que são os mais graves.

### Opção C: biblioteca de atualização existente para .NET (por exemplo, **Velopack** ou **NetSparkle**)

- **Velopack** (sucessor do Squirrel) é um framework de **instalação e atualização** para aplicativos .NET, com instalador por usuário (sem privilégios de administrador), **atualização por diferenças** (delta), reversão e suporte a **GitHub Releases** como fonte. Tem suporte a Windows e Linux. *(a confirmar no momento da implementação: versões, suporte atual a Linux e licença)*
- **NetSparkle** é um verificador de atualizações multiplataforma com **assinaturas Ed25519** sobre um arquivo de feed (appcast), deixando a instalação ao aplicativo.

**Vantagens:** reaproveita **código testado** de substituição, reversão e delta (U3, U4), instalador **por usuário** (U1), integração com GitHub Releases (RN-60) e verificação de assinatura (U2). Licenças permissivas, compatíveis com a GPL (U7), a confirmar.
**Desvantagens:** **dependência de terceiro** e do seu ritmo de manutenção. Pode **impor estrutura** (formato do pacote, layout de pastas) que interage com o empacotamento do ADR-001. Linux é mais variado do que Windows, e o suporte pode ser mais limitado.

### Opção D: gerenciadores de pacotes do sistema (winget, Chocolatey, Scoop; APT, RPM, Flatpak, AppImage)

O programa **não se atualiza**: o usuário (ou o sistema) atualiza pelo gerenciador.

**Vantagens:** **zero código de atualização** no projeto, o que é familiar ao usuário avançado no Linux.
**Desvantagens:** **cada gerenciador é um canal diferente** para manter (U4, U5). Exige hospedar **repositórios** (APT/RPM). Nem todo usuário leigo usa gerenciadores. **Não oferece** o botão "Desejo Atualizar" dentro do aplicativo.

### Opção E: atualização por contêiner (Docker e ferramentas de atualização automática)

Fora do público do projeto (instalação para leigos, RN-45). Pode ser oferecida **como opção extra** para quem hospeda em nuvem, sem ser o caminho principal.

## 5. Comparação

Notas de 1 (ruim) a 5 (ótimo). Todas passam em U7 (a confirmar para a Opção C).

| Critério | A Manual | B Próprio | C Biblioteca | D Gerenciadores |
|---|:-:|:-:|:-:|:-:|
| U1 Simplicidade ao leigo | 2 | 4 | 5 | 3 |
| U2 Segurança da cadeia | 3 | 4 | 4 | 4 |
| U3 Robustez e reversão | 2 | 3 | 4 | 4 |
| U4 Esforço e manutenção | 5 | 1 | 3 | 2 |
| U5 Multiplataforma | 5 | 3 | 4 | 3 |
| U6 Offline e manual | 5 | 4 | 4 | 3 |
| U8 Privacidade | 5 | 5 | 4 | 4 |
| U9 Compatível com dados | 5 | 5 | 4 | 5 |
| **Soma** | **32** | **29** | **32** | **28** |

A pontuação separa mal A e C porque elas resolvem **momentos diferentes**: A é a base obrigatória (RF-80), C entrega o "Desejo Atualizar" (RF-82).

## 6. Recomendação

**Entrega em fases**, com a Opção A como base e a Opção C como candidata ao botão "Desejo Atualizar":

### Fase 1: MVP (Must)
- **Atualização manual guiada.** O pacote vem do GitHub Releases, com **checksum e assinatura** publicados. A documentação e a ajuda contextual explicam o passo a passo (baixar, fechar, instalar por cima).
- **Instalação por usuário**, sem privilégios de administrador (Windows) e tarball ou script `.sh` por usuário (Linux), com a **pasta de dados separada**.
- **Proteções do próprio programa**, independentes do mecanismo:
  - **backup automático antes de migrar** (ADR-002) e **recusa de iniciar** se a migração falhar;
  - **recusa de iniciar** com banco de **esquema mais novo** que o programa (sem downgrade acidental);
  - **lista de plugins incompatíveis** após a atualização.
- **CI de releases** com artefatos assinados, `SHA256SUMS` e changelog (RNF-28).

### Fase 2: pós-MVP imediato (Should)
- **Aviso de nova versão** (opt-in, uma vez por dia, requisições condicionais, identificador genérico).
- **"Desejo Atualizar"**: baixar, **verificar checksum e assinatura** (chave pública embutida), **alertar ou bloquear** com sessão de jogo ativa, criar **snapshot e backup**, aplicar, migrar e reiniciar, com **reversão automática** se falhar a inicialização.
- **Mecanismo:** avaliar **Velopack** (Opção C) em um **spike curto**, com critérios objetivos:
  1. instalação por usuário no Windows e no Linux, **sem privilégios de administrador**;
  2. **GitHub Releases** como fonte, com **assinatura própria** verificada por chave embutida;
  3. **reversão** funcional em atualização com falha simulada;
  4. **licença** compatível com a GPL e **manutenção ativa**;
  5. convivência com a **pasta de dados separada** e o executável único (ADR-001).
  Se o spike falhar, implementar a **Opção B (atualizador próprio)**, reduzida ao mínimo (troca de arquivos e reversão).

### Fase 3 (Could)
- **Canais estável e pré-lançamento** (RF-84).
- Gerenciadores de pacotes (**winget**, **AUR**, **Flatpak/AppImage**) como **canais adicionais**, mantidos pela comunidade, sem substituir o caminho oficial.

### Assinatura (decisão associada)
- **Artefatos de release:** assinatura destacada (por exemplo, **Ed25519**, com minisign ou equivalente) sobre o `SHA256SUMS`, com a **chave pública embutida** no binário. A chave privada fica **fora do repositório** (segredo do CI, com proteção e plano de rotação).
- **Executável Windows:** buscar **assinatura de código** (Authenticode) por um **programa para projetos de código aberto** ou serviço de baixo custo, para evitar alertas do SmartScreen. Até lá, a documentação orienta o usuário sobre o aviso.
- **Linux:** assinatura GPG de pacotes, se houver `.deb`/`.rpm` no futuro.
- **Compilações reproduzíveis** como objetivo de longo prazo (RN-70).

### Semântica de reversão (decisão associada)
1. **Falha antes ou durante a migração:** reversão **automática**: restaurar binário e banco do backup pré-atualização. **Sem perda de dados.**
2. **Reversão manual depois de usar a nova versão:** restaurar o backup pré-atualização **desfaz também o que foi feito desde então**. A interface **avisa isso claramente** e **oferece baixar um backup do estado atual** antes de reverter.
3. **Migrações compatíveis para frente** (a versão anterior ainda funcionar com o esquema novo) **não são buscadas no MVP**: custo alto para o benefício.

## 7. Fluxo da Fase 2 (resumo)

1. O Administrador habilita "verificar atualizações" (opt-in).
2. O servidor consulta os releases (no máximo uma vez por dia, com ETag) e mostra o aviso e o changelog.
3. O Administrador clica em **"Desejo Atualizar"**. O sistema mostra: sessões ativas, **plugins que ficarão incompatíveis** e o espaço necessário.
4. Baixa o pacote, verifica **checksum e assinatura**. Falha: aborta sem mudar nada.
5. Cria o **snapshot e o backup do banco** (nomeado com a versão).
6. Encerra o servidor, o atualizador troca o programa, inicia a nova versão, que **migra o banco**.
7. Sucesso: informa e mostra o changelog. Falha: **restaura automaticamente** e mostra o motivo.

## 8. Riscos e consequências

| ID | Risco | Mitigação |
|---|---|---|
| R-U1 | **Comprometimento da conta ou do pipeline de releases** distribui código malicioso. | Assinatura com chave **fora do GitHub**, chave pública embutida, verificação obrigatória, proteção de ramificação e de segredos (RNF-29), revisão em tags de release. |
| R-U2 | **Atualização falha no meio** e deixa a instalação quebrada. | Preparação em pasta separada, **reversão automática**, testes de atualização com falha simulada no CI (RNF-25), e atualização manual sempre disponível. |
| R-U3 | **SmartScreen e antivírus** bloqueiam o executável ou o atualizador. | Assinatura de código, documentação do aviso e testes em máquina limpa. |
| R-U4 | **Dependência de biblioteca de terceiro** (Opção C) abandonada. | Spike com critério de manutenção. Plano B: atualizador próprio mínimo. Camada de abstração no programa para trocar o mecanismo. |
| R-U5 | **Perda de dados percebida** ao reverter depois de usar a nova versão. | Aviso claro e backup extra antes de reverter (semântica de reversão). |
| R-U6 | **Atualização durante uma sessão de jogo** derruba a mesa. | Bloqueio ou alerta forte com sessão ativa (RN-68) e sugestão de horário. |
| R-U7 | **Limite de requisições** da API do GitHub. | Consulta diária, ETag, falha silenciosa e nova tentativa depois (RN-69). |
| R-U8 | **Instância exposta à internet** (R-05) sem atualizar. | O aviso de versão e os avisos de segurança no painel do Administrador ajudam. O estudo de exposição está no ADR-006. |
| **Consequência** | O **backup pré-atualização** e a **versão do esquema** passam a ser requisitos do ADR-002. A **estrutura do pacote de release** (formato, nomes, assinaturas) vira contrato entre CI e atualizador. | n/a |

## 9. Decisão

Decisões do desenvolvedor, que **ajustam a recomendação** (a atualização dentro do aplicativo fica **fora do MVP**):

1. **MVP:** apenas **atualização manual guiada** (Opção A, Fase 1). O **"Desejo Atualizar"** e as **atualizações automáticas** ficam para **depois do MVP**. Consequência: RF-81, RF-82 e RF-83 passam de Should para **Could (pós-MVP)**.
2. **Prova de conceito de atualizadores:** **não será feita agora.** O spike do Velopack e a escolha entre biblioteca e atualizador próprio ficam adiados para quando a Fase 2 for iniciada, em ADR complementar.
3. **Instalação por usuário** como padrão, em Windows e Linux, **sem privilégios de administrador**, para reduzir o risco (RN-112).
4. **Reversão automática** na falha, com a semântica descrita na seção 6 (reversão manual depois de usar a nova versão perde o que foi feito desde então, com aviso e backup extra).
5. **Assinatura de código no Windows:** adiada para **depois do MVP**. Se existir opção **gratuita** (programa para código aberto), será adotada. Se não, o projeto **aceita o aviso do SmartScreen** e similares, com orientação na documentação.
6. **Execução:** no MVP, **somente como aplicativo** iniciado pelo usuário. **Serviço** (Windows Service, `systemd`) fica como evolução (RN-113).

### O que permanece válido no MVP
- Pacotes de release com **`SHA256SUMS` e assinatura** publicados, para o usuário **verificar manualmente** (guia na documentação).
- **Backup automático antes de migrar**, **recusa de iniciar** com banco de esquema mais novo ou migração que falhou, e **lista de plugins incompatíveis** (seção 6, Fase 1).
- **Pasta de dados separada** do programa.

### Regras de negócio novas
- **RN-112** A instalação é **por usuário**, sem exigir privilégios de administrador.
- **RN-113** No MVP o sistema roda **como aplicativo** iniciado pelo usuário. Serviço de sistema é evolução futura.

## 10. Pendências

1. **Fase 2:** ADR complementar para o mecanismo (Velopack ou atualizador próprio) quando o "Desejo Atualizar" for planejado.
2. **Assinatura de código gratuita no Windows:** pesquisar opções para projetos de código aberto depois do MVP.
3. **Documentação** do procedimento manual guiado e da verificação de checksum e assinatura.
4. **Compatibilidade de licenças** de qualquer biblioteca de atualização escolhida no futuro.

### Perguntas originais (arquivadas)

1. **Aceita a entrega em fases** (manual guiado no MVP, "Desejo Atualizar" logo depois)?
2. **Mecanismo da Fase 2:** aceita avaliar **Velopack** em um spike, com o atualizador próprio mínimo como plano B?
3. **Instalação por usuário** (sem privilégios de administrador) como padrão no Windows e no Linux, mesmo que isso impeça a instalação para toda a máquina?
4. **Reversão:** aceita a semântica descrita (automática na falha; manual perde o que foi feito depois, com aviso e backup extra)?
5. **Assinatura de código no Windows:** vale tentar um programa de assinatura para código aberto desde o início, ou aceitar o aviso do SmartScreen no começo?
6. **Execução como serviço** (Windows Service, `systemd`) no MVP, ou só como aplicativo iniciado pelo usuário? Sugiro **só aplicativo** no MVP, com serviço como evolução (impacta a atualização, que pode exigir privilégios).
