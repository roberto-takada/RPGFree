# ADR-011: Estilização do cliente web (Tailwind e tokens de design)

- **Estado:** **Aceito** (2026-12-27), com detalhes a confirmar no M0
- **Relacionado:** RN-46, RN-124, RN-126 a RN-130, RF-115 a RF-121, RNF-01, RNF-24, RNF-32 a RNF-35. Parte do [ADR-009](ADR-009-framework-do-cliente-web.md) (Angular + TypeScript) e do [ADR-004](ADR-004-plugins-e-sandbox.md) (plugins declarativos). O contrato visual está na [Identidade visual modular](../04-design/identidade-visual-modular.md).

## Contexto

A [identidade visual](../04-design/identidade-visual-modular.md) pede uma interface **modular**: dois conceitos (e um terceiro para testes) intercambiáveis, claro e escuro, navegação lateral ou superior e, depois do MVP, **cores escolhidas pelo usuário**. Nada disso pode exigir reescrever telas, e tudo precisa cumprir **WCAG 2.2 AA** (RN-46). O ADR-009 fixou o framework, mas não a forma de estilizar.

## Decisão

1. **Tailwind CSS** como sistema de utilitários de estilo, ligado a **variáveis CSS** (tokens). Versão e formato de configuração (a série 4 configura em CSS, com `@theme`) são confirmados no M0.
2. **Tokens semânticos** (`--bg`, `--sf`, `--ac`, `--gm`, `--focus` e demais da identidade visual) guardados como **canais RGB**, para o Tailwind aplicar transparência (`rgb(var(--ac) / <alpha-value>)`).
3. **Atributos no `<html>`** escolhem o que vale: `data-concept`, `data-theme` (`light`, `dark`, ou o do navegador por `prefers-color-scheme`), `data-nav` (`side` ou `top`) e `data-user-colors`. Trocar qualquer um muda só variáveis, sem gerar outro CSS.
4. **As telas usam só classes semânticas** (`bg-surface`, `text-accent`, `border-master`). **Cor, fonte ou texto fixos nos componentes são proibidos**, e o CI **verifica** isso (regra de lint e teste).
5. **Textos da interface vêm só da localização** (i18n do Angular, PT-BR e EN). O tema não carrega texto (RNF-32).
6. **Comportamento acessível com o Angular CDK** (foco, teclado, anúncios, sobreposições) e **componentes próprios** estilizados pelos tokens. **Não** se adota uma biblioteca de componentes com tema próprio (como o Angular Material), para não duplicar o sistema de tokens. A confirmação vem no M0, com os primeiros componentes.
7. **Verificação de contraste automatizada** dos temas no CI (RNF-33), usando os pares da identidade visual, e testes de acessibilidade por componente (RNF-24).
8. **Fontes e ícones livres e hospedados no aplicativo**, sem CDN, reduzidos aos caracteres usados, e listados em "Licenças e atribuições" (RNF-35, RF-100).
9. **Preferências de aparência** (pós-MVP) são lidas da conta e aplicadas por cima do tema. O MVP já carrega a camada de preferências do sistema (claro e escuro, movimento reduzido, contraste).
10. **Origem de verdade dos tokens** (decidida em 2026-12-31): um **arquivo versionado no código**, em `src/Client/ui/`. O CSS e os testes de contraste partem dele, e a [Identidade visual](../04-design/identidade-visual-modular.md) explica o uso e os critérios, sem ser uma segunda fonte de valores.

## Alternativas consideradas

| Opção | Observação |
|---|---|
| **A. Tailwind + variáveis CSS** | **Escolhida.** Tokens trocáveis em tempo de execução, utilitários que impedem cor fixa, comunidade grande |
| B. CSS/SCSS próprio com variáveis | Mesmo resultado possível, mas exige disciplina e ferramentas próprias para impedir valores fixos |
| C. Angular Material | Pronta e acessível, mas com sistema de temas próprio que disputa com o de tokens e dificulta os dois conceitos e as cores do usuário |
| D. Biblioteca de componentes com tema pronto (PrimeNG e semelhantes) | Mesmo problema da C, com mais visual herdado |
| E. CSS-in-JS | Custo de execução e pouca vantagem num cliente Angular |

## Consequências e riscos

| Risco | Mitigação |
|---|---|
| Tailwind muda de versão e de formato de configuração | Fixar a versão no M0 e isolar a configuração num único arquivo de preset |
| Telas com cores fixas voltam a aparecer | Regra de lint e teste no CI (decisão 4) |
| Cores do usuário quebram o contraste | Verificação antes de salvar e papéis reservados (RN-126) |
| Plugins de interface própria (camada 3, iframe) não herdam as variáveis | Repassar os tokens ao iframe no desenho da camada 3 (P-30) |
| Fonte de verdade dos tokens duplicada (documento e código) | O arquivo no código é a origem (decisão 10) |
| Fontes pesadas aumentam o pacote | Reduzir por caracteres e pesos usados, e medir no orçamento do ADR-008 |

## Perguntas em aberto

1. Formato do arquivo de tokens e como o CSS é gerado dele (M0).
2. Confirmar Tailwind 4 e a decisão 6 (CDK com componentes próprios) no M0.
3. Fonte para leitura acessível (dislexia), entre as livres listadas na identidade visual (P-29).
