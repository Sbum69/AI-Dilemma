# 06 · Guião do vídeo-documentação (playthrough)

> Faz parte da entrega prática (50%): o vídeo tem de mostrar o funcionamento, as principais funcionalidades e os **principais percursos/ramos**.
> **Duração-alvo:** 3:30 – 4:30 min · **Formato:** 1920×1080, gravação de ecrã (OBS ou similar) + narração em voz-off · **Idioma:** PT-PT, com legendas.

## Plano de caminhos a mostrar

Gravar **três partidas** para mostrar como as mesmas mecânicas levam a finais diferentes:

| Partida | Escolhas (N01 → N08) | Mostra | Final |
|---|---|---|---|
| **1. Caminho ético** | B · A (partilhar) · B (biblioteca) · A (avisar) · B (tuas palavras) · A (notas) · B (declarar) · A (explicar) | Barras verdes, 4 bosses derrotados, modal de insígnias, relatório positivo | **Mestre Ético** |
| **2. Caminho dos atalhos** | A (copiar) · B (culpar) · A (usar citação) · B (ignorar) · A (usar) · B (coincidência) · A (não declarar) · B (negar) | Barras a ficar amarelas e vermelhas, alerta «Não desistas», consequência a longo prazo (N07 → N08A) | **Risco Académico** |
| **3. Recuperação / recusa** | A (copiar) · A (admitir) · ∅ (recusa) · … · ∅ | Opção «Nenhuma destas opções», insígnias *Segunda Oportunidade* e *Coragem de Dizer Não* | Estudante em Recuperação (ou **Segunda Oportunidade**, se a integridade cair abaixo de 40) |

> Dica: as partidas 2 e 3 podem ser aceleradas (×2) nas partes repetidas; a partida 1 vai a velocidade normal.

## Storyboard e narração

| # | Tempo | Imagem (o que se vê) | Narração (voz-off) |
|---|---|---|---|
| 1 | 0:00–0:15 | Página do projeto no GitHub Pages → clique em «Jogar o protótipo». Capa. | «Academic Integrity: The AI Dilemma é uma aventura interativa sobre como usar a inteligência artificial na universidade sem perder a integridade.» |
| 1b | 0:12–0:15 | «Criar conta»: nome, email e escolha do avatar. | «Cada jogador cria o seu perfil, que guarda o progresso.» |
| 2 | 0:15–0:35 | Capa com as personagens; clique em «Começar a história»; ecrã «Como se joga» (3 passos). | «Jogas como um estudante com prazos apertados. Antes de começar, o narrador explica as regras: três métricas, escolhas com consequências — e a possibilidade de recusar todas as opções.» |
| 3 | 0:35–1:05 | Cena N01. Zoom no HUD: Integridade, Tempo, Reputação, XP e insígnias. Depois zoom no boss «A Pressa». | «No topo está o estado do jogador. As barras mudam de cor: verde, amarelo e vermelho. Cada capítulo tem um boss — uma forma de uso irresponsável da IA — com uma barra de influência que temos de levar a zero.» |
| 4 | 1:05–1:30 | Escolha B. Feedback verde, mensagem de motivação, boss a −60%. | «Validar as fontes custa tempo, mas enfraquece A Pressa. Cada escolha tem feedback imediato e explica porquê.» |
| 5 | 1:30–1:55 | Escolha «Partilhar o método» → modal «Nova insígnia: Apoio ao Colega». | «As boas práticas desbloqueiam insígnias. Cada uma tem um nome, um critério e uma descrição — há dez no total.» |
| 6 | 1:55–2:15 | Capítulo 2: citação inventada → «Procurar na biblioteca» → insígnia *Detetor de Alucinações*. Abrir o **Relatório**. | «O relatório de progresso mostra, a qualquer momento, o que estamos a melhorar e o que está a falhar.» |
| 7 | 2:15–2:40 | Avançar rapidamente até ao fim da partida 1 → final **Mestre Ético**: epílogo, insígnias, percurso. | «No fim, o jogo mostra o final, o epílogo do narrador, o relatório completo e o percurso de decisões.» |
| 8 | 2:40–3:20 | Partida 2 acelerada: barras a ficar vermelhas, alerta «Não desistas», N07 «Não declarar» → N08A defesa oral → **Risco Académico**. | «Se escolhermos atalhos, as barras ficam vermelhas e o jogo incentiva-nos a não desistir. Algumas decisões só têm consequências mais tarde: esconder o uso de IA só se paga na defesa oral.» |
| 9 | 3:20–3:50 | Partida 3: escolher «Nenhuma destas opções» (contorno tracejado) e mostrar a insígnia *Coragem de Dizer Não*; final alternativo *Segunda Oportunidade*. | «Em todas as cenas podemos recusar as opções. E, se as coisas correrem mal mas assumirmos os erros, há um final alternativo: uma segunda oportunidade.» |
| 9b | 3:45–3:50 | Botão do avatar → Definições: progresso, conselhos, trocar avatar, logout. | «Nas definições vemos o progresso e conselhos personalizados, e podemos trocar de avatar ou de perfil.» |
| 10 | 3:50–4:15 | Rápido: `story.json` no editor, repositório GitHub, Figma (identidade e wireframes). | «A história vive num ficheiro JSON separado da lógica em Vue e Pinia. O código, a documentação e o design estão no GitHub e no Figma.» |
| 11 | 4:15–4:30 | Página do projeto com os nomes do grupo. | «Grupo 17 — Gamificação e Narrativas Interativas, ESMAD. Obrigado.» |

## Checklist de gravação

- [ ] Browser em ecrã inteiro (F11), zoom a 100%, sem marcadores nem notificações.
- [ ] Recarregar a página antes de cada partida (o estado começa do zero).
- [ ] Rato com destaque de cliques ativo.
- [ ] Gravar a narração à parte, num sítio silencioso; normalizar o áudio.
- [ ] Legendas (SRT) e título no início.
- [ ] Exportar em 1080p e publicar no YouTube (não listado) ou Vimeo; pôr o link na página do projeto (`pagina-projeto/index.html`) e no README.
