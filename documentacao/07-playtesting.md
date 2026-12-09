# 07 · Protocolo de playtesting (GDD cap. 12)

## 1. Objetivo

Avaliar a **usabilidade** (escala SUS), o **envolvimento narrativo** e a **clareza dos dilemas**, e perceber se o jogador entende o que está a melhorar e o que está a falhar.

## 2. Participantes

- Cada elemento do grupo recruta **2 jogadores**, o que dá **8 testadores no total**.
- O ideal é que sejam estudantes do ensino superior e que não conheçam o projeto. Pelo menos 2 devem ser de fora da área de tecnologia.
- Antes de começar, pedir o consentimento oral e explicar que é o jogo que está a ser testado, e não a pessoa.

| Elemento do grupo | Jogador 1 | Jogador 2 | Data | Dispositivo |
|---|---|---|---|---|
| Elemento 1 | J1 | J2 | | PC / telemóvel |
| Elemento 2 | J3 | J4 | | |
| Elemento 3 | J5 | J6 | | |
| Elemento 4 | J7 | J8 | | |

> Testar pelo menos 2 jogadores em **telemóvel**, para verificar a versão responsiva.

## 3. Guião da sessão (cerca de 20 min)

1. **Introdução (2 min):** «Vais jogar uma história interativa sobre o uso de IA na universidade. Pensa em voz alta: diz o que estás a pensar e o que esperas que aconteça. Não te vou ajudar, a não ser que fiques bloqueado.»
2. **Jogo livre (10 min):** o jogador faz uma partida completa. O observador **não intervém** e regista na grelha de observação (secção 4).
3. **Tarefas específicas (3 min):**
   - T1: «Abre o relatório de progresso e diz-me o que estás a fazer mal.»
   - T2: «Onde vês as insígnias que já tens?»
   - T3: «Se nenhuma opção te agradar, o que podes fazer?»
   - T4: «Abre as definições, troca de avatar e lê um conselho que a app te dá.»
   - T5: «Termina a sessão e entra com outro perfil.»
4. **Questionário (5 min):** preencher o formulário da secção 5 (Google Forms ou em papel).
5. **Conversa final (2 min):** «Jogarias outra vez? Porquê?»

## 4. Grelha de observação (observador)

| Momento | O que registar |
|---|---|
| Onboarding | Leu os 3 passos ou saltou? Ficou com dúvidas? |
| Primeira escolha | Quanto tempo demorou? Hesitou? Leu o narrador? |
| HUD | Reparou nas barras e na mudança de cor? Comentou? |
| «Nenhuma destas opções» | Usou? Quando? Percebeu que era uma opção válida? |
| Modal de insígnia | Reação (positiva, indiferente ou irritado)? Leu o critério? |
| Relatório | Encontrou-o sozinho? Percebeu «a melhorar» e «a falhar»? |
| Final | Que final teve? Percebeu porquê? Quis jogar outra vez? |
| Erros / bloqueios | Onde clicou sem resultado? O que não percebeu? |

## 5. Formulário de avaliação

### Parte A — System Usability Scale (SUS)

Escala de 1 (Discordo totalmente) a 5 (Concordo totalmente).

1. Acho que gostaria de usar este jogo com frequência.
2. Achei o jogo desnecessariamente complexo.
3. Achei o jogo fácil de usar.
4. Acho que precisaria de ajuda de uma pessoa técnica para conseguir usar este jogo.
5. Achei que as várias funcionalidades do jogo estavam bem integradas.
6. Achei que o jogo tinha demasiadas inconsistências.
7. Imagino que a maioria das pessoas aprenderia a usar este jogo muito rapidamente.
8. Achei o jogo muito confuso de usar.
9. Senti-me muito confiante ao usar o jogo.
10. Precisei de aprender muitas coisas antes de conseguir usar o jogo.

**Cálculo:** nas perguntas ímpares, pontuação − 1; nas pares, 5 − pontuação. Soma tudo e multiplica por 2,5, o que dá um resultado de 0 a 100. Mais de 68 está acima da média e mais de 80 é excelente.

### Parte B — Clareza dos dilemas e envolvimento narrativo (1–5)

11. Percebi sempre o que estava em causa em cada dilema.
12. As opções de cada cena pareciam-me plausíveis (não havia uma resposta «óbvia»).
13. Percebi porque é que cada escolha teve aquela consequência.
14. A opção «Nenhuma destas opções» foi útil e fez sentido.
15. O narrador ajudou-me a entrar na história.
16. Importei-me com o que acontecia às personagens (Miguel, Professora Helena).
17. Percebi o que significavam as cores verde, amarelo e vermelho das barras.
18. O relatório de progresso mostrou-me claramente o que estava a melhorar e a falhar.
19. As insígnias motivaram-me a fazer melhores escolhas.
20. Depois de jogar, sinto-me mais preparado para usar IA de forma responsável na universidade.
21. Senti vontade de jogar outra vez para descobrir outro final.

### Parte C — Perguntas abertas

22. Qual foi o dilema mais difícil? Porquê?
23. Houve alguma cena ou opção que não percebeste?
24. O que mudarias no jogo?
25. Que final tiveste? Achas que o mereceste?

### Perfil (opcional)

Idade · curso · uso de IA nos estudos (nunca / às vezes / muitas vezes) · tipo de jogador (gosto de conquistar / explorar / ajudar os outros / competir).

## 6. Análise dos resultados

- **SUS:** média e desvio-padrão dos 8 testadores, com um gráfico de barras por participante.
- **Parte B:** média por pergunta. Itens com média abaixo de 3,5 são prioridades de melhoria.
- **Observação e perguntas abertas:** agrupar os comentários por tema (clareza, ritmo, interface, narrativa).
- **Métricas do jogo:** final obtido, número de recusas e insígnias. Pedir ao jogador uma captura do ecrã final.

## 7. Matriz de iteração (GDD 12.3)

| Problema identificado | Feedback dos utilizadores | Solução / alteração em Vue.js | Estado |
|---|---|---|---|
| | | | |
| | | | |
| | | | |

> Preencher depois dos testes (semana 13) e antes da entrega final (10 de janeiro).
