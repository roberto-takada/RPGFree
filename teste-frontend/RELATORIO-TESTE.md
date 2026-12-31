# Relatório do teste de front end

Data: 27/12/2026. Protótipo em Angular 22 + Tailwind 4, com os tokens e as paletas da [identidade visual modular](../Documentation/04-design/identidade-visual-modular.md). A pasta `Documentation/` foi só lida.

## O que foi testado

| Teste | Como | Resultado |
|---|---|---|
| Acessibilidade automática (axe, WCAG 2.0 a 2.2 A e AA) | 23 telas x 4 combinações de conceito, tema, papel, dispositivo e idioma, mais as 22 telas nos 4 conceitos e temas | **Sem violações** depois das correções abaixo |
| Rolagem horizontal indevida | Celular, tablet e computador | Nenhuma |
| Comportamento (18 verificações) | Navegador automatizado | **Todas passaram** (lista abaixo) |
| Contraste dos tokens | Galeria de design (`/design`), calculado ao vivo | Ver achado 1 |

Verificações de comportamento que passaram: navegação por papel (Jogador não vê "Mundos", não-admin não vê "Admin"); acesso direto a telas proibidas leva ao início sem pistas; vínculo para o que o jogador não vê vira texto simples e o nome não vaza; Texto do mestre não aparece ao jogador; peça oculta e rolagem secreta não chegam ao jogador; canais do chat por papel; "Sair da mesa" volta ao painel; liberar uma entidade atualiza o "ver como jogador" na hora; aviso de queda de conexão; interface em inglês; cor própria de baixo contraste é ajustada com aviso; peça do mapa se move pelo teclado com rótulo acessível atualizado.

## Achados que pedem decisão ou ajuste na documentação

| # | Achado | Gravidade | O que foi feito no protótipo | Sugestão para a documentação |
|---|---|---|---|---|
| 1 | No Conceito 01 claro, `--ok` (`#1E7A4C`) tem **4,44:1 sobre `--sf2`** e 4,32:1 sobre `--fld`. A verificação do documento só testava `--ok` sobre `--bg` e `--sf`, mas o texto de sucesso aparece também em chips (`--sf2`) | Média (WCAG 1.4.3) | `--ok` claro trocado para `#1B7347` (4,88:1 sobre `--sf2`, 4,75:1 sobre `--fld`) | Ajustar `--ok` e estender a tabela de verificação para todos os fundos onde cada token de texto aparece (`--sf2` e `--fld` também) |
| 2 | O rótulo sobre as cores de presença (`--p1` a `--p6`) em texto fixo claro falhou (3,46:1). A regra do documento ("branco ou preto, o que tiver maior contraste") resolve, mas precisa de token | Média | Criados `--on-p1` a `--on-p6` por tema | Acrescentar os tokens `--on-p1` a `--on-p6` na tabela de papéis |
| 3 | Regiões com rolagem (tabelas largas, lista do chat, área principal) **precisam ser focáveis** por teclado (axe: scrollable-region-focusable) | Média (WCAG 2.1.1) | `tabindex="0"` nas regiões com rolagem | Registrar como regra de componente no ADR-011 ou na identidade visual |
| 4 | **Tablet na mesa:** mapa, dados, lista de peças e chat disputam a coluna lateral de 340 px e o chat fica pequeno | Usabilidade | Lista de peças em texto ficou recolhida por padrão no tablet | Definir no desenho da mesa a hierarquia no tablet (a camada acessível, RF-97, precisa continuar alcançável) |
| 5 | **Celular com 7 itens de navegação** não cabe na barra inferior | Usabilidade | 3 itens fixos mais "Menu" | Definir quais itens ficam fixos no celular, por papel |
| 6 | Rótulos em caixa alta e fonte mono pequena do Conceito 02 (`label-caps`, 11,5 px) ficam no limite da leitura | Usabilidade | Mantido, apenas observado | Decidir tamanho mínimo de rótulo (sugestão: 12 px) |
| 7 | Os **rótulos "Texto do mestre" e "Só o Mestre"** convivem na mesma tela (campo x rolagem secreta) | Consistência | Mantidos como na documentação | Confirmar se dois rótulos são desejados |

## O que o protótipo mostrou que funciona bem

- **Troca de conceito, tema, navegação e cor** só mudando atributos e variáveis: nenhuma tela foi tocada.
- **Texto do mestre** com o mesmo ícone, rótulo e posição nos dois conceitos, só mudando o tratamento (bloco preenchido x borda tracejada).
- **Cor própria com verificação:** o sistema ajusta sozinho o tom até 4,5:1 e avisa quando a cor lembra um papel reservado.
- **Mesmo componente de navegação** em barra lateral, barra superior e barra inferior (celular).
- **Barra da sessão** com "Sair da mesa" resolve a navegação consistente.

## Limites deste teste

- Sem leitor de tela real (NVDA, Orca, VoiceOver) nem dispositivos físicos. O axe cobre só parte da WCAG, então **a revisão com Helena e Dona Lúcia continua necessária**.
- Dados fictícios, sem servidor, sem edição colaborativa real e sem WebGL (o mapa é SVG, só para ver o layout).
- O **Conceito 03 (Atlas)** foi adicionado depois como proposta (ver abaixo). Sua paleta ainda não está na documentação.
- As telas de Agenda, Snapshots, Histórico, Árvore genealógica, Linha do tempo, Calendário, Backup, Plugins e Revisão não foram prototipadas. Entraram as telas de maior valor para validar o design.

## Conceito 03 · Atlas (proposta para teste)

Valores propostos, todos com os mesmos testes dos outros conceitos (4,5:1 para texto, 3:1 para componentes, em `--bg`, `--sf`, `--sf2` e `--fld`). Axe sem violações nas 22 telas, em claro e escuro.

| Token | Escuro (mar) | Claro (areia) |
|---|---|---|
| `--bg` / `--sf` / `--sf2` | `#0B1A20` / `#11252D` / `#183240` | `#F3ECDD` / `#FFFCF5` / `#EADFC8` |
| `--fld` / `--bd` / `--bd-ctl` | `#08141A` / `#25414C` / `#6C8A96` | `#EFE5D0` / `#D9CBAA` / `#857858` |
| `--tx` / `--mu` | `#EAE4D3` / `#A3B3B5` | `#1E2A2E` / `#55605F` |
| `--ac` (azul-petróleo) / `--on-ac` / `--ac-soft` | `#5CC8C8` / `#04201F` / `#123E42` | `#0B6470` / `#FFFFFF` / `#D3EAE9` |
| `--ln` (vínculo) | `#78B0F5` | `#1D5FB0` |
| `--gm` / `--gmbg` (Mestre) | `#E8A0D8` / `#3A1D36` | `#A0388A` / `#F8E6F3` |
| `--ok` (oliva) / `--wn` (ocre) / `--dg` (tijolo) | `#A5C86A` / `#E8C25A` / `#F0907A` | `#3F6B1F` / `#7D5600` / `#A8321F` |
| `--in` / `--inbg` | `#A9BDC2` / `#172A31` | `#3F5560` / `#E3ECEC` |

**Pontos de atenção do Atlas**
- Distância entre Mestre e vínculo (ΔE): 48 no claro e 41 no escuro, abaixo dos 52 a 57 dos outros conceitos. Funciona porque o Mestre sempre tem ícone, rótulo e bloco próprio, mas vale conferir com olhos reais.
- Destaque (petróleo) e vínculo (azul) ficam a ΔE 45 e 43: distinguíveis, mas o vínculo precisa manter o sublinhado pontilhado.
- Caixa alta com espaçamento largo nos botões e rótulos lê bem em poucas palavras. Em textos longos de botão seria cansativo.
- A grade cartográfica do fundo e a rosa dos ventos são decoração: precisam ser desligáveis em "movimento reduzido" e alto contraste se virarem requisito.
