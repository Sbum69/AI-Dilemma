# 08 · Estrutura dos slides da defesa oral

> **Defesa oral (20% da nota):** 10 minutos no total — **3 min de apresentação com slides**, 5 min de demonstração e 2 min de perguntas.
> Critérios dos slides: clareza e organização, qualidade visual, capacidade de síntese.
> Estilo: o da [identidade visual](01-identidade-visual.md) (papel, contorno castanho, Fraunces + DM Sans). Há uma estrutura com 1920×1080 no Figma, na página **«04 · Slides Defesa Oral»**.

## Estrutura (9 slides, cerca de 20 s cada)

| # | Slide | Conteúdo | Visual | Quem fala |
|---|---|---|---|---|
| 1 | **Título** | Academic Integrity: The AI Dilemma · Grupo 17 · nomes · UC | Capa do jogo em fundo inteiro | Elemento 1 |
| 2 | **O problema** | A IA generativa gera textos, fontes e código em segundos. Os riscos são 4: pressa, alucinações, plágio disfarçado e falta de transparência. Pergunta central: *como usar a IA sem perder a integridade?* | Os 4 ícones dos bosses | Elemento 1 |
| 3 | **A proposta** | Aventura web gamificada e ramificada: 4 capítulos, 4 bosses, 4 finais. O jogador aprende fazendo escolhas, e não a ler regras. | Captura do ecrã de jogo | Elemento 1 |
| 4 | **Framework 6D** | 1 Objetivos (uso ético da IA) · 2 Comportamentos-alvo (validar, citar, declarar, recusar) · 3 Jogadores (personas Achiever / Explorer / Socializer) · 4 Ciclos (escolha → feedback → métricas → insígnia) · 5 Diversão (SDT: autonomia, competência, relação) · 6 Ferramentas (pontos, barras, insígnias, patentes, relatório) | 6 cartões numerados | Elemento 2 |
| 5 | **Mecânicas e motivação** | Métricas com cores de estado, boss por capítulo, 10 insígnias com critérios, relatório «a melhorar / a falhar», mensagens de incentivo e o «desafio para a próxima partida» | HUD + modal de insígnia | Elemento 2 |
| 6 | **Árvore narrativa** | 12 nós, opção «Nenhuma destas opções» em todas as cenas, consequência a longo prazo (N07 → N08A) e 4 finais, incluindo o final alternativo «Segunda Oportunidade» | Diagrama da árvore (de [03-storytelling](03-storytelling-e-story-json.md)) | Elemento 3 |
| 7 | **Arquitetura técnica** | Vue 3 + Pinia + Vite; `story.json` (conteúdo) → `game.js` (estado e regras) → componentes (UI); deploy com GitHub Actions para o GitHub Pages | Diagrama de 3 camadas + logótipos | Elemento 4 |
| 8 | **Playtesting** | 8 testadores, SUS = __ / 100, principais conclusões e o que mudou | Gráfico SUS + matriz de iteração | Elemento 3 |
| 9 | **Demo →** | Link do GitHub Pages + QR code; transição para a demonstração ao vivo | QR code grande | Elemento 4 |

## Notas para a demonstração (5 min)

Seguir o **caminho 1** do [guião do vídeo](06-guiao-video.md) até ao capítulo 2. Mostrar o relatório e uma recusa, e saltar para um final já preparado num segundo separador (por exemplo, *Risco Académico*), para mostrar o contraste.

## Perguntas prováveis (preparar respostas)

- Porque é que a história está num JSON e não no código?
- Como funciona a consequência a longo prazo?
- Como foram definidos os critérios das insígnias?
- O que mudou depois do playtesting?
- Como usaram a IA no desenvolvimento? (ver [USO-DE-IA.md](../USO-DE-IA.md))
- Porque é que a opção de recusa é sempre uma «boa» escolha? *Resposta:* no jogo, recusar significa propor uma alternativa responsável; não é fugir à decisão.
