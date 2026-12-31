# RPGFree — Identidade visual modular

> **Rascunho validado pelo dev** (2026-12-27). Define a **identidade visual** do RPGFree como uma interface **modular**: um conjunto de tokens semânticos, três eixos de personalização (estilo, cores e navegação) e dois conceitos prontos (**01 Grimório moderno** e **02 Mesa digital**), mais um terceiro (**03 Atlas**) a desenhar para testes. Parte do [briefing visual](briefing-visual-e-telas.md) e responde às regras de [acessibilidade](../02-engenharia-de-requisitos/regras-de-negocio.md) (RN-46) e de [aparência](../02-engenharia-de-requisitos/regras-de-negocio.md) (RN-126 a RN-130). A tecnologia de estilização está no [ADR-011](../adr/ADR-011-estilizacao-do-cliente-web.md).

## 1. Visão geral

Os conceitos são **temas intercambiáveis sobre a mesma interface**, não produtos diferentes. A interface é modular em três eixos que o usuário poderá escolher de forma independente:

| Eixo | Opções | Quando entra |
|---|---|---|
| **Estilo** | Conceito 01, 02 (e 03, para testes) | Padrão de fábrica no MVP. Escolha pelo usuário: pós-MVP (RN-126) |
| **Cores** | Paleta do conceito (claro, escuro ou do navegador) ou cores próprias | Claro e escuro no MVP (RN-127). Cores próprias: pós-MVP (RN-126) |
| **Navegação** | Barra lateral ou barra superior | Padrão do conceito no MVP. Escolha pelo usuário: pós-MVP (RN-126) |

A **personalização pelo usuário não entra no MVP** (Could, no fim do roadmap), mas a **arquitetura nasce preparada**: tokens, atributos no `<html>` e textos localizados desde o primeiro marco (RNF-32).

- **Estado:** conceitual. O **Conceito 01** é o padrão **provisório** (placeholder), com o tema seguindo o navegador. O visual definitivo será redesenhado depois.
- **Tokens:** a origem de verdade dos valores do Conceito 01 é o arquivo [`src/Client/ui/design-tokens.json`](../../src/Client/ui/design-tokens.json) (ADR-011). Este documento explica o **uso** e os **critérios**. Os valores do Conceito 02 ficam aqui (seção 7) até irem para o arquivo.
- **Revisão do protótipo e componentes:** [revisão das telas de M1 e M2](revisao-prototipo-m1-m2.md) e [inventário dos componentes base](componentes-base.md).
- **Telas:** o mapa da seção 9 lista as telas por caso de uso e requisito. Os desenhos são feitos a partir dele.
- **Formatos de referência:** celular em retrato (390 x 844 px), tablet em paisagem (1194 x 834 px) e computador (1920 x 1080 px).
- **Requisitos de origem:** [casos de uso](../02-engenharia-de-requisitos/casos-de-uso.md) e [requisitos funcionais](../02-engenharia-de-requisitos/requisitos-funcionais.md) (RF-115 a RF-121).

## 2. Princípios comuns

Todo tema, dos conceitos prontos às cores escolhidas pelo usuário, respeita as regras abaixo.

1. **Três classes de tela** (RNF-34):
   - **Celular** (320 a 767 px): consulta da campanha, **ficha** e **chat**, mais o caminho de acesso (login, início, escolha de campanha e de sessão).
   - **Tablet** (768 a 1199 px, em paisagem ou retrato): todas as telas. É o formato de referência da mesa.
   - **Computador** (1200 px ou mais, com referência em **FHD, 1920 x 1080**): o uso comum do Mestre. Aproveita a largura com painéis laterais, tabelas e editor ao lado de listas, sem esticar o conteúdo de leitura (largura máxima de texto de cerca de 75 caracteres).
2. **Acessibilidade WCAG 2.2 AA (RNF-01).** Texto com contraste de pelo menos **4,5:1**, componentes e foco com pelo menos **3:1**, alvos de toque de pelo menos 44 px, foco visível e elementos reais (botões, links, campos com rótulo). O mapa da mesa tem uma camada acessível com a lista de tokens (RF-97).
3. **Temas claro e escuro.** Os conceitos têm as duas variações, e qualquer personalização precisa gerar as duas. O tema segue o navegador por padrão (RN-127).
4. **Cor com significado fixo.** Cada cor tem um papel que não muda entre temas. Isso protege regras de negócio, por exemplo o Texto do mestre nunca pode se confundir com conteúdo liberado.
5. **Cor nunca sozinha.** Estados importantes também têm ícone ou texto (olho riscado no Texto do mestre, triângulo no aviso, rótulo "rejeitada" na revisão).
6. **Textos vêm da localização.** Nenhum texto da interface pertence ao tema. Rótulos, avisos e status ("Salvo e sincronizado") são os mesmos nos conceitos e vêm da tradução PT-BR e EN (RN-124, RNF-32). O tema muda só fontes, cantos, cores e a forma de apresentar o texto.
7. **Preferências do sistema são respeitadas** (RF-115): `prefers-color-scheme`, `prefers-reduced-motion`, `prefers-contrast` e modo de **alto contraste do Windows** (`forced-colors`). Mais adiante, a configuração de outros sistemas e de gerenciadores de janela do Linux (RN-127).

## 3. Papéis de cor (tokens)

Os tokens são o **contrato** entre as telas e os temas. As telas leem só os tokens. Os valores do Conceito 01 estão no [arquivo de tokens](../../src/Client/ui/design-tokens.json), com o mesmo nome sem os dois traços (`--ac` é a chave `ac`). Os do Conceito 02 estão na seção 7.

| Token | Papel | Onde aparece |
|---|---|---|
| `--bg` | Fundo da página | Área de trabalho |
| `--sf` | Superfície | Cartões, painéis, barras |
| `--sf2` | Superfície secundária | Itens selecionados, chips, destaques de bloco |
| `--fld` | Preenchimento de campo | Campos de texto, listas suspensas, áreas de edição (diferente de `--sf`) |
| `--bd` | Borda decorativa | Divisórias e contornos de cartões (não identifica controles) |
| `--bd-ctl` | Borda de controle | Contorno de campos, caixas de seleção e botões secundários. Contraste mínimo de 3:1 |
| `--tx` | Texto principal | Títulos e corpo |
| `--mu` | Texto secundário | Legendas, metadados, texto de apoio dos campos |
| `--ac` | Destaque | Botão principal, aba ativa, resultado de rolagem |
| `--on-ac` | Texto sobre o destaque | Rótulo do botão principal |
| `--ac-soft` | Destaque suave | Chips e fundos de item ativo |
| `--focus` | Anel de foco | Contorno de foco de teclado em qualquer controle |
| `--ln` | Vínculo | Links entre entidades (`tipo:nomecurto`) |
| `--gm` / `--gmbg` | Mestre | Texto do mestre, rolagens ocultas, avisos de privacidade |
| `--ok` | Sucesso | Sincronizado, online, verificações aprovadas |
| `--wn` / `--wnbg` | Atenção | Reconectando, sessão a expirar, backup antigo, mudança que sobrescreve |
| `--dg` | Perigo | Excluir, substituir, erros, servidor sem HTTPS |
| `--in` / `--inbg` | Informação | Dicas, notas neutras e avisos sem urgência |
| `--p1` a `--p6` | Presença | Cursor e avatar de quem edita ou participa, sempre com o apelido ao lado |
| `--on-p1` a `--on-p6` | Texto sobre a presença | Inicial no avatar e apelido no rótulo do cursor, um para cada cor de presença |

### Regras de uso dos tokens

1. **Campos têm preenchimento próprio** (`--fld`), diferente da superfície onde estão. Como a diferença de preenchimento sozinha não chega a 3:1, o campo mantém também a borda `--bd-ctl` (critério 1.4.11 da WCAG). `--bd` nunca identifica um controle.
2. **Foco:** anel de **2 px** com **afastamento de 2 px**, em `--focus`, visível sobre `--bg`, `--sf`, `--sf2` e `--fld`. O afastamento deixa o fundo da página entre o anel e o botão de destaque, por isso o contraste é medido contra o fundo.
3. **Atenção, perigo e sucesso** sempre aparecem com **ícone e texto**, em faixa com o fundo próprio (`--wnbg`). `--ac` nunca preenche faixas de aviso. No Conceito 01 o amarelo de atenção fica perto do âmbar do destaque, e é essa regra que mantém os dois distintos.
4. **Informação** é neutra e **nunca sublinhada**, para não se confundir com vínculo (`--ln`).
5. **Presença:** a cor identifica o cursor, e o **apelido** sempre acompanha. O texto do rótulo usa `--on-p1` a `--on-p6`, branco ou preto, o que tiver maior contraste com a cor em cada tema.
6. **Mestre:** a cor `--gm` precisa ser **diferente do conteúdo normal** (`--tx`) e do destaque, em qualquer tema ou cor escolhida pelo usuário (RN-130).

### Verificação de contraste

Os valores do Conceito 01 (arquivo de tokens) e do Conceito 02 (seção 7) foram calculados pela fórmula da WCAG 2.2 em 31/12/2026 e passam em todos os pares abaixo, em claro e escuro. O teste automatizado do CI (RNF-33) deve cobrir os mesmos pares.

**Fundos** = `--bg`, `--sf`, `--sf2`, `--fld`, `--ac-soft`, `--gmbg`, `--wnbg` e `--inbg`.

| Par | Mínimo exigido |
|---|:-:|
| `--tx`, `--mu`, `--ac`, `--ln`, `--gm`, `--ok`, `--wn`, `--dg` e `--in` sobre todos os fundos | 4,5:1 |
| `--on-ac` sobre `--ac` | 4,5:1 |
| `--on-p1` a `--on-p6` sobre `--p1` a `--p6` | 4,5:1 |
| `--bd-ctl` e `--focus` sobre todos os fundos | 3:1 |
| `--p1` a `--p6` sobre `--bg`, `--sf`, `--sf2` e `--fld` | 3:1 |

O teste cobre mais combinações do que as telas usam hoje, para que um componente novo não crie um par sem verificação. A primeira versão da tabela testava `--ok` só sobre `--bg` e `--sf`, e o tom claro do Conceito 01 falhava sobre `--sf2`, `--fld`, `--ac-soft`, `--gmbg` e `--inbg`. O valor foi corrigido no arquivo.

Distância de cor entre papéis (CIE ΔE 1976, quanto maior, mais diferentes): **Mestre e vínculo** entre 51 e 58. Destaque e perigo, e destaque e sucesso, 36 ou mais. Informação e vínculo ficam perto (cerca de 20 a 39), por isso a informação é neutra, com ícone, e sem sublinhado.

## 4. Arquitetura modular

A interface separa **estrutura**, **tema** e **preferências do usuário**, para que cores e navegação mudem sem reescrever nenhuma tela.

- **Estrutura:** componentes e layouts das telas. Não conhecem nenhuma cor nem fonte, só os tokens semânticos (`--ac`, `--sf`, `--gm`...), e nenhum texto fixo.
- **Tema:** cada conceito define fontes, cantos, estilo de rótulos e duas paletas (clara e escura) para os mesmos tokens.
- **Preferências do usuário:** escolhas salvas na conta, aplicadas por cima do tema. Valem em qualquer dispositivo em que a pessoa entrar. Antes do login, valem o padrão da instância e o tema do navegador.

```mermaid
flowchart TB
  P["Preferências do usuário<br/>(cores próprias, navegação, conceito)"] --> T["Tema do conceito<br/>(fontes, cantos, paletas clara e escura)"]
  T --> S["Estrutura<br/>(componentes e telas, só leem tokens)"]
```

Trocar de conceito muda só a camada do meio. As escolhas do usuário ficam por cima e nunca exigem mexer nas telas. O mecanismo (atributos `data-concept`, `data-theme`, `data-nav` e `data-user-colors` no `<html>`, variáveis CSS e Tailwind) está no [ADR-011](../adr/ADR-011-estilizacao-do-cliente-web.md).

Exemplo do contrato, com os valores do Conceito 02 escuro. O CSS do Conceito 01 parte do arquivo de tokens:

```css
:root[data-concept="02"][data-theme="dark"] {
  --bg: 13 19 33;    /* #0D1321 */
  --ac: 63 207 166;  /* #3FCFA6 */
}
/* cores do usuário: aplicadas por último, a partir da conta */
:root[data-user-colors] { --ac: var(--user-ac); }
```

Regra para as telas: usar só classes semânticas (`bg-surface`, `text-accent`, `border-master`) e nunca um valor hexadecimal direto. Isso é verificado no CI (ADR-011).

### Cores escolhidas pelo usuário (pós-MVP)

O usuário pode trocar as cores do front end, mas o sistema garante que o resultado continue legível e que os papéis de cor continuem distinguíveis (RN-126, RF-120).

1. **Primeira etapa:** só a cor de destaque (`--ac`). O sistema calcula sozinho `--on-ac` e `--ac-soft` para os temas claro e escuro.
2. **Segunda etapa:** paleta completa, editando cada token da tabela de papéis de cor.
3. **Contraste obrigatório:** cada cor é testada, nos dois temas, contra todos os fundos onde o destaque aparece como texto (`--bg`, `--sf`, `--sf2`, `--fld` e `--ac-soft`). Abaixo de 4,5:1, o sistema não salva e sugere o tom mais próximo que passa.
4. **Papéis reservados:** Mestre, atenção, perigo e sucesso podem mudar de cor, mas precisam continuar **diferentes do destaque, do conteúdo normal e entre si**. Uma cor muito parecida gera um aviso antes de salvar.
5. **Pré-visualização e volta ao padrão:** a troca aparece numa prévia antes de ser aplicada, e um botão restaura a paleta do conceito.
6. **Plugins não escolhem cores.** No MVP, a interface de plugins é declarativa e desenhada pelo núcleo (ADR-004), então herda tudo. Quando houver interface própria de plugin (camada 3, em iframe), os tokens precisarão ser repassados ao iframe (pendência P-30). Em nenhum caso o plugin redefine as cores do Mestre.

## 5. Navegação

A navegação principal é **um único componente com duas apresentações** (RN-128, RF-116). A escolha fica nas preferências do usuário (pós-MVP), independente do conceito.

| Opção | Como é | Padrão em | Melhor para |
|---|---|---|---|
| Barra lateral | Coluna de 84 px com ícone e rótulo | Conceito 01 | Tablet em paisagem, muitas seções |
| Barra superior | Faixa de 60 px com abas de texto | Conceito 02 | Mais largura para mapas, tabelas e editor |

### Itens por papel

Cada pessoa vê **só os itens que o seu papel usa**, sempre na mesma ordem. Quem não pode usar um item não sabe que ele existe, o que preserva a visão parcial (RN-14).

| Item | Quem vê |
|---|---|
| Início | Todos |
| Mundos | Quem tem o papel de Mestre |
| Campanhas | Todos (a lista mostra só as campanhas de que a pessoa participa) |
| Mesa | Todos, quando há sessão aberta ou agendada em que participa |
| Admin | Só Administradores |
| Ajuda | Todos |
| Conta | Todos |

### Regras

- **Navegação interna não muda:** as abas de mundo, campanha e administração ficam no cabeçalho da seção nas duas opções.
- **A mesa tem barra própria:** durante a sessão, a **barra da sessão** substitui a navegação principal para liberar espaço ao mapa. Ela traz sempre o botão **"Sair da mesa"**, que volta à navegação principal na tela de onde a pessoa veio (RF-117). Assim a navegação continua previsível (WCAG 3.2.3).
- **Telas estreitas:** abaixo de 768 px, as duas opções viram um menu recolhível. No celular, a barra de navegação inferior mostra os itens mais usados do papel.

## 6. Conceito 01: Grimório moderno

Tinta escura e pergaminho, com âmbar de vela como destaque: um visual de livro de lore, pensado para quem passa horas escrevendo o mundo.

- **Tipografia:** `font-display` (Fraunces, serifada) para nomes de mundos, entidades e títulos. `font-ui` (Inter) para toda a interface. `font-mono` só em vínculos `tipo:nomecurto`. A família mono deste conceito ainda não foi escolhida, e o arquivo usa a do sistema.
- **Formas:** cantos arredondados (`r-card` em cartões, `r-ctl` em controles), chips em pílula (`r-chip`) e avatares redondos.
- **Navegação padrão:** barra lateral com ícone e rótulo.
- **Texto do mestre:** bloco **preenchido em violeta** (`--gmbg`), com o ícone de **olho riscado** e o rótulo "Texto do mestre" em negrito.
- **Vínculos:** azul sublinhado.
- **Status:** ponto colorido mais texto.

### Paleta, fontes e cantos

Os valores estão em [`src/Client/ui/design-tokens.json`](../../src/Client/ui/design-tokens.json) (`themes.light`, `themes.dark`, `shape` e `fontWeights`) e não se repetem aqui. O uso de cada cor está na seção 3. O destaque é o âmbar (escurecido no tema claro para manter o contraste sobre `--ac-soft`), o Mestre é violeta e o vínculo é azul.

### Alternativas ao âmbar

Quatro destaques foram testados e passam em 4,5:1, nos dois temas, sobre `--bg`, `--sf`, `--sf2` e `--fld` do Conceito 01. Eles servem de sugestão inicial no seletor de cores do usuário.

| Destaque | Escuro | Claro | Observação |
|---|---|---|---|
| Bronze | `#D8B25A` | `#7A5C00` | Troca segura: fica longe do perigo e do sucesso (substitui o antigo "Cobre", que ficava perto do perigo) |
| Jade arcano | `#3FCFA6` | `#0A7254` | Exige mudar a cor de sucesso |
| Carmesim | `#F27685` | `#A3243B` | Exige diferenciar a cor de perigo |
| Ciano rúnico | `#45C8DC` | `#0A6E82` | Fica perto do azul dos vínculos |

## 7. Conceito 02: Mesa digital

Azul-noite e jade, como um painel de controle para mestres: um visual moderno e geométrico, pensado para gerir campanhas e conduzir a mesa.

- **Tipografia:** Space Grotesk (500 a 700) para títulos e nomes. IBM Plex Sans (400 a 600) para a interface. IBM Plex Mono para rótulos em caixa alta, códigos, datas e resultados de dados.
- **Formas:** cantos retos (8 px em cartões, 6 px em controles, 4 px em chips), contornos finos e avatares quadrados.
- **Navegação padrão:** barra superior com abas de texto e indicador jade.
- **Texto do mestre:** bloco com **borda tracejada violeta**, com o mesmo ícone de **olho riscado** e o mesmo rótulo "Texto do mestre". Fica na **mesma posição** do Conceito 01: campo inteiro, **abaixo do Conteúdo**.
- **Vínculos:** azul com traço inferior de 2 px, que precisa ter 3:1 contra o fundo (a cor não é o único sinal).
- **Status:** ícone de confirmação mais texto em fonte mono. As palavras são as mesmas do Conceito 01.

### Paleta

| Token | Escuro | Claro |
|---|---|---|
| `--bg` | `#0D1321` | `#EEF2F7` |
| `--sf` | `#141C2E` | `#FFFFFF` |
| `--sf2` | `#1C2640` | `#E3E9F2` |
| `--fld` | `#080E1C` | `#E4EAF3` |
| `--bd` | `#2A3654` | `#CBD5E3` |
| `--bd-ctl` | `#6C7DA3` | `#76839B` |
| `--tx` | `#E6ECF5` | `#111827` |
| `--mu` | `#9AA7BD` | `#4B5568` |
| `--ac` | `#3FCFA6` | `#08664D` |
| `--on-ac` | `#06261C` | `#FFFFFF` |
| `--ac-soft` | `#123A33` | `#D6F2E9` |
| `--focus` | `#F5F7FA` | `#0B0D12` |
| `--ln` | `#7DD3FF` | `#2863BC` |
| `--gm` | `#E09CF2` | `#A82F94` |
| `--gmbg` | `#2E1C3A` | `#FAE8F7` |
| `--ok` | `#B5D96A` | `#4D6B12` |
| `--wn` | `#F2B84B` | `#85580A` |
| `--wnbg` | `#33260E` | `#FBEFD2` |
| `--dg` | `#FF8A8A` | `#B42318` |
| `--in` | `#A6B8D4` | `#46566F` |
| `--inbg` | `#172338` | `#E6EBF3` |

### Presença

Hoje são os mesmos valores do Conceito 01.

| Token | Escuro | Claro |
|---|---|---|
| `--p1` | `#EB8970` | `#AA3518` |
| `--p2` | `#EBD270` | `#9C8116` |
| `--p3` | `#A3EB70` | `#4A9315` |
| `--p4` | `#70EBE0` | `#159389` |
| `--p5` | `#70A3EB` | `#1855AA` |
| `--p6` | `#EB70C2` | `#AA1879` |
| `--on-p1` | `#000000` | `#FFFFFF` |
| `--on-p2` | `#000000` | `#000000` |
| `--on-p3` | `#000000` | `#000000` |
| `--on-p4` | `#000000` | `#000000` |
| `--on-p5` | `#000000` | `#FFFFFF` |
| `--on-p6` | `#000000` | `#FFFFFF` |

Como o destaque é jade, a cor de sucesso virou verde-limão para não se confundir com ele. Esse é o mesmo cuidado que o seletor de cores do usuário precisa ter com os papéis reservados.

## 8. Elementos comuns aos conceitos

### Cores de presença

Seis cores (`--p1` a `--p6`) para cursores e avatares de edição colaborativa e presença na mesa, cada uma com o seu texto (`--on-p1` a `--on-p6`). Os Conceitos 01 e 02 usam hoje os mesmos valores (o 03 também, salvo ajuste): os do 01 no arquivo de tokens, os do 02 na seção 7.

### Texto do mestre e visibilidade (RN-130)

Valem para qualquer conceito. O ícone e o rótulo são **os mesmos em todos os conceitos**, e o texto vem da localização.

| Estado | Marca | Observação |
|---|---|---|
| **Texto do mestre** | Ícone de **olho riscado** e rótulo **"Texto do mestre"**, na cor do Mestre (`--gm`) | **Campo inteiro e separado**, **abaixo do Conteúdo**, nunca por trecho (RN-29). Aparece só para Mestres (RN-30) |
| **Outros itens privados** (rolagens secretas, peças ocultas) | O mesmo ícone de **olho riscado** e o rótulo **"Só o Mestre"** | Mesma cor do Mestre |
| **Conteúdo** (visível aos jogadores) | Ícone de olho e rótulo indicando a visibilidade | Acima do Texto do mestre |
| **Campo de plugin com `visibilidade: mestre`** | A mesma marca do Texto do mestre, **gerada pelo núcleo** a partir do esquema (RF-114) | O plugin não desenha a marca |
| **Oculto / não liberado** (na visão do Mestre) | Estilo atenuado e ícone de cadeado | Só aparece para o Mestre |
| **Vínculo para o que o Jogador ainda não vê** | **Texto simples**, sem estilo de vínculo, sem ícone e sem pista (RN-14) | Na visão do Jogador |

### Fontes e ícones

- Todas as fontes dos conceitos (Fraunces, Inter, Space Grotesk, IBM Plex Sans e IBM Plex Mono) são **livres** (SIL Open Font License) e ficam **dentro do aplicativo** (RNF-35). Nada é carregado de serviços externos.
- Entram na tela **Licenças e atribuições** (RF-100) e são reduzidas aos caracteres e pesos usados.
- **Opção de leitura acessível** (Could): fonte própria para dislexia, a escolher entre as livres abaixo. Decisão em P-29.

| Opção | Característica | Licença | Observação |
|---|---|---|---|
| Atkinson Hyperlegible | Letras com formas bem distintas entre si, criada para baixa visão | OFL | Boa leitura geral, sem aparência diferente do restante. **Sugestão principal** |
| Lexend | Espaçamento e forma pensados para fluência de leitura | OFL | Moderna e familiar. Boa para texto corrido |
| OpenDyslexic | Base pesada nas letras, pensada para dislexia | OFL | Muito conhecida por usuários, com evidência de benefício limitada. Visual marcante |

## 9. Mapa das telas

Uma linha por tela. A coluna **Cel.** marca as telas que também existem no **celular**. Telas **novas** nesta revisão estão em negrito. Todas existem em tablet e computador.

| Seção | Tela | Casos de uso e requisitos | Cel. |
|---|---|---|:-:|
| Acesso | Setup Wizard | UC-01, RF-01 a RF-06 | |
| Acesso | Login | UC-02, RF-10, RF-26 | Sim |
| Acesso | Recuperar acesso | UC-03, RF-14 | Sim |
| Acesso | **Primeiro acesso: trocar senha e guardar o código de recuperação** | RF-14, RF-16, RF-18 | Sim |
| Acesso | **Landing page externa** (nome, apresentação e regras da instância) | RF-121, RN-129 | Sim |
| Geral | Início (primeiros passos) | RF-05 | Sim |
| Geral | **Ajuda contextual e tutoriais** | RF-08 | Sim |
| Geral | Minha conta | UC-05, UC-06, RF-24, RF-25 | Sim |
| Geral | **Excluir conta e transferir campanhas** | RF-24 | |
| Geral | Licenças e atribuições | RF-100 | Sim |
| Geral | **Preferências de aparência** (conceito, tema, navegação, cores) | RF-120, RN-126 (pós-MVP) | Sim |
| Geral | **Estados globais** (reconectando, offline, sem permissão, vazio, erro, sem WebGL) | RF-68, RF-97, RN-123 | Sim |
| Parte A | Lista de mundos | UC-10 | |
| Parte A | Navegador de entidades | UC-11, RF-107 | |
| Parte A | Editor de entidade | UC-12, UC-13, UC-19, RF-118 | |
| Parte A | Histórico e versões | UC-17 | |
| Parte A | Árvore genealógica | UC-14 | |
| Parte A | Linha do tempo | UC-15 | |
| Parte A | Editor de calendário | UC-16 | |
| Parte A | Snapshots | UC-18 | |
| Parte A | Backup do mundo | UC-20, UC-21 | |
| Parte B | Publicar campanha | UC-30 | |
| Parte B | **Painel da campanha (Mestre)** | UC-37, RF-119 | |
| Parte B | **Consulta da campanha (Jogador, visão parcial)** | UC-33, RF-61 | Sim |
| Parte B | **Editor visto pelo Jogador** (conteúdo com permissão de alterar) | UC-34, RF-64 | Sim |
| Parte B | Participantes | UC-31, RF-103, RF-110 | |
| Parte B | Permissões e ver como jogador | UC-32, RF-69 | |
| Parte B | Mudanças do mundo | UC-35 | |
| Parte B | Plugins da campanha | UC-41 | |
| Parte B | Agenda e preparação | UC-60 | |
| Parte B | Revisão após queda | UC-36 | Sim |
| Parte C | Sala de espera | UC-60, UC-62 | Sim |
| Parte C | Mesa (mapa, tokens, dados, chat) | UC-61, UC-63, UC-64, UC-66 | Parcial |
| Parte C | **Biblioteca de mapas e estados de tokens** | UC-64, RF-95 | |
| Parte C | **Handouts** (gestão e envio) | UC-66, RF-98 | |
| Parte C | Visão do espectador | UC-33 (FA2), UC-61 | Sim |
| Parte C | Ficha | UC-65, RF-96 | Sim |
| Parte C | **Chat** (canais de jogadores e de espectadores) | UC-61, RF-91, RF-92 | Sim |
| Parte C | Arquivo de sessões | RF-105 | |
| Administração | Contas | UC-04, RF-16 | |
| Administração | Plugins | UC-40, UC-42 | |
| Administração | Parâmetros do sistema | RF-85, RF-108, RF-112 | |
| Administração | **Acesso e rede** (guias de portas e VPS, alerta de HTTPS) | RF-06, RF-111, RF-112 | |
| Administração | Backup da instância | UC-22, RF-109 | |
| Administração | Registros de segurança | RF-113 | |
| Administração | Atualização | UC-52 | |

**Mesa no celular:** ficha, chat, rolagem de dados e lista de tokens em texto. O mapa de combate completo fica para tablet e computador (RNF-31, ADR-008).

## 10. Comparação dos conceitos

Os conceitos usam os mesmos tokens, componentes e telas. O que muda é só a camada de tema, e qualquer um deles pode usar qualquer navegação ou paleta.

| Aspecto | 01: Grimório moderno | 02: Mesa digital | 03: Atlas (a desenhar) |
|---|---|---|---|
| Clima | Livro de lore, fantasia clássica | Painel de controle, ferramenta moderna | Cartográfico: mapas, bússolas, linhas finas |
| Destaque | Âmbar | Jade | Tons de terra e mar (areia, ocre, azul-petróleo) |
| Títulos | Fraunces (serifada) | Space Grotesk (geométrica) | Sem serifa geométrica, números destacados |
| Interface | Inter | IBM Plex Sans + Plex Mono | A definir (fonte livre) |
| Cantos | Arredondados | Retos (4 a 8 px) | A definir (linhas finas) |
| Rótulos de seção | Caixa alta em Inter | Caixa alta em fonte mono | A definir |
| Navegação padrão | Barra lateral | Barra superior | A definir |
| Abas de seção | Sublinhadas | Controle segmentado | A definir |
| Texto do mestre | Bloco violeta preenchido | Bloco de borda tracejada (mesma posição, ícone e rótulo) | Mesmo ícone e rótulo, tratamento a definir |
| Ponto forte | Escrita longa e imersão no mundo | Densidade de informação e gestão | Exploração e mapas. Risco: cansar a vista em textos longos |

O **Conceito 03** entra **só como opção de teste**. Como os temas são intercambiáveis, ele precisa apenas preencher os mesmos tokens (seção 3) respeitando as mesmas verificações. Se não passar, não entra.

## 11. Pendências e próximos passos

- [x] **Conceito padrão** provisório: 01. **Tema inicial:** o do navegador (RN-127).
- [ ] Desenhar o **visual definitivo** que substituirá o placeholder.
- [ ] Definir se o Setup Wizard deixa o administrador escolher o conceito e o tema.
- [ ] Transformar os tokens num **design system** e num preset do Tailwind, com os conceitos (ADR-011).
- [x] **Origem de verdade dos tokens:** arquivo versionado no código (ADR-011).
- [x] Criar o arquivo de tokens com o Conceito 01 (`src/Client/ui/design-tokens.json`).
- [ ] Decidir o formato definitivo do arquivo e como o CSS é gerado dele (ADR-011, pergunta em aberto 1).
- [ ] Escolher a fonte mono do Conceito 01.
- [ ] Desenhar as telas do mapa da seção 9, nas três classes (celular, tablet e computador).
- [ ] Desenhar a **tela de preferências de aparência** e a variação de cada tela com a navegação trocada.
- [ ] Desenhar o **Conceito 03: Atlas** para testes, com paletas claro e escuro validadas contra a seção 3.
- [ ] Escolher a **fonte para dislexia** (P-29).
- [ ] Definir se o administrador pode **travar o tema da instância**, por exemplo para manter a identidade de um servidor público.
- [ ] Definir o conteúdo e a edição da **landing page externa**, e como ela convive com o modo público (RN-116, RN-117).
- [ ] Definir como os tokens chegam aos **plugins em iframe** (P-30).
- [ ] Decidir **onde ficam os arquivos de design** (imagens e protótipos). Ficam fora de `Documentation/`, que guarda só documentos `.md`.
