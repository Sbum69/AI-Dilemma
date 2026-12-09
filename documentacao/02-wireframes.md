# 02 · Wireframes (baixa e média fidelidade)

> Figma: página **«02 · Wireframes»** — https://www.figma.com/design/WOPDqKHDWHFrFrqcAOZeKo
> Cada ecrã tem duas versões: **baixa fidelidade** (só caixas, em cinzento) e **média fidelidade** (com hierarquia, textos reais e cores de estado). Formato desktop de 1440 px, com notas para telemóvel.

## 1. Ecrã inicial / Onboarding

**Baixa:** barra de topo (logótipo + capítulo) → imagem de capa 16:9 → cartão sobreposto com duas colunas: título + texto + botão à esquerda, elenco de personagens à direita.
**Média:** título «O teu futuro *não se gera* com um clique.», o botão principal «Começar a história →» e a nota «4 capítulos · escolhas com consequências · 4 finais». Ao carregar no botão abre o **modal de onboarding**: caixa do narrador e 3 passos numerados (métricas, escolher ou recusar, insígnias e relatório), com os botões «Saltar» e «Seguinte →».

## 2. HUD / barra de estado

**Baixa:** cartão horizontal com 3 colunas de barras + coluna lateral (XP e insígnias).
**Média:** cada métrica (Integridade ✦, Tempo ◷, Reputação ♧) tem valor «/100», barra e rótulo de estado:
- 🟢 **Bom** (≥ 70) · 🟡 **Atenção** (40–69) · 🔴 **Crítico** (< 40)

A coluna lateral tem a patente + XP (barra lilás), o contador de insígnias «3/10», os ícones das insígnias ganhas e o botão **«Ver relatório de progresso →»**. Se alguma métrica estiver no vermelho, aparece por baixo o alerta **«Não desistas»**.

## 3. Cartão de cena narrativa

**Baixa:** duas colunas. À esquerda, o painel da cena: retrato grande da personagem que fala, avatar do jogador e cartão do boss com a barra de influência. À direita, o painel da história: etiqueta do capítulo, narrador, quem fala, situação e lista de opções.
**Média:**
- **Narrador** (itálico, barra âmbar) → **personagem** (avatar + citação) → **A SITUAÇÃO** → **QUAL É A TUA DECISÃO?**
- Opções A/B/C com letra em quadrado âmbar, e a opção **∅ «Nenhuma destas opções»** com contorno tracejado.
- Depois de escolher, as opções dão lugar ao **cartão de consequência**: fundo verde, amarelo ou vermelho, com o porquê, «Derrotaste…», a mensagem de motivação e o botão «Continuar a história →».
- O cartão do boss mostra o ícone, o nome, o estado (ATIVO / DERROTADO), o **desafio** (objetivo + vitória) e a barra de influência com a escala ao contrário.

## 4. Modal de recompensa / insígnia

**Baixa:** véu escuro, cartão centrado com o ícone grande, o título, o texto e um botão.
**Média:** kicker «NOVA INSÍGNIA DESBLOQUEADA», ícone de 96 px num disco com raios, nome (Fraunces), descrição, **critério** e o contador «4 de 10 insígnias», com o botão «Guardar na coleção». O modal do **relatório** segue o mesmo padrão, mas mais largo: 3 cartões de métricas e duas listas, «Estás a melhorar» e «A melhorar».

## 5. Ecrã de resumo final

**Baixa:** cartão central longo com ilustração, título do final, texto, 4 números, blocos (relatório, insígnias, percurso), caixa de motivação e botão.
**Média:**
- Kicker «FIM DA TUA JORNADA · FINAL / FINAL ALTERNATIVO» e o nome do final (ex.: *Segunda Oportunidade*).
- Texto do final + **epílogo do narrador**.
- Estatísticas: XP · Integridade · Reputação · Bosses vencidos.
- **O teu relatório** (o mesmo componente do modal).
- **Insígnias**: grelha 2×5; as bloqueadas aparecem tracejadas, com «Como desbloquear: …».
- **O teu percurso**: linha do tempo com as decisões, cada uma com uma barra verde ou vermelha.
- Caixa amarela de **motivação** + «Desafio para a próxima partida».
- Botão «↻ Jogar novamente e explorar outro caminho».

## Notas para telemóvel (< 560 px)

As colunas empilham (cena por cima da história), o HUD passa a uma coluna, os botões ocupam a largura toda e o modal fica com margens de 18 px.

## Ecrãs de conta (adicionados no protótipo do Figma)

- **Entrar (login):** ilustração à esquerda; à direita, separadores Entrar / Criar conta, perfis guardados neste dispositivo, email, palavra-passe e botão «Entrar».
- **Criar conta (sign up):** nome, email, palavra-passe, confirmação e escolha de avatar (4 opções).
- **Definições:** coluna de perfil (avatar, nome, email, patente, trocar avatar, trocar de perfil, terminar sessão) + progresso, conselhos e relatório.
- O **botão do avatar ⚙** fica no canto superior direito de todos os ecrãs depois do login.
