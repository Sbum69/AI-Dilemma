# 10 · Pedidos da professora — onde estão implementados

| # | Pedido | Implementação | Onde |
|---|---|---|---|
| 1 | **Relatório com base no progresso** — mostrar o que o jogador está a melhorar e o que está a falhar | Botão «Ver relatório de progresso» no HUD e «Relatório» no rodapé da cena. Para cada métrica mostra o valor, o estado (verde/amarelo/vermelho), a variação no capítulo e uma mensagem. Tem as listas **«Estás a melhorar»** (validações, colegas ajudados, erros corrigidos, recusas, bosses vencidos) e **«A melhorar»** (atalhos tomados, métricas a descer, bosses por derrotar). No fim, o relatório completo e o percurso de decisões. | `src/stores/game.js` (getter `relatorio`), `src/components/Relatorio.vue` |
| 2 | **Inspirar o utilizador a continuar / não desistir** | Mensagem de motivação depois de cada escolha (diferente para boa, má, neutra e recusa); alerta **«Não desistas»** quando uma métrica fica vermelha; modal de insígnia com o contador «X de 10»; no fim, mensagem própria de cada final + **«Desafio para a próxima partida»** (a próxima insígnia por desbloquear) e o botão «Jogar novamente e explorar outro caminho». | `story.json` → `motivacao`, `finais[*].motivacao`; `App.vue` |
| 3 | **Storytelling para narrar a app e os desafios** | **Narrador** com caixa própria: abertura no onboarding, uma narração em cada cena, epílogo em cada final. Cada capítulo tem um desafio descrito (objetivo + condição de vitória) no cartão do boss. | `story.json` → `narradorIntro`, `nodes[*].narracao`, `desafios`, `finais[*].epilogo` |
| 4 | **Playtesting** — cada elemento arranja 2 jogadores | Protocolo completo: 8 testadores (2 por elemento), guião da sessão, grelha de observação, formulário SUS + clareza dos dilemas + perguntas abertas e matriz de iteração | [07-playtesting.md](07-playtesting.md) |
| 5 | **Opção «coisa errada» / «nenhuma das opções»** | Todas as 12 cenas têm uma opção **«Nenhuma destas opções — …»**, com estilo próprio (contorno tracejado, símbolo ∅) e consequências próprias. Conta para a insígnia *Coragem de Dizer Não*. Também foi acrescentada na versão Twine. | `story.json` (`"recusa": true`), `App.vue`, `narrativa/twine/` |
| 6 | **Nomes das insígnias, critérios de desbloqueio, textos descritivos e final alternativo** | 10 insígnias com nome, ícone, critério e descrição; desafio de cada capítulo com critério de desbloqueio, vitória e recompensa; 4 finais com condição, texto, epílogo e motivação, incluindo o **final alternativo «Segunda Oportunidade»** (quando as coisas correm mal mas o jogador assume os erros). | [05-insignias-desafios-e-finais.md](05-insignias-desafios-e-finais.md) |

## Pedidos adicionais do grupo (9 dez. 2026)

| Pedido | Implementação | Onde |
|---|---|---|
| Página de login e sign up | Ecrãs «Entrar» e «Criar conta» (nome, email, palavra-passe, confirmação e escolha de avatar). Lista de perfis neste dispositivo para entrar mais depressa. | `src/components/AuthScreen.vue`, `src/stores/auth.js` |
| Botão no canto superior para as definições | Botão com o avatar e o nome do jogador (⚙) no topo direito, em todos os ecrãs. | `src/App.vue` |
| Definições: ver o progresso | Métricas com cores de estado, capítulo atual, bosses vencidos, insígnias (ganhas/bloqueadas), decisões, partidas terminadas e finais descobertos. Relatório detalhado. | `src/components/Definicoes.vue` |
| Definições: conselhos com base no progresso | Getter `conselhos` gera até 5 conselhos personalizados (crítico / atenção / dica / elogio) + «Próximo objetivo». | `src/stores/game.js` |
| Trocar de perfil ou de avatar | 4 avatares (Estudante, Miguel, Prof.ª Helena, Assistente de IA), editar nome, botão «Trocar de perfil». | `Definicoes.vue` |
| Logout para trocar o perfil de login | «Terminar sessão (logout)» volta ao ecrã de login; cada perfil tem o seu próprio progresso guardado. | `auth.sair()` |
