# RPGFree — Personas

> **ARQUIVADO** (2026-11-29). Documento de origem das rodadas de levantamento, mantido para consulta histórica. Foi **substituído** pela documentação consolidada: veja o [índice](../README.md). Os números de RN, RF, UC e as decisões aqui podem estar **desatualizados**.


> Status: **rascunho para validação**. Data: 2026-11-26.
> Personas **fictícias**, construídas a partir das decisões das rodadas 1 a 4. Nomes, idades e perfis são ilustrativos. Referências no formato **RN-xx** apontam para as regras de negócio dos documentos [01](01-resumo-de-entendimento.md), [02](02-decisoes-rodada-2.md), [03](03-decisoes-rodada-3.md) e [04](04-decisoes-rodada-4.md).

## 1. Como usar este documento

- As personas guiam requisitos, casos de uso e decisões de interface. Em dúvida de prioridade, pergunte: "isso ajuda qual persona, em qual momento?"
- **Papel** (Administrador, Mestre, Jogador, Espectador) é o que o sistema controla. **Persona** é a pessoa real por trás do papel. Uma mesma pessoa pode acumular papéis (RN-02, RN-47).
- As personas primárias definem o **MVP**. As secundárias são consideradas, mas não conduzem o escopo inicial.

## 2. Visão geral

| Persona | Papel no sistema | Prioridade | Parte do projeto |
|---|---|---|---|
| **Marina**, a Mestre criadora | Mestre (e Administradora) | **Primária** | A, B, C |
| **Caio**, o Jogador | Jogador | **Primária** | B, C |
| **Rafael**, o Administrador de TI | Administrador | **Secundária** (mas crítica) | Sistema |
| **Dona Lúcia**, a Espectadora | Espectador | **Secundária** | B, C |
| **Bruno**, o Desenvolvedor de plugin | (usuário técnico) | **Secundária** | Sistema |
| **Helena**, a Jogadora com baixa visão | Jogador | **Transversal** (acessibilidade) | B, C |
| **Joãozinho**, o Usuário que precisa de guia | Administrador/Mestre | **Primária** (teste do Setup Wizard) | Sistema, A |
| **Paulo**, o Mestre que migra de outra ferramenta | Mestre | **Secundária** (fora do MVP) | A |
| **Duda**, a Jogadora no dispositivo do Mestre | Jogador | **Secundária** (fora do MVP) | C |
| **Teo**, o Criador de conteúdo | Mestre | **Could Have** | Futuro |

## 3. Personas primárias

### 3.1 Marina, a Mestre criadora

| | |
|---|---|
| **Idade / ocupação** | 29 anos, analista de marketing |
| **Papéis** | Mestre. Também acumula o de Administradora, pois instala o sistema no próprio computador |
| **Experiência técnica** | Perfil **leigo ou semi-leigo**: conhecimento limitado de sistemas de internet. Usa Word, Notion e Discord. Nunca configurou servidor (validado) |
| **Experiência com RPG** | 8 anos de mesa, mestra de duas campanhas ao mesmo tempo |
| **Dispositivos** | Notebook (principal), celular (consulta) |

**Contexto.** Marina cria mundos próprios, com muita história, e tem anotações espalhadas entre documentos, wikis e cadernos. Quer um lugar só para organizar tudo e depois levar para a mesa sem retrabalho.

**Objetivos**
- Escrever e organizar o mundo (personagens, locais, calendário próprio, linha do tempo, famílias, bestiário, itens) em um editor confortável (Parte A).
- Ligar entidades entre si digitando só o nome, sem copiar texto (RN-07).
- Publicar o mundo como campanha e escolher o que cada jogador pode ver (RN-11, RN-14, RN-15).
- Guardar segredos do mundo sem medo de vazarem (RN-29, RN-30).
- Conduzir a sessão sem tropeçar na ferramenta (Parte C).
- No futuro, mestrar com **mapa de combate**, usando **plugins que baixou** para as fichas e demais regras do sistema escolhido (RN-21, RN-57, RN-58).
- Instalar o sistema sem ajuda técnica (RN-45).

**Frustrações**
- Perder texto escrito por queda de energia ou fechamento acidental do navegador (RN-05).
- Ferramentas que exigem assinatura ou deixam os dados na mão de terceiros (RN-23).
- Ter de recriar em outra ferramenta o que já escreveu.
- Mostrar sem querer um segredo na tela compartilhada durante a sessão.
- Linguagem técnica em mensagens de erro.

**Citação.** *"Quero escrever meu mundo uma vez e usar em todas as minhas mesas, sem que meus jogadores vejam o que não devem."*

**Como o RPGFree ajuda**
- Editor rich text com cache local (RN-05).
- Campos separados de **Conteúdo** e **Texto do mestre** (RN-29).
- Instalação por binário ou pacote, sem Docker (RN-45).
- Baixar `.zip` para backup e importar com confirmação e snapshots (RN-10, RN-38 a RN-40).
- Histórico de alterações para desfazer erros (RN-41).

**Cenários típicos**
1. Cria o mundo "Terras de Aldur" e vincula `localizacao:aldur` ao perfil de um personagem.
2. Publica o mundo como campanha, adiciona três jogadores e libera só os locais já visitados.
3. Descobre que mudou um detalhe no mundo e traz a atualização, entidade por entidade, para a campanha em andamento (RN-56).

---

### 3.2 Caio, o Jogador

| | |
|---|---|
| **Idade / ocupação** | 24 anos, estudante de engenharia |
| **Papel** | Jogador |
| **Experiência técnica** | Média. Usa o celular o dia todo e jogos online |
| **Experiência com RPG** | 3 anos, joga em duas mesas |
| **Dispositivos** | Celular (dia a dia) e notebook (nas sessões) |

**Contexto.** Caio não instala nada: recebe do Mestre um endereço, um usuário e uma senha (RN-33). Quer consultar o que seu personagem sabe sobre o mundo e, na sessão, jogar sem fricção.

**Objetivos**
- Entrar com o usuário que o Mestre criou e trocar a senha (RN-86).
- Ler só o que o Mestre liberou: lugares, NPCs, handouts (RN-14).
- Editar a ficha e as anotações do próprio personagem, quando permitido (RN-15, RN-43).
- Ver mudanças feitas pelo Mestre sem recarregar a página (RN-17, RN-56).
- Na mesa, rolar dados, falar no chat e mover o token com resposta imediata (RN-19, RN-20).

**Frustrações**
- Cadastros longos e e-mails de confirmação.
- Perder o acesso e depender do Mestre para tudo (por isso o código de recuperação, RN-34 e RN-48).
- Página lenta ou travada em horário de sessão.
- Não saber o que pode ou não editar.
- Spoilers: ver sem querer algo que o Mestre não queria revelar.

**Citação.** *"Quero entrar, ver minha ficha e jogar. Só isso."*

**Como o RPGFree ajuda**
- Conta criada pelo Mestre, sem cadastro próprio (RN-33).
- Código de recuperação exibido uma única vez, que ele guarda (RN-48).
- Lista de sessões ativas, com botão "Encerrar sessões" caso perca o celular (RN-85).
- Tempo real com cursores e presença (RN-17).

**Cenários típicos**
1. Recebe o convite, entra pela primeira vez, troca a senha e salva o código de recuperação.
2. Edita as anotações do personagem enquanto o Mestre edita outra página, ambos vendo os cursores.
3. Perde a conexão por 3 minutos no ônibus. As alterações são mescladas ao reconectar (RN-74).

## 4. Personas secundárias

### 4.1 Rafael, o Administrador de TI

| | |
|---|---|
| **Idade / ocupação** | 34 anos, desenvolvedor, hospeda um servidor para um grupo de 12 amigos |
| **Papel** | Administrador (pode ou não ser Mestre) |
| **Experiência técnica** | Alta. Mantém serviços em um VPS |

**Objetivos**
- Instalar em minutos e manter estável (RN-45).
- Controlar quem tem conta, quais plugins existem e quando atualizar (RN-47, RN-57, RN-58).
- Fazer backup e restauração da instância inteira (RN-51).
- Ter uma saída segura quando alguém perde senha e código (RN-37, RN-80).
- Atualizar com segurança, escolhendo o momento (RN-60 a RN-70).
- Configurar parâmetros como janela offline e prazo da sessão (RN-74, RN-81).

**Frustrações**
- Atualizações automáticas que quebram a mesa no meio da sessão.
- Dados pessoais enviados a terceiros sem aviso (RN-69).
- Plugins sem controle, com acesso a dados sensíveis (RN-44).
- Sem um jeito claro de ver quem está conectado e encerrar sessões (RN-85).

**Citação.** *"Preciso confiar que o servidor não me dá dor de cabeça e que os dados dos meus amigos estão seguros."*

**Como o RPGFree ajuda**
- Atualização opt-in com verificação de assinatura, snapshot e reversão (RN-66 a RN-68).
- Gestão de plugins (instalar, bloquear, ver dados ocultos) (RN-58, RN-59).
- Utilitário de linha de comando para resgate (RN-80).
- LGPD considerada desde o início (RN-25).

---

### 4.2 Dona Lúcia, a Espectadora

| | |
|---|---|
| **Idade / ocupação** | 61 anos, aposentada, mãe de um jogador |
| **Papel** | Espectador |
| **Experiência técnica** | Baixa. Usa WhatsApp e navegador, no tablet |

**Contexto.** Acompanha as aventuras do filho e de amigos como espectadora. Não joga nem edita.

**Objetivos**
- Entrar e acompanhar a sessão em andamento, só em leitura, e **participar do chat** (RN-16, RN-87).
- Usar com fonte grande e poucos cliques.

**Frustrações**
- Interface cheia de botões que ela não entende.
- Medo de "estragar" algo clicando errado.
- Letras pequenas, contraste baixo.

**Como o RPGFree ajuda**
- Papel somente leitura, com **chat** liberado e sem ações destrutivas (RN-16, RN-87).
- WCAG 2.2 AA e as heurísticas de Nielsen, com ênfase em prevenção de erros e reconhecimento em vez de memorização (RN-46).

---

### 4.3 Bruno, o Desenvolvedor de plugin

| | |
|---|---|
| **Idade / ocupação** | 27 anos, desenvolvedor, joga um sistema de RPG brasileiro de nicho |
| **Papel** | Usuário técnico (não é um papel do sistema) |
| **Experiência técnica** | Alta, sem linguagem de preferência |

**Objetivos**
- Criar um plugin com a ficha, os tipos de entidade e as regras de rolagem do seu sistema (RN-21).
- Distribuí-lo como `.zip` e vê-lo funcionar copiando para a pasta de plugins (RN-57).
- Ter documentação clara e pontos de extensão estáveis.

**Frustrações**
- API instável que quebra a cada versão.
- Falta de documentação e de exemplos.
- Limitações de segurança sem explicação (RN-44).

**Como o RPGFree ajuda**
- Núcleo agnóstico de sistema, com plugin como forma oficial de suporte (RN-21).
- Plugin ativado por campanha pelo Mestre (RN-58).
- Documentação, versionamento de API e do formato de backup (RN-50).
- **Modo desenvolvedor** (logs de plugin, recarga a quente) como evolução, prioridade **Should/Could Have** (RN-88).

---

### 4.4 Joãozinho, o Usuário que precisa de guia

| | |
|---|---|
| **Idade / ocupação** | 41 anos, contador, quer mestrar para os filhos e amigos |
| **Papel** | Administrador e Mestre (os dois, pois instala e usa) |
| **Experiência técnica** | Muito baixa. **Más experiências anteriores com software**: já desistiu de ferramentas por mensagens confusas e passos demais |
| **Dispositivos** | Notebook com Windows |

**Contexto.** Joãozinho se anima com a ideia, mas tem pouca confiança. Qualquer tela que não entende o faz achar que quebrou algo. Se o primeiro contato for ruim, abandona. Ele é o **teste de fogo do Setup Wizard**: se ele conseguir, o projeto atende o usuário mais difícil.

**Objetivos**
- Instalar, abrir pela primeira vez e chegar ao **primeiro mundo criado** sem pedir ajuda.
- Convidar os primeiros jogadores sem entender de redes, portas ou IP.
- Saber sempre **o que está acontecendo** e **o que fazer a seguir**.

**Frustrações**
- Jargão (servidor, porta, banco de dados).
- Muitas decisões antes de começar.
- Medo de apagar algo e não conseguir desfazer.
- Mensagens de erro que não dizem como resolver.

**Citação.** *"Me diga o que fazer, um passo de cada vez, e que eu não consiga estragar nada."*

**Como o RPGFree ajuda**
- **Setup Wizard** guiado no primeiro uso (RN-89).
- Padrões seguros e sem exigir decisões técnicas (RN-45).
- Confirmações claras antes de ações destrutivas e possibilidade de desfazer (RN-39, RN-40, RN-41).
- Heurísticas de Nielsen: visibilidade do estado, prevenção de erros, ajuda e documentação (RN-46).

**Cenários típicos**
1. Instala, abre pela primeira vez e o assistente cria a conta de Administrador, mostra o **código de recuperação** uma única vez e explica por que guardá-lo (RN-48).
2. O assistente pergunta: "Vai jogar só neste computador ou convidar amigos pela internet?" e configura o necessário.
3. Termina com uma lista de "primeiros passos": criar um mundo, convidar um jogador, fazer um backup.

---

### 4.5 Paulo, o Mestre que migra de outra ferramenta *(fora do MVP)*

| | |
|---|---|
| **Idade / ocupação** | 36 anos, designer, mestra há 10 anos |
| **Papel** | Mestre |
| **Experiência técnica** | Média |

**Contexto.** Paulo tem anos de conteúdo em outras ferramentas (documentos, wikis, outras plataformas). Só migra se não precisar redigitar tudo.

**Objetivos**
- Trazer o conteúdo existente para o RPGFree com o mínimo de retrabalho.
- Reconhecer rapidamente o que é equivalente (entidades, links, mapas).

**Frustrações**
- Formatos que perdem texto e links.
- Importação que "dá certo" sem avisar o que ficou de fora.

**Observação.** O backup `.zip` (RN-10, RN-50) é do próprio RPGFree. **Importar de outras ferramentas** está **fora do MVP** (RN-91).

---

### 4.6 Duda, a Jogadora no dispositivo do Mestre *(fora do MVP)*

| | |
|---|---|
| **Idade / ocupação** | 19 anos, joga numa mesa presencial |
| **Papel** | Jogadora |
| **Experiência técnica** | Média |

**Contexto.** Na mesa presencial, a Duda não tem notebook ou prefere não usar o próprio aparelho. Quer jogar usando a tela do Mestre ou um dispositivo compartilhado.

**Objetivos**
- Consultar a ficha e rolar dados sem criar um cadastro completo para uma única noite.

**Observação.** Isso **tensiona a RN-01** (login obrigatório) e a segurança de sessões (RN-85). Fica **fora do MVP**, com evolução prevista para **conta de convidado temporária** criada pelo Mestre (RN-92).

## 5. Persona transversal de acessibilidade

### 5.1 Helena, a Jogadora com baixa visão

| | |
|---|---|
| **Idade / ocupação** | 32 anos, professora |
| **Papel** | Jogadora |
| **Necessidades** | Baixa visão, usa **leitor de tela** e **ampliação** de até 300%; às vezes navega só pelo teclado |

**Objetivos**
- Participar da mesma forma que os demais, incluindo o chat, a ficha e a leitura do mundo.
- Saber o que acontece no mapa de combate por **alternativas textuais**.

**Frustrações**
- Botões sem rótulo, contraste fraco, foco invisível.
- Conteúdo que só se opera com o mouse.
- Mapas e tokens sem descrição.

**Requisitos derivados**
- WCAG 2.2 AA em todas as telas (RN-46), incluindo operação por teclado.
- Mapa de combate com alternativa textual e controle por teclado, na medida do viável (RN-46, ADR próprio).
- Editor colaborativo com anúncios acessíveis para presença e mudanças de outros usuários.
- Não depender só de cor para informar estado (por exemplo, o aviso de conflito de RN-72).

## 6. Persona futura (Could Have)

### 6.1 Teo, o Criador de conteúdo

Autor de cenários que quer compartilhar ou distribuir mundos prontos. **Fora do escopo atual**: depende de comunidade, marketplace e moderação, que foram adiados por segurança, LGPD e acessibilidade. Documentado apenas para não fechar portas na arquitetura (por exemplo, formato de `.zip` portátil e versionado, RN-10 e RN-50).

## 7. Matriz persona × papel × parte

| Persona | Administrador | Mestre | Jogador | Espectador | A | B | C |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Marina | ✔ | ✔ | | | ✔ | ✔ | ✔ |
| Caio | | | ✔ | | | ✔ | ✔ |
| Rafael | ✔ | (opc.) | | | | | |
| Dona Lúcia | | | | ✔ | | ✔ | ✔ |
| Bruno | | | | | | | |
| Helena | | | ✔ | | | ✔ | ✔ |
| Joãozinho | ✔ | ✔ | | | ✔ | | |
| Paulo | | ✔ | | | ✔ | | |
| Duda | | | ✔ | | | | ✔ |
| Teo | | ✔ | | | ✔ | | |

## 8. Decisões da validação das personas

| # | Tema | Decisão |
|---|---|---|
| 1 | Marina | Perfil **leigo ou semi-leigo**, conhecimento limitado de sistemas de internet. Quer organizar mundo e campanha e, no futuro, mestrar com mapa de combate usando plugins baixados para as fichas. |
| 2 | Acessibilidade | **Helena** e **Dona Lúcia** são as personas de **teste dos pontos de acessibilidade**. Viram critérios de aceite das interfaces. |
| 3 | Modo desenvolvedor | Aceito como **Should Have ou Could Have** (RN-88). |
| 4 | Espectador | Vê **somente o que existe ao vivo** e pode **interagir no chat** (RN-87). |
| 5 | Novas personas | Aceitas: **Joãozinho** (guia passo a passo, Setup Wizard), **Paulo** (migra de outra ferramenta) e **Duda** (joga no dispositivo do Mestre). |

### Regras de negócio decorrentes
- **RN-16 (revisada)** O Espectador não edita conteúdo, mas **participa do chat** da sessão.
- **RN-87** O Espectador vê **apenas o que está ao vivo** (sessão em andamento, no que o Mestre expôs aos presentes). Não navega pelo mundo ou pela campanha fora da sessão. Pode escrever no chat, sujeito às regras da mesa. *(quanto à moderação do chat, ver ponto 9.3)*
- **RN-88** *(Should/Could Have)* O sistema oferece um **modo desenvolvedor** para plugins: logs detalhados, recarga a quente e validação do plugin. Só o Administrador o habilita.
- **RN-89** O sistema oferece um **Setup Wizard** guiado no primeiro uso:
  - cria a conta do Administrador, exibindo o código de recuperação uma única vez (RN-48);
  - pergunta o modo de uso (só neste computador ou com amigos) e aplica padrões seguros;
  - evita jargão técnico e decisões desnecessárias;
  - termina com uma lista de "primeiros passos" (criar mundo, convidar jogador, fazer backup).
  O assistente deve cumprir WCAG 2.2 AA e ser **testado com a persona Joãozinho** como critério de aceite.

## 9. Decisões da segunda validação

| # | Tema | Decisão |
|---|---|---|
| 1 | Setup Wizard | **Must Have.** |
| 2 | Importar de outras ferramentas (Paulo) | **Fora do MVP.** |
| 3 | Chat do Espectador | O Mestre pode **limitar** os espectadores, e eles têm **canal separado** dos jogadores. |
| 4 | Jogador sem conta (Duda) | **Fora do escopo por ora.** Evolui para **conta de convidado temporária** (opção a) assim que possível. |
| 5 | Ajuda guiada | **Ajuda contextual** além do primeiro uso. |

### Regras de negócio decorrentes
- **RN-89 (revisada)** O **Setup Wizard** é **Must Have**. No MVP, o assistente cobre o **uso local** e a **rede local** (RN-95). A configuração de **acesso pela internet** é **Could Have** (RN-94).
- **RN-94** *(Could Have)* Ao escolher o modo "convidar amigos pela internet", o Setup Wizard conduz a configuração de acesso remoto:
  - verifica se o servidor está acessível de fora, mostra o **endereço** que os amigos devem usar e permite **copiá-lo** com um clique;
  - configura a **porta** do servidor e orienta (ou automatiza, se possível) o **redirecionamento de porta** no roteador;
  - explica cada passo em linguagem simples, sem jargão (RN-89, RN-93);
  - testa a conexão e informa **sucesso ou o que falhou**, com instruções de correção;
  - ativa por padrão proteções mínimas de acesso remoto (por exemplo, conexão cifrada, quando viável);
  - oferece uma saída "voltar para uso só neste computador", que desfaz a abertura.
  *(Could Have: só entra depois de o estudo de mitigação de riscos, em ADR, concluir um caminho seguro; ver seção 10 e R-05)*
- **RN-95** No MVP, o Setup Wizard oferece dois modos: **só neste computador** e **rede local** (amigos na mesma casa ou rede). Para os dois, mostra o endereço de acesso e como copiá-lo. O acesso pela internet **não é configurado pelo assistente** no MVP; a documentação e a ajuda contextual (RN-93) explicam as opções disponíveis.
- **RN-97** Para convidar amigos **fora da rede local** no MVP, o sistema oferece um **guia na documentação e na ajuda contextual** (RN-93) que explica as opções, os riscos e a alternativa de hospedagem em nuvem (RN-23). A solução guiada e mais segura fica para depois do estudo de mitigação (ADR).
- **RN-96** O Mestre pode **desligar a leitura do canal dos jogadores pelos espectadores** (por sessão). O padrão é leitura permitida (RN-87).
- **RN-87 (revisada)** O chat tem dois canais: **canal dos jogadores** e **canal dos espectadores**.
  - O **Espectador** pode **ler os dois canais** e **escrever apenas no canal dos espectadores**.
  - O **Jogador** só **lê e escreve no canal dos jogadores**. Não vê o canal dos espectadores.
  - O **Mestre** acompanha os dois canais.
  - O Espectador continua vendo apenas o que está ao vivo (nunca o mundo ou a campanha fora da sessão).
- **RN-90** O **Mestre pode limitar o chat dos espectadores** (por exemplo, silenciar um espectador, desativar o canal ou restringi-lo temporariamente). Os mecanismos exatos serão definidos nos requisitos.
- **RN-91** A **importação de conteúdo de outras ferramentas** está **fora do MVP**. Quando entrar, deve ser pensada como extensão (plugin), com Markdown ou texto como primeiro formato (Could Have).
- **RN-92** **Jogador sem conta própria** está **fora do escopo** inicial (vale a RN-01). A evolução prevista é a **conta de convidado temporária**, criada pelo Mestre e válida só para a sessão.
- **RN-93** O sistema oferece **ajuda contextual** persistente (dicas na própria tela, explicação do que cada ação faz, e possibilidade de reabrir tutoriais), além do Setup Wizard. Pode ser ativada ou desativada pelo usuário. Prioridade **Should Have** (o Setup Wizard é Must Have).

### Respostas da terceira validação
- O Setup Wizard **configura rede, endereços e portas** quando o usuário escolhe convidar amigos (RN-94).
- O Espectador **lê os dois canais** e escreve só no dos espectadores. O Jogador lê e escreve só no dos jogadores (RN-87).
- A ajuda contextual é **Should Have** (RN-93).

### Respostas da quarta validação
- O **acesso pela internet** (abrir o servidor) fica como **Could Have** no Wizard (RN-94). No MVP o Wizard cobre uso local e rede local (RN-95).
- As **possibilidades de mitigação da exposição à internet** serão **investigadas** antes de qualquer implementação (estudo e ADR).
- O Mestre pode **desligar por sessão** a leitura do canal dos jogadores pelos espectadores (RN-96).

## 10. Riscos e pontos em aberto

### Riscos
| ID | Risco | Mitigação / situação |
|---|---|---|
| **R-05** | **Expor o servidor à internet** para um usuário leigo: roteadores diferentes, CGNAT do provedor (sem IP público), IP que muda, exposição a varreduras e ataques. | O assistente **não abre** o servidor no MVP (RN-94 é Could Have). Estudar mitigações em ADR antes de implementar. |
| **R-06** | **Wizard prometendo o que não consegue** (roteadores e provedores). | Reduzido pelo escopo do MVP (uso local e rede local). Se RN-94 entrar: testar a conexão antes de dizer "pronto" e falhar de forma amigável. |
| **R-07** | **Espectador lendo o canal dos jogadores** pode revelar planos e spoilers. | Mestre desativa por sessão (RN-96). |

### Pontos em aberto
1. **Estudo de mitigação da exposição à internet (ADR):** avaliar, sem decidir agora:
   - redirecionamento de porta (UPnP ou manual guiado);
   - túnel de terceiros (dispensa abrir portas, mas traz dependência externa e privacidade a avaliar);
   - VPN privada entre os participantes;
   - hospedagem em nuvem pelo Mestre (RN-23);
   - HTTPS e certificado/domínio para leigos.
   Critérios: segurança, funcionar para leigos, privacidade (LGPD), custo e dependências externas.
2. ~~Convidar amigos fora da rede local no MVP~~ **Resolvido** (RN-97): guia na documentação e na ajuda contextual, até existir uma solução mais segura.

## 11. Próximos passos

1. O ponto 1 da seção 10 (estudo de mitigação) segue como ADR futuro. Os demais estão resolvidos.
2. Gerar os **Requisitos funcionais e não funcionais** em `06-requisitos.md`, com rastreio às RN e às personas.
3. Em seguida, **casos de uso** das Partes A e B.
