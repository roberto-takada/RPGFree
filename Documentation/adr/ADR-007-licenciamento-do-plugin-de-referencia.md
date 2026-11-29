# ADR-007: Licenciamento do plugin de referência (OGL e GPL)

- **Estado:** **Aceito** (2026-11-29), sujeito à verificação jurídica antes do lançamento público
- **Data:** 2026-11-29
- **Relacionado:** ADR-001 (dependências), ADR-004 (plugins declarativos, manifesto, API 0.x), RN-21, RN-26, RN-57, RN-58, RF-70 a RF-74, RF-96, RNF-15, RNF-16, RNF-17.

> **Aviso importante:** este ADR é um **estudo técnico de opções**, **não é aconselhamento jurídico**. As informações sobre licenças refletem o entendimento do autor do documento e **precisam ser verificadas** nos **textos oficiais vigentes** e, de preferência, com um **advogado** ou organização especializada em licenças de software livre antes de qualquer lançamento público. Itens marcados **(a verificar)** são especialmente sensíveis.

## 1. Contexto e problema

O projeto é licenciado sob **GNU GPL ≥ 3** (rodada 1). O **plugin de referência** escolhido foi o **SRD d20 sob a OGL** (decisão registrada na validação dos requisitos, arquivada em [historico/](../historico/06-requisitos.md)). Ele serve para:
- **validar a arquitetura de plugins** no MVP (fichas, regras de dados, pacotes de dados, RF-96);
- dar ao usuário leigo **algo jogável** na primeira execução;
- servir de **exemplo** para a comunidade (RNF-17).

O conteúdo de um SRD (texto de regras, magias, monstros, tabelas) é **material de terceiros**, com licença própria, e **não** pode ser tratado como se fosse parte da GPL. O problema é **como incluir e distribuir esse conteúdo respeitando as duas licenças**, e como ensinar a comunidade a fazer o mesmo.

### Perguntas que este ADR responde
1. **"SRD d20" é qual material?** O termo é ambíguo (seção 3).
2. **OGL e GPL são compatíveis?** Podem ser combinadas no mesmo pacote?
3. **Onde e como distribuir** o plugin de referência?
4. **Quais obrigações** (avisos, atribuição) o projeto e o usuário têm?
5. **Que políticas de licença** o projeto adota para o resto (dependências, esquemas, documentação, contribuições)?

## 2. Critérios de decisão

| # | Critério | Peso |
|---|---|:-:|
| L1 | **Segurança jurídica** (licença estável, clara, difícil de ser revogada ou reinterpretada) | Alto |
| L2 | **Compatibilidade com a GPL ≥ 3** sem exigir mudar a licença do núcleo | Alto |
| L3 | **Facilidade de cumprir** as obrigações (avisos, atribuição) | Alto |
| L4 | **Adoção e valor para o usuário** (sistema conhecido, conteúdo útil) | Médio |
| L5 | **Tradução para PT-BR** (RNF-15): possibilidade legal e custo | Médio |
| L6 | **Risco de marca** (uso de nomes e logotipos protegidos) | Alto |
| L7 | **Simplicidade para contribuidores e para a comunidade de plugins** | Médio |
| L8 | **Esforço** de empacotar e manter | Médio |

## 3. O que é "SRD d20"?

"SRD" significa *System Reference Document*. Há **vários** com licenças **diferentes**. Os principais candidatos (versões e licenças **a verificar** nas fontes oficiais, pois mudaram nos últimos anos):

| Material | Sistema | Licença (entendimento a verificar) | Observações |
|---|---|---|---|
| **d20 SRD 3.5** | D&D 3.5 e derivados | **OGL 1.0a** | O "SRD d20" clássico. Base de Pathfinder 1ª edição e de muitos jogos "old school". |
| **D&D SRD 5.1** | D&D 5ª edição (2014) | **OGL 1.0a** e também **CC BY 4.0** (publicado em 2023 pela titular) | Subconjunto do jogo. Exclui "Product Identity". |
| **D&D SRD 5.2** | D&D 5ª edição revisada (2024) | **CC BY 4.0** | Publicado em 2025. Exige a declaração de atribuição indicada pela titular. |
| **Pathfinder 1ª edição** | Pathfinder 1e | **OGL 1.0a** e política de uso comunitário da editora | Material de terceiros adicionais pode ter restrições. |
| **Pathfinder 2ª edição (Remaster)** | Pathfinder 2e | **ORC License** (para regras) e política de uso comunitário | Licença **"Open RPG Creative"**, recente. Condições específicas **(a verificar)**. |
| **Sistemas abertos independentes** | Ex.: Fate, Basic Fantasy RPG e outros | **CC BY** ou **CC BY-SA** (varia) | Licenças de conteúdo simples. |

**Consequência:** "SRD d20 sob a OGL" pode significar o **d20 SRD 3.5** (OGL somente) **ou** o **SRD 5.1** (que também está sob CC BY 4.0). A escolha muda **bastante** o caminho jurídico.

## 4. Análise jurídica preliminar (a verificar)

### 4.1 O que a OGL 1.0a exige (resumo)
1. **Incluir uma cópia do texto da licença** em toda distribuição.
2. **Atualizar a "Seção 15"** (aviso de direitos autorais) com os créditos do material usado e do trabalho derivado.
3. **Identificar claramente** quais partes do trabalho são **Open Game Content (OGC)**.
4. **Não usar Product Identity** (nomes, mundos, personagens e outros itens que a titular reserva), nem **marcas e logotipos**, sem permissão.
5. **Não declarar compatibilidade** ou "co-adaptabilidade" de forma a contrariar a licença.
6. **Derivados do OGC permanecem OGC** e sob a OGL (efeito *share-alike* sobre o conteúdo derivado).
7. Há **debate público** sobre a possibilidade de a titular **revogar ou "desautorizar"** versões da OGL (controvérsia de 2023). A titular afirmou depois **manter** a OGL 1.0a **(a verificar o estado atual)**. A OGL 1.0a diz que as licenças concedidas são **perpétuas**, mas o risco de disputa existe.

### 4.2 O que a GPL exige (resumo)
Ao distribuir **uma obra baseada em software GPL**, **a obra inteira** deve ser licenciada sob a GPL, **sem restrições adicionais**.

### 4.3 O conflito
A OGL impõe **restrições adicionais** (avisos obrigatórios, vedações de Product Identity e de marcas, *share-alike* próprio). Por isso, **o consenso geral** em comunidades de software livre é que **OGC e código GPL não podem ser fundidos em uma única obra** sob uma única licença **(a verificar com especialista)**. No entanto:

- Os dois **podem coexistir** como **componentes separados de uma coletânea** ("mera agregação"), cada um com sua licença, **sem que um seja obra derivada do outro**.
- O **núcleo GPL não contém** o conteúdo OGC e **não é derivado dele**. O **plugin** é um **pacote de dados** carregado em execução, e **não faz parte do código** do núcleo.
- O **conteúdo OGC não é GPL**, e **não precisa** ser.

Portanto, a abordagem segura é **manter fronteiras claras**: o núcleo é **só GPL**, o conteúdo do SRD fica **em um pacote próprio**, **com a licença do SRD**, e as **partes originais do plugin** (manifesto, layout, fórmulas escritas por nós) ficam **separadas e claramente rotuladas**.

### 4.4 O caso do CC BY 4.0
O **CC BY 4.0** é uma licença **permissiva** (exige **atribuição**, indicação de **alterações** e um **link para a licença**), **sem restrição adicional de *share-alike***. É geralmente tratada como **compatível** com projetos GPL **para conteúdo** **(a verificar)**, e **é estável**: concessões feitas **não podem ser revogadas** pela titular. Isso reduz drasticamente os pontos L1, L2 e L3 de risco em relação à OGL.

### 4.5 Marca e identidade
Independentemente da licença:
- **Não usar** nomes de marca, logotipos ou frases de compatibilidade como "para D&D" **sem** seguir as regras da titular **(a verificar)**.
- O plugin deve ter **nome neutro** (por exemplo, "Sistema d20 Aberto (SRD)").
- O SRD **não inclui** diversos elementos conhecidos (alguns monstros, mundos e personagens de Product Identity). O plugin **não deve** tentar suprir isso com conteúdo de outras fontes.

### 4.6 Tradução (PT-BR)
O RNF-15 exige **PT-BR e EN**. Uma **tradução** do SRD é um **trabalho derivado**:
- Sob **CC BY 4.0**, é **permitida** com **atribuição e indicação de alterações**, e a **tradução** pode ser distribuída por nós sob a **mesma** licença.
- Sob **OGL**, a tradução é **OGC derivado**, e fica sob a **OGL**.
- **Traduções de terceiros existentes** podem ter **licenças próprias** e **não devem ser copiadas** sem verificação.

## 5. Opções para o conteúdo do plugin de referência

### Opção A: D&D SRD 5.2 sob CC BY 4.0
- **Vantagens:** **segurança jurídica alta** (licença estável, sem *share-alike*, concessão não revogável) (L1, L2, L3). Sistema **muito conhecido** (L4). Tradução permitida com atribuição (L5).
- **Desvantagens:** conteúdo **limitado** ao que o SRD inclui. **Atribuição** obrigatória e rigorosa. **Cuidado com marcas** (L6). Menos material de apoio em PT-BR para a versão 2024.

### Opção B: D&D SRD 5.1 sob CC BY 4.0 (ou OGL 1.0a)
- **Vantagens:** a **mesma segurança** da Opção A **se usada pela via CC BY**. Sistema muito difundido, **mais material de comunidade** e referências em PT-BR.
- **Desvantagens:** **versão mais antiga** das regras. A **dupla licença** exige escolher e **declarar** a via (recomendada: CC BY 4.0).

### Opção C: d20 SRD 3.5 sob OGL 1.0a (a leitura literal da sua decisão anterior)
- **Vantagens:** **conteúdo amplo** e muito conhecido em comunidades de jogo "old school". Base de **Pathfinder 1e** e de vários jogos livres.
- **Desvantagens:** **OGL com obrigações mais pesadas** (Seção 15, marcação de OGC, vedações) (L3). **Risco jurídico residual** da controvérsia sobre a OGL (L1). **Incompatibilidade direta com a GPL** no mesmo pacote (L2, exige separação rigorosa). O material é **mais antigo** e menos jogado hoje.

### Opção D: Pathfinder 2e (ORC) ou 1e (OGL)
- **Vantagens:** sistemas populares e **bem desenhados**, **comunidade ativa** de conteúdo aberto.
- **Desvantagens:** **condições adicionais** da editora e licença **ORC recente** **(a verificar)**. **Volume grande** de conteúdo, o que **aumenta o esforço** (L8). Não é o melhor para o primeiro plugin.

### Opção E: sistema aberto simples (por exemplo, sob CC BY ou CC BY-SA)
- **Vantagens:** **licença simples**, menos risco de marca, **comunidade pequena** e **amigável**.
- **Desvantagens:** **menor apelo** para o público geral (L4). CC BY-SA tem *share-alike* próprio **(a verificar com a GPL)**.

### Opção F: sistema genérico **original** do projeto (conteúdo próprio, sob GPL ou licença permissiva)
- **Vantagens:** **zero risco** de licença e de marca (L1, L2, L6). **Total controle**. Ótimo como **ficha de teste** e **exemplo mínimo** de plugin.
- **Desvantagens:** **sem apelo** como produto, e **não substitui** um sistema conhecido para o usuário.

> **As opções não são exclusivas.** O desenho mais seguro **combina F + (A ou B)**.

## 6. Opções de distribuição do plugin de referência

### Opção X: dentro do repositório do núcleo (monorepo)
- **Vantagens:** simples de manter e de testar no CI.
- **Desvantagens:** mistura **GPL e conteúdo de outra licença** no mesmo repositório, e **cada release do núcleo carrega o conteúdo**. **Aumenta a confusão** para contribuidores e a **chance de erro de licenciamento** (L3, L7).

### Opção Y: repositório separado, distribuído como pacote à parte
- **Vantagens:** **fronteira jurídica clara** (L2, L3). **Valida a arquitetura de plugins** como um plugin externo (consome a API como qualquer autor). Ciclo de versão próprio. O guia do Mestre diz "baixe o plugin e copie para a pasta" (RN-57).
- **Desvantagens:** experiência **menos imediata** para o leigo: o usuário precisa **baixar e instalar** o plugin (L4). Dois repositórios para manter.

### Opção Z: repositório separado, **agregado ao instalador** como pasta de plugins "pré-instalada, desativada por padrão"
- **Vantagens:** **experiência fluida** para o Joãozinho (já vem pronto) e **fronteira jurídica clara** (o pacote é um **componente separado** da coletânea, com **seus avisos e licença próprios**). O CI **monta** a coletânea a partir dos dois repositórios.
- **Desvantagens:** o instalador passa a ser uma **coletânea** (mera agregação) com **avisos obrigatórios** e uma tela de **"Licenças e atribuições"**. Exige **cuidado a cada release** (L8).

## 7. Obrigações práticas (independentemente da opção)

1. **Arquivo de licença do plugin** (`LICENSE`/`LICENCAS`) com o **texto da licença do conteúdo** e, no caso OGL, a **Seção 15** atualizada.
2. **Campo de licença no manifesto** (ADR-004): `licencas[]` com **identificador SPDX** (por exemplo, `CC-BY-4.0`; para a OGL, um identificador próprio, como `LicenseRef-OGL-1.0a`), **texto de atribuição**, **origem** e **indicação de alterações**. O **validador de plugins** exige esse campo.
3. **Licença por arquivo ou pacote de dados**: cada pacote de dados do plugin declara a sua licença. Dados **originais** e dados do **SRD** não se misturam no mesmo arquivo.
4. **Tela "Licenças e atribuições"** no aplicativo: lista **núcleo, dependências e plugins ativos**, com **atribuições obrigatórias** exibidas de forma legível (acessível, RNF-01).
5. **Texto de atribuição** exatamente como exigido pela titular, **sem alterações**, **no plugin e na tela de licenças**.
6. **Marcas:** nomes neutros no plugin, na documentação e na divulgação. Nenhuma sugestão de **endosso** pela titular.
7. **Traduções:** indicar **que é tradução**, **quem traduziu**, e a **licença** (mesma do original).
8. **Dados do usuário não são OGC**: o conteúdo **criado pelo Mestre** (mundos, campanhas) **pertence a ele**, independentemente do plugin usado. O guia explica isso para evitar dúvida.

## 8. Políticas de licença associadas (propostas)

Complementam o ADR e valem para o projeto inteiro.

| Tema | Proposta |
|---|---|
| **Núcleo** | **GPL-3.0-or-later**, em todos os arquivos (cabeçalho SPDX). |
| **Dependências** | Apenas licenças **compatíveis com a GPLv3** (por exemplo, MIT, BSD, ISC, Apache-2.0). **Evitar** licenças proprietárias, de código-fonte disponível com restrições e **recursos pagos** de bibliotecas (por exemplo, extensões "Pro" de editores). **Verificar** YDotNet, `yrs`, SignalR, Angular e TipTap **(a verificar)**. **Análise automática** de licenças no CI (RNF-27). |
| **Esquemas JSON da API de plugins** | Licença **permissiva** (por exemplo, MIT ou CC0), para que **qualquer autor** os use **sem dúvida** sobre obrigações da GPL. |
| **Documentação** | Licença de conteúdo livre, como **CC BY-SA 4.0** (a verificar compatibilidade desejada com a GPL para trechos de código nos exemplos). |
| **Contribuições** | **DCO** (*Developer Certificate of Origin*, com `Signed-off-by`) em vez de CLA, mantendo o projeto simples e a **licença do núcleo inalterável sem consentimento** dos autores. |
| **Plugins da comunidade** | **Livres** para escolher a licença (a GPL do núcleo **não se estende** a plugins declarativos, que são **dados**). O guia **recomenda** licenças abertas e **avisa** sobre as obrigações do conteúdo de terceiros. |
| **Plugins com script (futuro)** | Reavaliar: código que roda **dentro do processo** do núcleo e usa a API pode levantar questões de **obra derivada**. Tratar no ADR da Camada 2. |
| **Marca "RPGFree"** | Decidir política de uso do **nome e do logotipo** (a verificar). |

## 9. Comparação

Notas de 1 (ruim) a 5 (ótimo) para as opções de **conteúdo**, considerando **a via de licença recomendada** em cada caso.

| Critério | A SRD 5.2 (CC BY) | B SRD 5.1 (CC BY) | C d20 3.5 (OGL) | D Pathfinder | E Sistema aberto | F Original |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| L1 Segurança jurídica | 5 | 5 | 3 | 3 | 4 | 5 |
| L2 Compatibilidade com a GPL | 4 | 4 | 2 | 2 | 3 | 5 |
| L3 Facilidade de cumprir | 4 | 4 | 2 | 2 | 4 | 5 |
| L4 Adoção e valor | 5 | 5 | 3 | 4 | 2 | 1 |
| L5 Tradução PT-BR | 4 | 5 | 3 | 3 | 3 | 5 |
| L6 Risco de marca | 3 | 3 | 3 | 3 | 4 | 5 |
| L7 Simplicidade p/ comunidade | 4 | 4 | 2 | 2 | 4 | 5 |
| L8 Esforço | 3 | 3 | 3 | 1 | 3 | 3 |
| **Soma** | **32** | **33** | **21** | **20** | **27** | **34** |

A opção **F** pontua alto por segurança, mas **não entrega valor de produto**, por isso ela entra como **complemento**, não como substituta.

## 10. Recomendação

1. **Conteúdo do plugin de referência:** **D&D SRD sob CC BY 4.0** (Opção A **ou** B, a decidir quanto à edição), e **não** o d20 SRD 3.5 sob OGL. Motivos: **licença estável e não revogável**, **sem *share-alike*** e **mais fácil de cumprir e de combinar com a GPL**, com **tradução PT-BR** permitida com atribuição. Se você quiser **mesmo** o **d20 SRD 3.5 (OGL)**, ele é **viável**, mas **exige distribuição rigorosamente separada** e **verificação jurídica prévia**. Sugiro **deixar a OGL para um plugin posterior**, mantido pela comunidade.
2. **Plugin genérico original** (Opção F) **em paralelo**, no repositório do núcleo, sob **GPL-3.0-or-later**, usado como **ficha de teste** e **exemplo mínimo** da API (RNF-21, RNF-17). Ele **desbloqueia o desenvolvimento** da arquitetura de plugins **independentemente** da decisão jurídica sobre o SRD.
3. **Distribuição:** **repositório separado** para o plugin SRD (**Opção Y**) **desde o início**, e **agregação ao instalador** (**Opção Z**) como evolução quando houver segurança jurídica verificada, **desativado por padrão**, com a tela de **"Licenças e atribuições"**.
4. **Verificação jurídica** antes do **primeiro lançamento público**, cobrindo: a licença do conteúdo escolhido, a **atribuição exata**, a política de **marcas**, a **agregação** no instalador e as **políticas da seção 8**.
5. **Políticas da seção 8** adotadas como **padrão do projeto**.

## 11. Riscos e consequências

| ID | Risco | Mitigação |
|---|---|---|
| R-L1 | **Erro de licenciamento** por mistura de conteúdo OGC ou CC BY com código GPL. | **Repositórios e pastas separados**, licença **por pacote**, validador de manifesto, **revisão jurídica** antes do lançamento, e **análise de licenças no CI**. |
| R-L2 | **Mudança de política da titular** sobre a licença (caso da OGL em 2023). | Preferir **licenças irrevogáveis** (CC BY 4.0), **guardar cópia** da versão do SRD usada e do texto da licença **no momento da inclusão**. |
| R-L3 | **Atribuição incorreta** ou incompleta. | **Texto fixo** no manifesto, **validação automática** de sua presença, tela de licenças e **checklist de release**. |
| R-L4 | **Uso de marca** por engano (nome, logotipo, "compatível com…"). | **Nome neutro**, revisão de textos e **política de marca** do projeto. |
| R-L5 | **Plugin de comunidade** com licença **incompatível** ou conteúdo **pirata**. | Aviso no guia, **responsabilidade do autor e do Mestre**, e **recusa** de plugins com conteúdo proprietário **no catálogo futuro**. O sistema **não distribui** plugins de terceiros no MVP (ADR-004). |
| R-L6 | **Tradução** com cópia de material de terceiros sem licença. | **Traduzir a partir do texto oficial**, **não copiar** traduções existentes sem verificar licença. |
| R-L7 | **Dependência com licença incompatível** descoberta tarde. | **Política de dependências** e verificação **automática no CI** desde o início (ADR-001, ADR-009). |
| **Consequência** | O **manifesto** (ADR-004) ganha o campo `licencas[]` e o **validador** o exige. A **tela de licenças** vira requisito. O repositório do plugin SRD é **um projeto à parte**, com **CI próprio**. | n/a |

## 12. Decisão

Decisões do desenvolvedor:

1. **Conteúdo do plugin de referência:** **D&D SRD 5.1** como padrão do projeto, **pela via da licença CC BY 4.0** (e **não** pela OGL). O d20 SRD 3.5 sob OGL fica **fora** do plugin de referência e pode ser um plugin posterior da comunidade.
2. **Separação dos plugins:** os **plugins ficam separados do projeto (núcleo)**, **em repositórios próprios**, para evitar qualquer problema de licença. Isso vale para o **plugin do SRD 5.1** e também para o **plugin genérico original**. O repositório do núcleo mantém **apenas dados mínimos de teste** (fixtures) dentro da suíte de testes, e **não** distribui nenhum plugin como produto (ver pendência 1).
3. **Políticas da seção 8** adotadas: núcleo em `GPL-3.0-or-later`, **DCO** nas contribuições, **esquemas JSON da API de plugins sob licença permissiva**, dependências **apenas com licenças compatíveis**, com **verificação automática no CI**.
4. **Verificação jurídica:** **sim**. Foi preparada uma **lista de perguntas** para a consulta, no anexo [ADR-007-anexo-perguntas-juridicas.md](ADR-007-anexo-perguntas-juridicas.md).

### Regras de negócio novas
- **RN-118** O **manifesto do plugin** declara **licença(s)**, **atribuição** e **indicação de alterações**, e o **validador** recusa plugins sem esses campos.
- **RN-119** O aplicativo exibe uma tela de **"Licenças e atribuições"** com núcleo, dependências e **plugins ativos**, com os textos de atribuição exigidos.

## 13. Pendências

1. **Fixtures de teste no núcleo: RESOLVIDA (2026-11-29).** O CI do núcleo mantém **plugins mínimos de teste originais, sob GPL**, **dentro da pasta de testes**, para testar a **API de plugins**. Eles **não são publicados** como plugin. O plugin genérico "de verdade" e o plugin SRD vivem em **repositórios próprios**.
2. **Edição do SRD:** confirmar **5.1** e anotar a **versão e a data** do documento usado, com **cópia do texto da licença** no momento da inclusão.
3. **Agregação ao instalador (Opção Z):** decidir **depois** da verificação jurídica e do MVP.
4. **Consulta jurídica:** executar antes do **primeiro lançamento público**, usando o anexo.
5. **Tradução PT-BR do SRD 5.1:** definir quem traduz, a revisão e a **licença** da tradução (CC BY 4.0 com atribuição).
6. **Política de marca** do nome "RPGFree" e do logotipo: a definir.

### Perguntas originais (arquivadas)

1. **Qual SRD?** Você quer **d20 SRD 3.5 (OGL)**, **D&D SRD 5.1 ou 5.2 (CC BY 4.0)**, ou outro sistema? Se for o 3.5, aceita que a **separação jurídica** seja **mais rigorosa** e a **verificação por advogado** seja **obrigatória** antes de distribuir?
2. **Edição do D&D SRD:** **5.1** (mais material de comunidade e referências em PT-BR) ou **5.2** (regras de 2024)? Sugiro começar pela **5.2**, **se** o foco for o futuro, ou pela **5.1** se o foco for **material já existente**.
3. **Plugin genérico original (Opção F):** aceita criá-lo **no repositório do núcleo**, sob GPL, como **ficha de teste e exemplo**?
4. **Distribuição:** aceita **repositório separado desde o início** (Opção Y), com **agregação ao instalador** só depois de verificação jurídica?
5. **Políticas da seção 8:** aceita **DCO** para contribuições, **esquemas JSON sob licença permissiva** e **dependências só com licenças compatíveis**, com verificação automática no CI?
6. **Verificação jurídica:** quer **pesquisar apoio especializado** (por exemplo, organizações de software livre ou advogado da área) **antes do primeiro lançamento público**? Posso preparar uma **lista de perguntas** objetivas para essa consulta.
