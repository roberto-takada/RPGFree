# ADR-005: Atualizador

- **Estado:** **Aceito** (2026-11-29)
- **Relacionado:** RN-45, RN-60 a RN-70, RN-112, RN-113, RF-80 a RF-84, RNF-07, RNF-12, RNF-25, RNF-28. Parte dos [ADR-001](ADR-001-stack-e-empacotamento.md) e [ADR-002](ADR-002-modelo-de-dados-e-armazenamento.md).

## Contexto

As regras de negócio das atualizações (RN-60 a RN-70) já estavam decididas: padrão **manual**, verificação automática **opt-in**, "Desejo Atualizar" sem aplicar sozinho, fonte **GitHub Releases**, **checksum e assinatura**, **snapshot antes**, migração versionada, reversão, **sem telemetria**. Este ADR decide **como implementá-las**.

Fatos técnicos que condicionam o desenho:
- A **pasta de dados é separada** do programa: atualizar o programa não toca nos dados.
- No **Windows**, um executável em uso **não pode ser sobrescrito**: a troca exige um segundo processo.
- Instalar em pastas protegidas exige privilégios. Instalar **por usuário** os evita.
- A migração do banco **só vai para frente**. A reversão é **restaurar o backup** feito antes. **Reverter manualmente depois de usar a versão nova perde o que foi feito desde então**, e a interface precisa avisar isso.
- Um programa **mais antigo** que o esquema do banco **se recusa a iniciar** (sem *downgrade* acidental).

## Decisão

**Atualização manual guiada no MVP.** O "Desejo Atualizar" e as atualizações automáticas ficam **depois do MVP**.

1. **MVP:** o Administrador baixa o pacote do GitHub Releases, **verifica o checksum** (`SHA256SUMS`) e instala por cima. A documentação e a ajuda contextual guiam o passo a passo.
2. **Instalação por usuário** em Windows e Linux, **sem privilégios de administrador** (RN-112).
3. **Proteções do próprio programa** (independem do mecanismo): **backup automático antes de migrar**; **recusa de iniciar** se a migração falhar ou se o banco for de esquema mais novo; **lista de plugins incompatíveis** após a atualização.
4. **Reversão automática** em falha de migração ou de partida (restaura binário e banco do backup).
5. **Execução como aplicativo** iniciado pelo usuário no MVP. **Serviço** (Windows Service, `systemd`) é evolução (RN-113).
6. **Assinatura:** os pacotes devem trazer **checksum e assinatura** (RN-66). A **assinatura de código no Windows** fica depois do MVP: se houver opção **gratuita**, será adotada; se não, aceita-se o aviso do SmartScreen. A **chave de assinatura dos releases** está **adiada** (ver [repositórios](../01-engenharia-de-software/repositorios.md), D10, pendência P-28) e **precisa voltar antes do Beta**.
7. **Prova de conceito de atualizadores:** **não agora.** O mecanismo da Fase 2 será decidido quando ela for planejada.

### Fases

| Fase | Escopo |
|---|---|
| **1. MVP** | Manual guiado, proteções do item 3, reversão automática, releases por CI com `SHA256SUMS` |
| **2. Pós-MVP** | Aviso de versão nova (opt-in, 1 consulta por dia, requisições condicionais, identificador genérico) e **"Desejo Atualizar"**: baixa, **verifica checksum e assinatura** (chave pública **embutida**), alerta ou **bloqueia com sessão de jogo ativa**, cria snapshot e backup, aplica, migra, reinicia e reverte se falhar |
| **3. Depois** | Canais estável e pré-lançamento, winget, AUR, Flatpak/AppImage mantidos pela comunidade |

### Semântica de reversão
1. **Falha antes ou durante a migração:** reversão **automática**, sem perda de dados.
2. **Reversão manual depois de usar a versão nova:** desfaz também o que foi feito desde então. A interface **avisa** e oferece **baixar um backup do estado atual** antes.
3. Migrações **compatíveis para frente** (versão anterior funcionando com o esquema novo) **não são buscadas no MVP**.

## Alternativas consideradas

| Opção | Resumo | Soma* | Observação |
|---|---|:-:|---|
| **A. Manual** (MVP) | Baixar e substituir. Mais simples, funciona offline | 32 | **Escolhida** para o MVP; leigos podem errar o procedimento |
| B. Atualizador próprio | Processo auxiliar escrito pelo projeto | 29 | Código crítico para manter sozinho. Plano B da Fase 2 |
| C. Biblioteca (Velopack ou NetSparkle) | Troca, reversão e *delta* prontos, instalador por usuário | 32 | **Candidata da Fase 2**, a avaliar quando ela for planejada |
| D. Gerenciadores de pacotes | Zero código de atualização | 28 | Um canal a manter por gerenciador. Complementar (Fase 3) |
| E. Contêineres | Atualização por imagem | n/a | Fora do público do projeto |

\*Notas 1 a 5 em oito critérios (simplicidade ao leigo, segurança da cadeia, reversão, esforço, multiplataforma, offline, privacidade, compatibilidade com os dados).

## Consequências e riscos

| Risco | Mitigação |
|---|---|
| **Comprometimento do pipeline de releases** | Assinatura com chave fora do GitHub (a retomar antes do Beta), `SHA256SUMS`, verificação manual |
| **Atualização falha no meio** | Backup, reversão automática, testes de migração no CI |
| **SmartScreen e antivírus** | Assinatura gratuita se existir, documentar o aviso |
| **Perda percebida ao reverter** | Aviso e backup extra |
| **Atualização durante a sessão de jogo** | Bloqueio ou alerta (Fase 2) |
| **Releases sem assinatura** | A documentação **não promete** verificação de autenticidade até a decisão |

## Pendências

1. **Fase 2:** ADR complementar do mecanismo (Velopack ou atualizador próprio).
2. **Assinatura dos releases e guarda da chave** (P-28), antes do Beta.
3. **Assinatura de código gratuita no Windows**, pós-MVP.
4. **Documentação** do procedimento manual e da verificação de checksum.
