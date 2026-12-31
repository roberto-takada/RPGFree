# RPGFree — Glossário

> **Versão consolidada 1.0** (2026-11-29). Termos usados em todos os documentos. Em dúvida entre dois significados, vale o deste glossário.

## Papéis

| Termo | Definição |
|---|---|
| **Administrador** | Papel do **sistema**. Gere usuários, plugins, atualizações, backups da instância e configurações. Pode ser a mesma pessoa que o Mestre (RN-02, RN-47). |
| **Mestre** | Papel **por campanha**. Cria mundos, publica campanhas, concede permissões e conduz a mesa. Uma campanha pode ter vários Mestres, todos com os mesmos poderes (RN-101). |
| **Jogador** | Papel **por campanha**. Vê e edita só o que o Mestre liberou. Pode controlar vários personagens (RN-102). |
| **Espectador** | Papel **por campanha**. Vê só o que está **ao vivo** e participa do canal de chat dos espectadores (RN-16, RN-87). |
| **Desenvolvedor de plugin** | Ator externo que cria plugins. Não é papel do sistema. |

## Conteúdo e campanha

| Termo | Definição |
|---|---|
| **Mundo (cenário)** | Conjunto de entidades criado na Parte A. É o "molde" de uma ou mais campanhas. |
| **Entidade** | Unidade de conteúdo (personagem, local, item, criatura ou tipo de plugin) com nome completo, nome curto, **Conteúdo** e **Texto do mestre**. |
| **Conteúdo** | Campo de texto da entidade que pode ser liberado aos jogadores. |
| **Texto do mestre** | Campo de texto privado da entidade, **nunca** exposto a quem não é Mestre (RN-30). |
| **Nome curto** | Identificador da entidade usado nos vínculos (`tipo:nomecurto`). |
| **Vínculo** | Referência de um texto a uma entidade, feita pelo identificador. É **referência viva** (RN-07, RN-08). |
| **Campanha** | Instância jogável criada a partir de um mundo, como **snapshot independente**, com participantes e permissões. |
| **Permissão** | Concessão do Mestre sobre o Conteúdo de uma entidade: **ver** e opcionalmente **alterar**. |
| **Visão parcial** | Regra de que o jogador só vê o que o Mestre liberou (RN-14). |
| **Publicar** | Criar uma campanha a partir de um mundo, com jogadores e permissões. |
| **Baixar** | Exportar um objeto (mundo, campanha, instância) para um `.zip` local de backup. |
| **Importar** | Restaurar um backup, **substituindo** o objeto correspondente, com snapshots antes e depois. |
| **Apelido** | Nome exibido aos demais usuários. Alterável, com efeito retroativo (RN-100). |

## Versões e armazenamento

| Termo | Definição |
|---|---|
| **Versão** | Estado legível e imutável de uma entidade em um instante (RN-41, RN-77). |
| **Snapshot** | Estado completo de um mundo ou campanha em um instante. É uma lista de referências a versões. |
| **Armazenamento frio** | Arquivo comprimido com o chat e as rolagens de uma sessão de jogo antiga (RN-103). |
| **Pacote (de backup)** | Arquivo `.zip` com manifesto (tipo e versão do formato), dados e mídia. |
| **Instância** | Uma instalação do RPGFree, com seus usuários, mundos e campanhas. |

## Design e interface

| Termo | Definição |
|---|---|
| **Token de design** | Variável semântica de cor ou forma (`--ac`, `--sf`, `--gm`) lida pelas telas. Não confundir com o **token** do mapa. |
| **Conceito visual** | Conjunto de fontes, cantos e paletas (01 Grimório moderno, 02 Mesa digital, 03 Atlas) aplicado sobre a mesma interface (RN-126). |
| **Tema** | Variação clara ou escura de um conceito. Segue o navegador por padrão (RN-127). |
| **Painel da campanha** | Visão do **Mestre** com o resumo da campanha e atalhos para gerir participantes, permissões e mudanças (UC-37). A visão do Jogador é a **Consulta da campanha** (UC-33). |
| **Barra da sessão** | Barra que substitui a navegação principal durante a mesa, com o botão "Sair da mesa" (RN-128). |

## Mesa e tempo real

| Termo | Definição |
|---|---|
| **Sessão de jogo** | Encontro agendado de uma campanha na mesa (Parte C). Não confundir com sessão de login. |
| **Sessão de login** | Acesso autenticado de um usuário a partir de um dispositivo. Pode ser encerrada. |
| **Mapa** | Imagem de fundo com grade onde ficam os tokens. Uma campanha tem vários mapas. |
| **Token** | Representação de um personagem, NPC ou criatura no mapa. Tem posição, visibilidade e controlador. |
| **Handout** | Imagem compartilhada com jogadores durante a sessão. |
| **Neblina de guerra** | Área do mapa oculta aos jogadores. Decidida no servidor (RN-123). |
| **Servidor autoritativo** | O servidor decide o estado final (tokens, rolagens). O cliente apenas propõe (RN-73). |
| **CRDT** | Estrutura de dados cujas edições concorrentes **convergem** sem conflito. Usada nos textos (RN-71). |
| **Presença e cursores** | Indicação de quem está online e onde edita. |
| **Janela offline** | Tempo máximo de desconexão (10 minutos por padrão) em que o cliente mescla automaticamente ao reconectar (RN-74). |

## Plugins

| Termo | Definição |
|---|---|
| **Plugin** | Extensão da comunidade que acrescenta tipos de entidade, fichas, regras de dados e elementos de interface. No MVP é um **pacote de dados declarativo** (ADR-004). |
| **Manifesto** | Arquivo JSON que descreve o plugin: identificação, versão da API, permissões, licenças. |
| **Plugin de referência** | Plugin do D&D SRD 5.1 (CC BY 4.0), em repositório separado (ADR-007). |
| **Camada declarativa** | Plugins sem execução de código de terceiros. É a única camada do MVP. |

## Instalação e rede

| Termo | Definição |
|---|---|
| **Setup Wizard** | Assistente guiado do primeiro uso (RN-89). |
| **Modo local** | Servidor acessível só no computador (`localhost`) ou na rede local (RN-95). |
| **Modo público** | Servidor exposto à internet, por abertura de portas ou VPS (RN-114). Exige cuidados e HTTPS (RN-117). |
| **VPS** | Servidor virtual alugado, com IP público, onde o Mestre hospeda a instância. |
| **CGNAT** | Situação em que o provedor não dá IP público ao cliente, impedindo abrir portas no roteador. |
| **ACME** | Protocolo de emissão automática de certificados HTTPS. |

## Engenharia

| Termo | Definição |
|---|---|
| **RN** | Regra de negócio. Catálogo em [Regras de negócio](02-engenharia-de-requisitos/regras-de-negocio.md). |
| **RF / RNF** | Requisito funcional / não funcional. |
| **UC** | Caso de uso. |
| **ADR** | *Architecture Decision Record*: registro de uma decisão de arquitetura. |
| **MoSCoW** | Priorização em **M**ust, **S**hould, **C**ould e **W**on't. |
| **MVP** | Primeira entrega: Partes A e B completas e Parte C parcial (mapa, chat, dados, fichas, handouts). |
| **PoC / spike** | Prova de conceito curta, com critérios objetivos. |
| **DCO** | *Developer Certificate of Origin*, declaração de origem das contribuições (`Signed-off-by`). |
| **SPDX** | Padrão de identificadores de licença. |
| **SRD** | *System Reference Document*, parte aberta das regras de um jogo. |
| **OGL / CC BY** | Licenças abertas de conteúdo (Open Game License, Creative Commons Atribuição). |

## Nomes no código

Nomes em inglês usados em código, banco e API ([ADR-012](adr/ADR-012-ferramentas-e-convencoes.md)). Termo novo do domínio entra aqui antes de entrar no código.

| Termo | No código |
|---|---|
| Administrador | Administrator |
| Mestre | GameMaster (abreviado `Gm` em compostos) |
| Jogador | Player |
| Espectador | Spectator |
| Apelido | Nickname |
| Mundo | World |
| Campanha | Campaign |
| Entidade | Entity |
| Personagem, local, item, criatura | Character, Location, Item, Creature |
| Conteúdo | Content |
| Texto do mestre | GmNotes |
| Nome curto | ShortName |
| Vínculo | EntityLink |
| Permissão | Permission |
| Publicar, baixar, importar | Publish, Export, Import |
| Versão (de entidade) | EntityVersion |
| Snapshot | Snapshot |
| Armazenamento frio | ColdStorage |
| Sessão de jogo | GameSession |
| Sessão de login | LoginSession |
| Mapa | BattleMap |
| Token (do mapa) | MapToken |
| Token de design | DesignToken |
| Ficha | CharacterSheet |
| Rolagem | DiceRoll |
| Handout | Handout |
| Neblina de guerra | FogOfWar |
| Plugin, manifesto | Plugin, PluginManifest |
| Instância | Instance |
