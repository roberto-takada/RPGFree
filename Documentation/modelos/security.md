# Modelo: SECURITY.md

> Rascunho para `SECURITY.md`. Depende de **decisões suas** (canal de contato, prazos) e da **consulta jurídica** (P-13, P-15). **Não prometa** o que não puder cumprir sozinho(a). Versão final no M8.

````markdown
# Política de Segurança

## Versões com suporte

O RPGFree está em desenvolvimento antes da versão 1.0.

| Versão | Suporte de segurança |
|---|---|
| Última versão pública (`0.x`) | Sim |
| Versões anteriores | Não |

## Como reportar uma vulnerabilidade

**Não abra uma issue pública.** Use um destes canais **privados**:

1. **Relato privado de vulnerabilidade do GitHub**: aba **Security** → **Report a vulnerability** deste repositório.
2. **E-mail:** [ENDEREÇO DE E-MAIL DEDICADO, A DEFINIR PELO DEV]

Inclua, se possível:
- uma descrição do problema e o **impacto** (o que um atacante consegue);
- os **passos para reproduzir** e a **versão** afetada;
- o sistema operacional, o navegador e a forma de instalação (local, rede local, VPS);
- uma **prova de conceito**, sem dados reais de terceiros.

## O que esperar

- **Confirmação de recebimento** em até **[7] dias**.
- **Avaliação inicial** e uma estimativa de correção em até **[30] dias**.
- Manteremos você **informado(a)** do andamento, e daremos **crédito** na divulgação, se você quiser.
- Pedimos **divulgação coordenada**: aguarde a correção e o aviso aos usuários antes de publicar detalhes.

> Este é um projeto mantido por **voluntários**, sem equipe dedicada. Os prazos são **metas de boa-fé**, não garantias.

## O que consideramos vulnerabilidade

Exemplos de maior gravidade para este projeto:
- Acesso de um Jogador ou Espectador ao **Texto do mestre** ou a conteúdo **não liberado**.
- **Quebra de autenticação ou de sessão**, e falhas na **recuperação de conta**.
- Execução de código por **plugin** ou por **arquivo de backup**.
- **Exposição de dados** (senhas, códigos, registros) ou de arquivos do servidor.
- Falhas de **tempo real** que entreguem eventos a quem não deveria recebê-los.

**Fora do escopo:** ataques que exigem acesso físico ao servidor, engenharia social contra o Administrador, falta de HTTPS em **modo local** (é conhecida e documentada), e relatórios de varredores automáticos sem demonstração de impacto.

## Para quem hospeda o RPGFree

- **Mantenha o sistema atualizado.** Servidores expostos à internet devem usar **HTTPS** e a **versão mais recente**.
- Leia o guia de acesso pela internet antes de abrir portas.
````
