# Anexo ao ADR-007: perguntas para consulta jurídica

> Lista de perguntas objetivas para levar a um **advogado** ou a uma **organização especializada em licenças de software livre e conteúdo aberto**, **antes do primeiro lançamento público**. Este documento **não contém respostas** e **não é aconselhamento jurídico**.
> Data de preparo: 2026-11-29. Decisões de base em [ADR-007](ADR-007-licenciamento-do-plugin-de-referencia.md).

## 1. Resumo do projeto para quem vai ler

- **RPGFree** é um sistema **open source** (GNU GPL v3 ou posterior), **self-hosted**, para criar mundos e conduzir campanhas de RPG de mesa, com **mesa virtual online**.
- É **agnóstico de sistema de regras**. Os sistemas entram por **plugins**, que são **pacotes de dados** (manifesto, esquemas de fichas, fórmulas, textos), **sem código executável de terceiros** na primeira fase.
- O **plugin de referência** usará o **D&D SRD 5.1** pela licença **Creative Commons Atribuição 4.0 (CC BY 4.0)**, em **repositório separado** do núcleo, com **tradução para português (Brasil)**.
- O projeto **não opera** nenhum serviço central. Cada pessoa **hospeda a própria instância** e os dados.
- Distribuição: **GitHub Releases**, com executáveis para Windows e Linux. O instalador **poderá** incluir o plugin SRD como **pacote separado**, desativado por padrão.
- Público no **Brasil** (LGPD relevante), com possibilidade de uso internacional.

## 2. Perguntas sobre o conteúdo do SRD (CC BY 4.0)

1. A **CC BY 4.0** aplicada ao SRD 5.1 permite **redistribuir** o texto, incluindo **dentro de um pacote de dados** de um aplicativo, **sem restrições adicionais**? Quais **condições exatas** de atribuição a titular exige (texto, forma, local)?
2. A **tradução para o português** e a **adaptação para dados estruturados** (JSON) são **trabalhos derivados** permitidos? Que **indicações de alteração** precisam constar?
3. A tradução pode ser **licenciada sob CC BY 4.0** pelo projeto? Há **direitos morais** ou outros pontos da lei brasileira a observar?
4. O SRD 5.1 foi publicado **também** sob a **OGL 1.0a**. Usar **apenas** a via CC BY 4.0 **é seguro**? Existe **risco** de o conteúdo ser tratado como sujeito à OGL por ter vindo do mesmo documento?
5. Como **comprovar** a licença no momento da inclusão (cópia do documento, data, versão, fonte oficial)? Basta guardar uma **cópia datada**?
6. O que a CC BY 4.0 diz sobre **"medidas tecnológicas"** e **"restrições adicionais"**? A **distribuição em um pacote com outras licenças** afeta isso?

## 3. Perguntas sobre compatibilidade com a GPL

7. **Conteúdo CC BY 4.0** e **código GPL-3.0-or-later** podem ser **distribuídos juntos** (por exemplo, no mesmo instalador ou arquivo compactado) como **mera agregação**? Em quais condições isso deixa de ser agregação?
8. Um **plugin declarativo** (dados interpretados pelo núcleo) é **obra derivada do núcleo GPL**? E o **núcleo** é derivado do plugin? Existe **diferença** se o plugin carregar **expressões ou fórmulas** avaliadas pelo núcleo?
9. Se no futuro houver **plugins com script** executados **dentro do processo** do núcleo, isso muda a análise de obra derivada? Que **medidas de licenciamento** o projeto deve prever?
10. **Esquemas JSON** da API de plugins sob **licença permissiva** (por exemplo, MIT ou CC0), publicados **no mesmo repositório** do núcleo GPL, geram **conflito** de licenciamento? Há forma **recomendada** de rotular por arquivo (SPDX)?
11. A **documentação** do projeto sob **CC BY-SA 4.0**, **contendo trechos de código** sob GPL, **é compatível**? Qual a forma recomendada?

## 4. Perguntas sobre marcas e identidade

12. O que o projeto **pode ou não** escrever sobre **compatibilidade** com o jogo de origem (por exemplo, "usa o SRD de D&D 5.1")? Há **frases obrigatórias** ou **proibidas**?
13. O **nome do plugin** pode **mencionar** o nome do jogo de origem para **descrever** o conteúdo? Em que condições (uso descritivo, atribuição)?
14. O **nome "RPGFree"** e o logotipo exigem **registro** ou **busca de anterioridade** para evitar conflito com terceiros? Qual o procedimento no Brasil?
15. Há **risco** de a titular do SRD **reivindicar marca** ou **concorrência desleal** em usos aceitos pela licença? Como **mitigar**?

## 5. Perguntas sobre contribuições e governança

16. Para contribuições de terceiros, o **DCO** (*Developer Certificate of Origin*) é **suficiente** sob a lei brasileira, ou é prudente usar um **acordo de contribuição** (CLA)? O que muda para o **licenciamento futuro** do projeto?
17. Qual a forma de **registrar a titularidade** (autor individual, associação, fundação) e as **vantagens e riscos** de cada uma? Faz sentido **uma entidade** assumir a titularidade quando houver contribuidores?
18. Como tratar contribuições de **plugins** de terceiros que **incluam conteúdo protegido** sem licença? Qual a **responsabilidade** do projeto, do Mestre e do autor, **se o projeto não distribui** os plugins da comunidade?

## 6. Perguntas sobre dados pessoais (LGPD)

19. Em uma instância **self-hosted**, **quem é o controlador** dos dados dos jogadores: o **Mestre** ou o **Administrador** (que podem ser a mesma pessoa)? O **projeto** tem alguma responsabilidade como **desenvolvedor do software**?
20. O sistema **não coleta telemetria** e guarda **apelido, usuário e registros de acesso (IP) por 90 dias**. Isso **exige** política de privacidade, **base legal** e **direitos do titular** (exportar e excluir conta)? Que **textos mínimos** a instância deve apresentar?
21. A **anonimização** de contas excluídas, **mantendo o apelido no chat**, é **compatível** com o **direito de eliminação**? Em que casos o apelido seria **dado pessoal**?
22. **Menores de idade:** há exigências específicas de **consentimento** para jogadores menores em uma instância operada por um Mestre?

## 7. Perguntas sobre distribuição e responsabilidade

23. Que **avisos legais** devem constar nos **instaladores**, na **tela "Licenças e atribuições"** e na **documentação** (isenção de garantia, texto da GPL, atribuições)?
24. Quais **limites de responsabilidade** o projeto deve declarar, considerando que o usuário pode **expor o servidor à internet** seguindo um guia do projeto? O guia traz **risco jurídico**?
25. Para **assinatura de código** e **programas de assinatura para projetos open source**, há **requisitos legais** ou **de identidade** a considerar para o responsável do projeto?
26. A **política de divulgação de vulnerabilidades** (`SECURITY.md`) cria **obrigações legais**? Como redigir sem assumir **garantias indevidas**?

## 8. Materiais a levar

- [Licenças e decisões](ADR-007-licenciamento-do-plugin-de-referencia.md) e o [ADR-004](ADR-004-plugins-e-sandbox.md) (modelo de plugins).
- **Cópia datada** do SRD 5.1 e do **texto da licença** CC BY 4.0, com a **fonte oficial**.
- **Lista de dependências** com licenças (gerada pela análise automática do CI).
- Um **esboço da estrutura** de repositórios: núcleo (GPL), plugin SRD (CC BY 4.0), plugin genérico (GPL), esquemas (licença permissiva), documentação.

## 9. Resultado esperado

Ao final da consulta, o projeto deve ter:
1. **Confirmação por escrito** (ou parecer) sobre a estrutura de licenças da seção 8 do ADR-007.
2. **Texto exato de atribuição** do SRD 5.1.
3. **Política de marca** e nomes.
4. **Textos mínimos** de privacidade e de avisos legais.
5. **Decisão** sobre DCO ou CLA e sobre a **titularidade** do projeto.
