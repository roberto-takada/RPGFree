# RPGFree — Requisitos Funcionais

> **Versão consolidada 1.0** (2026-11-29). Cada requisito deriva das [regras de negócio](regras-de-negocio.md) (coluna **RN**) e é motivado por [personas](personas.md). O escopo do MVP e a legenda estão no [índice da Engenharia de Requisitos](README.md). Os testes de aceite saem dos [casos de uso](casos-de-uso.md).
>
> **Prioridade:** M Must, S Should, C Could. **Personas:** MA Marina (Mestre), CA Caio (Jogador), RA Rafael (Administrador), LU Dona Lúcia (Espectador), BR Bruno (Dev de plugin), HE Helena (acessibilidade), JO Joãozinho (guia passo a passo). A **Parte C** entra no MVP de forma parcial.

## 1. Instalação e Setup Wizard
| ID | Requisito | Pri. | RN | Personas |
|---|---|---|---|---|
| RF-01 | O sistema é instalado **por usuário** (sem privilégios de administrador) por binário (Windows) ou pacote/`.sh` (Linux), sem exigir Docker ou banco externo. No MVP roda **como aplicativo**, não como serviço. | M | RN-45, RN-112, RN-113 | JO, MA, RA |
| RF-02 | No primeiro uso, um **Setup Wizard** guia o usuário passo a passo, sem jargão. | M | RN-89 | JO, MA |
| RF-03 | O Wizard cria a conta do Administrador e exibe o **código de recuperação uma única vez**. | M | RN-48, RN-89 | JO, RA |
| RF-04 | O Wizard oferece os modos **só neste computador** e **rede local**, mostrando o endereço de acesso e permitindo copiá-lo. | M | RN-95 | JO |
| RF-05 | O Wizard termina com uma lista de "primeiros passos" (criar mundo, convidar jogador, fazer backup). | M | RN-89 | JO |
| RF-06 | Guia de acesso fora da rede local, na documentação e na ajuda contextual, cobrindo **abertura de portas no roteador (guiada)** e **hospedagem em VPS**, com avisos de CGNAT, segurança e privacidade. | M | RN-97, RN-114 | JO, MA |
| RF-07 | O Wizard configura acesso pela internet (rede, endereço, porta), com teste de conexão e opção de desfazer. | C | RN-94 | JO |
| RF-08 | **Ajuda contextual** persistente (dicas na tela, tutoriais reabríveis), ativável e desativável. | S | RN-93 | JO, DL |

## 2. Contas, papéis e segurança de acesso
| ID | Requisito | Pri. | RN | Personas |
|---|---|---|---|---|
| RF-10 | Login por usuário e senha. O acesso exige conta. | M | RN-01 | todas |
| RF-11 | Papéis: **Administrador** (sistema) e **Mestre, Jogador, Espectador** (por campanha). Papéis acumuláveis. | M | RN-02, RN-03, RN-47 | todas |
| RF-12 | O Mestre cria as contas de jogadores e espectadores, definindo usuário e senha inicial. | M | RN-33 | MA |
| RF-13 | O Administrador cria e gere qualquer conta. | M | RN-47 | RA |
| RF-14 | **Código de recuperação** aleatório, exibido uma única vez. Usá-lo invalida o código e exige nova senha e novo código. | M | RN-34 a RN-36, RN-48 | CA, RA |
| RF-15 | O usuário ou o Administrador pode gerar um novo código, invalidando o anterior. | M | RN-49 | CA, RA |
| RF-16 | O Administrador redefine o acesso de quem perdeu senha e código (credenciais temporárias, troca obrigatória). | M | RN-37 | RA |
| RF-17 | **Comando local** no servidor para resgate do Administrador. | M | RN-80 | RA |
| RF-18 | Política mínima de senha: 8 caracteres, rejeitando senhas comuns. | M | RN-83 | todas |
| RF-19 | **Atraso progressivo** entre tentativas de login falhas, sem bloquear a conta. | M | RN-84 | todas |
| RF-20 | Ver as sessões ativas e **encerrá-las**. O Administrador encerra as de qualquer usuário. Trocar senha ou código encerra as demais. | M | RN-85, RN-86 | CA, RA |
| RF-21 | A sessão do **Administrador expira** por inatividade (padrão 30 min, configurável). As demais **não expiram por inatividade**, mas têm **limite absoluto de 90 dias**. | M | RN-81, RN-82 | RA |
| RF-22 | Convites para entrar na campanha. | C | RN-33 | MA |
| RF-23 | Conta de convidado temporária criada pelo Mestre. | C | RN-92 | MA |
| RF-24 | **Exclusão de conta com anonimização**: o conteúdo criado pelo usuário é preservado como "usuário removido", sem dados pessoais. O **apelido** (RN-100) permanece nas mensagens de chat. Mestre com campanhas só exclui após transferi-las ou baixar o backup. | M | RN-98, RN-99 | todas |
| RF-25 | Cada conta tem um **apelido** exibido aos demais (chat, histórico, presença), alterável a qualquer momento, com efeito retroativo. O sistema orienta a não usar o nome real. | M | RN-100 | todas |
| RF-26 | Opção **"dispositivo compartilhado"** no login: sessão curta (padrão 2 h de inatividade, 12 h no total) e **limpeza do cache local** ao sair. | M | RN-120 | todas |

## 3. Parte A: Criador de Mundos
| ID | Requisito | Pri. | RN | Personas |
|---|---|---|---|---|
| RF-30 | Criar, editar, listar e excluir **mundos**. | M | RN-04 | MA |
| RF-31 | Entidades: **personagens, locais, itens, criaturas (bestiário)**, com nome completo e **nome curto**. | M | RN-04, RN-06 | MA |
| RF-32 | Cada entidade tem os campos **Conteúdo** e **Texto do mestre**. | M | RN-29 | MA |
| RF-33 | Editor **rich text** estilo "docs". | M | RN-05 | MA |
| RF-34 | **Salvamento em cache local** contínuo para não perder conteúdo. | M | RN-05 | MA |
| RF-35 | **Vínculo por digitação** (`tipo:nomecurto`) que exibe o nome curto e navega até a entidade. Vínculos são referências vivas. | M | RN-07, RN-08 | MA |
| RF-36 | **Árvores genealógicas** entre personagens. | M | RN-04 | MA |
| RF-37 | **Linha do tempo**. | M | RN-04 | MA |
| RF-38 | **Calendário customizável** (meses, dias, eras), referenciado pela linha do tempo. | M | RN-32 | MA |
| RF-39 | **Histórico de alterações** por página/entidade, em **versões legíveis**, com restauração. | M | RN-41, RN-77 | MA |
| RF-40 | **Snapshots** do mundo, manuais e automáticos, com restauração. | M | RN-42 | MA |
| RF-41 | **Edição colaborativa** em tempo real com cursores e presença. | M | RN-17, RN-71 | MA |
| RF-42 | Campos simples com "último a escrever vence", aviso a quem foi sobrescrito e valor anterior no histórico. | M | RN-72 | MA |
| RF-43 | Mapas, geradores aleatórios e outros tipos de entidade via **plugin**. | S | RN-21 | MA, BR |
| RF-106 | **Texto do mestre obrigatório** em todo tipo de entidade, inclusive os de plugin, gerido pelo núcleo. | M | RN-104 | MA |
| RF-107 | Organização das entidades por **tipo, pastas e tags**. | M | RN-107 | MA |
| RF-108 | **Retenção de versões configurável** (idade X e quantidade Y), sempre mantendo a mais recente, protegendo versões referenciadas por snapshots e pedindo confirmação antes de poda grande. Snapshots automáticos com retenção própria. | M | RN-108 | RA |

## 4. Backup, importação e publicação
| ID | Requisito | Pri. | RN | Personas |
|---|---|---|---|---|
| RF-50 | **Baixar** o mundo como `.zip` (backup), em formato documentado e versionado, com tipo e versão no manifesto. | M | RN-10, RN-50 | MA |
| RF-51 | **Importar** um `.zip` substitui apenas o objeto correspondente (mundo, campanha). | M | RN-38, RN-50 | MA |
| RF-52 | Aviso de sobrescrita e **confirmação explícita** antes de importar, exigindo que o usuário **digite o nome do objeto**. | M | RN-39 | MA, JO |
| RF-53 | Snapshot automático **antes e depois** da importação. | M | RN-40 | MA |
| RF-54 | O sistema recusa importar um tipo de backup incompatível com o alvo. | M | RN-50 | MA |
| RF-55 | **Publicar** o mundo cria uma campanha como **snapshot independente**, com jogadores e permissões. | M | RN-11, RN-12 | MA |
| RF-56 | Um mundo gera **várias campanhas**. | M | RN-09 | MA |
| RF-57 | O Administrador baixa e importa a **instância inteira**. | M | RN-51 | RA |

## 5. Parte B: Campanhas e permissões
| ID | Requisito | Pri. | RN | Personas |
|---|---|---|---|---|
| RF-60 | Gerir campanhas e seus participantes (jogadores, espectadores). | M | RN-13 | MA |
| RF-61 | **Visão parcial**: o jogador só vê o que o Mestre liberou, também em busca, vínculos, API e eventos de tempo real. | M | RN-14, RN-53 | CA |
| RF-62 | O Mestre concede por jogador e por conteúdo as permissões de **ver** e opcionalmente **alterar**. | M | RN-15, RN-31 | MA, CA |
| RF-63 | O **Texto do mestre** nunca é exposto a quem não é Mestre (nem em histórico, busca, exportação a jogadores ou presença). | M | RN-30, RN-54 | MA |
| RF-64 | Alterações de jogadores respeitam as permissões e ficam no histórico. | M | RN-43 | CA |
| RF-65 | O Espectador tem acesso somente leitura ao que está ao vivo. | M | RN-16, RN-87 | DL |
| RF-66 | **Trazer mudanças do mundo para a campanha, entidade por entidade**, com diferenças visíveis e confirmação, sem recarregar a campanha. | S | RN-56, RN-78, RN-79 | MA |
| RF-67 | As alterações da campanha **não voltam** ao mundo. | M | RN-55 | MA |
| RF-68 | **Reconexão**: mescla automática se a queda durar até 10 min (configurável 5 a 10). Acima disso, revisão manual. O servidor revalida permissões ao reconectar. | M | RN-74 a RN-76 | CA |
| RF-69 | **Pré-visualização "ver como jogador"**: o Mestre confere o que cada jogador enxerga antes de liberar. | M | RN-14, RN-15 | MA |
| RF-103 | Uma campanha pode ter **vários Mestres** com os mesmos poderes, e um mundo **vários donos**. O **último Mestre** não pode sair sem transferir o papel. | M | RN-101, RN-105 | MA |
| RF-104 | Um Jogador pode controlar **vários personagens**, com um **principal**, cada um com ficha e token. | M | RN-102 | CA |

## 6. Plugins
| ID | Requisito | Pri. | RN | Personas |
|---|---|---|---|---|
| RF-70 | Instalar plugins copiando para a **pasta de plugins**. | M | RN-57 | RA, MA |
| RF-71 | O Mestre **ativa ou desativa** plugins por campanha. O **Administrador autoriza** os plugins para uso e pode bloqueá-los. | M | RN-58 | MA, RA |
| RF-72 | Plugins podem adicionar **tipos de entidade, fichas, regras de dados e elementos de interface**. | M | RN-21 | BR |
| RF-73 | Ao desativar/remover um plugin, os dados ficam **preservados e ocultos**, visíveis só ao Administrador. O Mestre é avisado antes. | M | RN-59 | MA, RA |
| RF-74 | Plugins não acessam o Texto do mestre nem dados fora do declarado e autorizado. | M | RN-44 | RA |
| RF-75 | **Modo desenvolvedor** (logs, recarga a quente, validação). | S/C | RN-88 | BR |
| RF-114 | Esquemas de plugin declaram **visibilidade por campo** (`mestre` ou `todos`), aplicada pelo núcleo no servidor. | M | RN-111 | BR |

## 7. Atualizações e administração
| ID | Requisito | Pri. | RN | Personas |
|---|---|---|---|---|
| RF-80 | Atualização **manual guiada** (baixar da página de releases, verificar checksum e assinatura, instalar por cima), com backup automático antes de migrar, recusa de iniciar em falha de migração ou banco de esquema mais novo, e **reversão automática** em falha. | M | RN-61, RN-68, RN-112 | RA |
| RF-81 | Verificação de versões **opt-in** (no máximo 1 por dia), com aviso e changelog. Fonte: GitHub Releases, URL configurável. **Pós-MVP.** | C | RN-60, RN-62, RN-63 | RA |
| RF-82 | Botão **"Desejo Atualizar"**: nunca aplica sozinho. Alerta ou bloqueia se há sessão de jogo ativa. **Pós-MVP.** | C | RN-64, RN-68 | RA |
| RF-83 | Verificação automática de **checksum e assinatura** (chave pública embutida) na atualização dentro do aplicativo, snapshot antes, migração versionada, reversão em falha. **Pós-MVP.** | C | RN-66 a RN-68 | RA |
| RF-84 | Canais estável (padrão) e pré-lançamento. | C | RN-65 | RA |
| RF-85 | Parâmetros do sistema configuráveis pelo Administrador (janela offline, prazo de sessão, verificação de versões). | M | RN-74, RN-81 | RA |
| RF-109 | **Backup automático da instância** (opt-in), com pasta e frequência configuráveis. | S | RN-109 | RA |
| RF-111 | **Painel do Administrador restrito à rede local** no modo público, com opção de liberar. | M | RN-116 | RA |
| RF-112 | **HTTPS** com certificado automático (ACME) ou informado quando exposto à internet, e **alerta forte** se estiver sem HTTPS. | M | RN-117 | RA |
| RF-113 | **Registros de segurança** (tentativas de login, IPs) com retenção padrão de 90 dias, configurável. | M | RN-115 | RA |

## 8. Parte C: Mesa (MVP parcial)
| ID | Requisito | Pri. | RN | Personas |
|---|---|---|---|---|
| RF-90 | O Mestre "puxa" conteúdo da campanha para uma **sessão agendada**. | M | RN-18 | MA |
| RF-91 | **Chat** de texto em tempo real com dois canais: **jogadores** e **espectadores**. | M | RN-19, RN-87 | CA, LU |
| RF-92 | Espectador lê os dois canais e escreve só no dos espectadores. Jogador lê e escreve só no dos jogadores. | M | RN-87 | CA, LU |
| RF-93 | O Mestre pode **limitar o chat dos espectadores** e **desligar por sessão** a leitura do canal dos jogadores. | S | RN-90, RN-96 | MA |
| RF-94 | **Rolagem de dados** (regras vindas de plugin), com **rolagens secretas do Mestre**. | M | RN-19, RN-21 | CA, MA |
| RF-95 | **Mapa de combate** com **tokens**, em tempo real, com o servidor como autoridade. O Mestre pode **ocultar tokens** dos jogadores. | M | RN-19, RN-52, RN-73 | MA, CA |
| RF-96 | **Fichas** de personagens e NPCs (estrutura dada por plugin). | M | RN-19, RN-21 | MA, CA |
| RF-97 | **Camada acessível do mapa**: lista de tokens com posição em texto, operação por teclado, anúncios configuráveis e texto alternativo do mapa e dos tokens. | M | RN-46, RN-122 | HE |
| RF-98 | **Handouts** de imagem. | M | RN-19 | MA, CA |
| RF-99 | **Neblina de guerra** e áreas ocultas no mapa. | S | RN-19 | MA |
| RF-100 | Tela de **"Licenças e atribuições"** (núcleo, dependências e plugins ativos), acessível, com os textos de atribuição exigidos. | M | RN-118, RN-119 | todas |
| RF-101 | O **validador de plugins** exige no manifesto licença(s), atribuição e indicação de alterações. | M | RN-118 | BR |
| RF-102 | **Compressão e conversão de imagens no cliente** antes do envio (por exemplo, PNG para WebP), com revalidação e reotimização no servidor. **A avaliar.** | C | RN-121 | MA |
| RF-105 | **Armazenamento do chat e das rolagens**: sessão mais recente em cache e anteriores em **armazenamento frio comprimido**, com prazo definido pelo Mestre (padrão 90 dias), aviso e opção de baixar antes de apagar. | M | RN-103, RN-106 | MA |
| RF-110 | O Mestre pode **ocultar a presença dos espectadores** para os jogadores. | M | RN-110 | MA |

## 9. Interface, aparência e navegação
| ID | Requisito | Pri. | RN | Personas |
|---|---|---|---|---|
| RF-115 | **Tema claro e escuro** que segue o navegador por padrão, com escolha manual. Respeita movimento reduzido, contraste e alto contraste do Windows. | M | RN-127, RN-46 | HE, todas |
| RF-116 | **Navegação principal por papel**: cada pessoa vê só os itens que usa, na mesma ordem. Abaixo de 768 px vira menu recolhível. | M | RN-128, RN-14 | todas |
| RF-117 | **Barra da sessão** da mesa com o botão **"Sair da mesa"**, que volta à navegação principal. | M | RN-128 | MA, CA |
| RF-118 | **Marca do Texto do mestre** (olho riscado e rótulo "Texto do mestre") em campo separado abaixo do Conteúdo, também para campos de plugin com visibilidade `mestre`. Vínculo para o que o jogador não vê aparece como texto simples. | M | RN-130, RN-111, RN-14 | MA, CA |
| RF-119 | **Painel da campanha do Mestre** (UC-37): resumo de participantes, permissões, mudanças do mundo ainda não trazidas, conteúdo alterado por jogadores, plugins e próxima sessão, com atalhos e atualização em tempo real. | M | RN-13, RN-14, RN-55 | MA |
| RF-120 | **Preferências de aparência** na conta: estilo, tema, navegação e cores, com verificação de contraste, prévia e volta ao padrão. **Pós-MVP.** | C | RN-126 | MA, CA, HE |
| RF-121 | **Landing page externa** da instância (nome, apresentação e regras editáveis pelo Administrador), sem dados de campanhas, mundos ou contas. **Pós-MVP.** | C | RN-129 | RA |
