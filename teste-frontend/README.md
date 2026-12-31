# Teste de front end do RPGFree

Protótipo **descartável** para ver, no navegador, como os designs e as telas previstos na documentação se comportam. **Não faz parte do produto** e não tem servidor: os dados são fictícios e ficam só na memória e no `localStorage`.

Base: [identidade visual modular](../Documentation/04-design/identidade-visual-modular.md), [ADR-009](../Documentation/adr/ADR-009-framework-do-cliente-web.md) (Angular + TypeScript) e [ADR-011](../Documentation/adr/ADR-011-estilizacao-do-cliente-web.md) (Tailwind e tokens). Relatório do teste: [RELATORIO-TESTE.md](RELATORIO-TESTE.md).

## Como rodar

```bash
cd teste-frontend
npm install
npm start          # http://localhost:4200
```

## Publicar no GitHub Pages

O protótipo já está pronto para publicação: usa **rotas com `#`** (funcionam em qualquer subpasta e ao recarregar a página), `base href` relativo, fontes locais e nenhuma requisição externa. Testado servindo o build numa subpasta.

1. Mova `github-pages.workflow.yml` para `.github/workflows/pages-teste-frontend.yml` (na raiz do repositório).
2. No GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**. Em conta gratuita, o repositório precisa ser **público**.
3. Faça o commit e o push na `main`. O endereço sai no resumo do job: `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

Sem a automação: `npm run build:pages` gera `dist/rpgfree-teste/browser`, que é o site estático completo e pode ser hospedado em qualquer lugar.

O site público mostra só dados fictícios. As escolhas de cada visitante (conceito, tema, papel) ficam no navegador dele (`localStorage`) e não são enviadas a lugar nenhum.

## O que mexer

O **painel de teste** no topo (fora do produto) troca, ao vivo:

| Controle | Para que serve |
|---|---|
| Conceito | 01 Grimório moderno, 02 Mesa digital ou **03 Atlas** (teste) |
| Tema | Do navegador, claro ou escuro |
| Navegação | Padrão do conceito, barra lateral ou superior |
| Papel | Mestre, Jogador ou Espectador (e Administrador, à parte) |
| Dispositivo | Janela inteira, celular 390x844, tablet 1194x834 ou computador 1920x1080 |
| Idioma | Português ou inglês |
| Simular queda | Corta a conexão: o editor passa a "salvo só neste aparelho" e os formulários desabilitam o envio |
| Queda de +11 min | Faz a queda atual passar da janela, para ver a revisão antes de enviar |
| Falha ao salvar | Estado de erro do editor |
| Dados das listas | Normal, carregando, erro ou vazio |
| Sessão de jogo aberta | Mostra ou esconde o item Mesa |
| Porta ocupada | Aviso de porta trocada no Wizard |
| Alternar edição do Caio em Seren | Retira ou devolve a permissão (edição rejeitada) |
| Aviso de expiração | Diálogo de sessão do Administrador prestes a expirar |
| Primeira execução | Reabre o Setup Wizard |
| Movimento reduzido | Desliga animações |
| Ir para a tela | Atalho para as telas, incluindo falha ao iniciar e o editor do Jogador |

## Como está organizado

| Arquivo | Conteúdo |
|---|---|
| `src/tokens.css` | Tokens das quatro paletas (conceito x tema), com os valores da documentação |
| `src/styles.css` | Tokens para classes do Tailwind (`bg-surface`, `text-accent`...), formas por conceito, foco, campos e vínculos |
| `src/app/ui.ts` | Estado de aparência (conceito, tema, navegação, papel, dispositivo, cor própria) |
| `src/app/i18n.ts` | Textos da interface em PT-BR e EN (nada de texto fixo no tema) |
| `src/app/shell.ts` | Navegação por papel, barra da sessão com "Sair da mesa" e adaptação ao dispositivo |
| `src/app/pages-*.ts` | Telas |
| `src/app/session.ts` | Sincronização, rascunho local por usuário e sessão de login |
| `src/app/kit.ts` | Componentes compartilhados: diálogo, senha, código de recuperação, estado de salvamento, estados de dados |
| `src/app/i18n-m2.ts` | Textos PT-BR e EN das telas de M1 e M2 |
| `src/app/color.ts` | Contraste WCAG, distância de cor e ajuste automático de cor própria |

As telas só usam classes semânticas. Fontes e ícones são locais (sem CDN).

## Conceito 03 · Atlas (teste)

Não existe na documentação ainda: a paleta é uma **proposta** (areia e azul-petróleo no claro, mar profundo no escuro), validada pelos mesmos testes de contraste. Traços do conceito: títulos geométricos (Josefin Sans) e interface em Public Sans, cantos quase retos, linhas finas, sombra deslocada nos cartões, botões em caixa alta, vínculos com sublinhado pontilhado, números em destaque, Texto do mestre com faixa lateral grossa (mesmo ícone, rótulo e posição), peças do mapa em losango, rosa dos ventos e curvas de nível. Navegação padrão: barra lateral.
