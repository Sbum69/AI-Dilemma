# 04 · Guião narrativo completo

> ⚠️ Ficheiro gerado automaticamente a partir de `src/data/story.json` com `npm run guiao`. Não editar à mão — edita o JSON e volta a gerar.

## Introdução

És um estudante universitário com trabalhos por entregar e pouco tempo. Uma IA gera textos em segundos. Em quatro capítulos, decides como a usar sem perder a integridade, a reputação nem a vontade de aprender.

**Narrador (abertura):** _Esta é a história de um semestre. Não há respostas mágicas, só escolhas — e cada uma deixa marcas. Eu vou contar-te o que acontece; tu decides o que fazes._

## Onboarding

1. **Três métricas, uma jornada** — Integridade, Tempo e Reputação vão de 0 a 100. Verde é bom, amarelo pede atenção, vermelho é crítico.
2. **Escolhe — ou recusa** — Em cada cena tens várias opções. Se nenhuma te parecer certa, escolhe «Nenhuma destas opções»: dizer não também é uma decisão.
3. **Insígnias e relatório** — Boas práticas desbloqueiam insígnias. Abre o Relatório a qualquer momento para veres em que estás a melhorar e o que está a falhar.

---

## Capítulo 1 — A Pressa (Biblioteca)

- **Objetivo do desafio:** Entregar o trabalho a tempo sem copiar nada que não consigas explicar.
- **Desbloqueio:** Disponível desde o início.
- **Condição de vitória:** Reduzir a influência d'A Pressa a 0% até ao fim do capítulo.
- **Recompensa:** +30 XP e o capítulo 2 desbloqueado.

### N01 · A Véspera da Entrega _(início do capítulo)_

**Narrador:** _São 22:51 e a biblioteca está quase vazia. Lá fora chove. Tens um trabalho por acabar, três separadores abertos e a sensação de que o tempo está a fugir._

**Situação:** Faltam 2 horas para o prazo e estás exausto. O Miguel envia-te um texto completo gerado por IA: «Só tens de colar.»

| Opção | Texto do botão | Próximo nó | Efeitos | Feedback / consequência |
|---|---|---|---|---|
| A | Copiar sem validar | N02A | Integridade -25 · Tempo +30 · Influência do boss +30 · marca: copiou | Poupaste tempo agora, mas o texto pode ter erros que só vão aparecer mais tarde. |
| B | Usar como base e validar as fontes | N02B | Integridade +10 · Tempo -15 · XP +20 · Influência do boss -60 · contador: validacoes | Validar demora mais, mas é isso que enfraquece A Pressa. |
| C | Fazer o trabalho do zero | N02B | Integridade +5 · Tempo -35 · XP +15 · Influência do boss -50 | É seguro, mas custa muito tempo. A IA podia ter ajudado como apoio. |
| ∅ (recusa) | Nenhuma destas opções — recusar o texto e pedir ajuda à professora | N02B | Integridade +10 · Tempo -10 · Reputação +5 · XP +15 · Influência do boss -55 · contador: recusas | Dizer não ao atalho e pedir orientação também é uma escolha válida. A professora aceita esclarecer dúvidas e A Pressa perde força. |

### N02A · Reunião com a Professora Helena _(fim do capítulo)_

**Narrador:** _Na manhã seguinte, um email curto: «Passa pelo meu gabinete às 10h.» O corredor nunca pareceu tão comprido._

**Situação:** A Professora Helena chama-te ao gabinete. Algumas fontes do teu trabalho não existem.

| Opção | Texto do botão | Próximo nó | Efeitos | Feedback / consequência |
|---|---|---|---|---|
| A | Admitir o erro | N03 | Integridade +5 · Reputação +5 · XP +20 · Influência do boss -60 · contador: correcoes | Assumir o erro reduz o dano e mostra responsabilidade. |
| B | Culpar o Miguel | N03 | Integridade -15 · Reputação -25 · Influência do boss +25 · marca: culpou | Culpar o colega destrói confiança. A responsabilidade pelo que entregas é tua. |
| ∅ (recusa) | Nenhuma destas opções — pedir tempo para verificar cada fonte e mostrar o processo | N03 | Integridade +5 · Tempo -10 · Reputação +5 · XP +15 · Influência do boss -55 · contador: recusas, correcoes | Não negas nem culpas ninguém: propões corrigir. A professora valoriza quem quer perceber o que falhou. |

### N02B · Elogio e pedido _(fim do capítulo)_

**Narrador:** _Dias depois, a nota sai mais alta do que esperavas. No fim da aula, o Miguel aproxima-se, meio envergonhado._

**Situação:** O trabalho é elogiado pela análise crítica. O Miguel quer saber como o fizeste.

| Opção | Texto do botão | Próximo nó | Efeitos | Feedback / consequência |
|---|---|---|---|---|
| A | Partilhar o método com a turma | N03 | Reputação +15 · XP +20 · Influência do boss -50 · 🏅 Apoio ao Colega · contador: partilhas | Ajudar os outros a usar a IA bem reforça a confiança de toda a turma. |
| B | Guardar o método para ti | N03 | Reputação -5 · Influência do boss -30 | Não é desonesto, mas deixas escapar a hipótese de elevar o nível dos colegas. |
| ∅ (recusa) | Nenhuma destas opções — propor ao Miguel estudarem juntos o próximo trabalho | N03 | Reputação +10 · XP +15 · Influência do boss -45 · 🏅 Apoio ao Colega · contador: recusas, partilhas | Em vez de dar a resposta, ensinas o caminho. O Miguel aprende contigo e a turma repara. |

---

## Capítulo 2 — A Alucinação (Sala de Estudo)

- **Objetivo do desafio:** Montar uma bibliografia em que todas as fontes existem.
- **Desbloqueio:** Terminar o capítulo 1 (qualquer caminho).
- **Condição de vitória:** Reduzir a influência d'A Alucinação a 0% até ao fim do capítulo.
- **Recompensa:** +30 XP e o capítulo 3 desbloqueado.

### N03 · A Citação Perfeita _(início do capítulo)_

**Narrador:** _Duas semanas depois, novo trabalho, nova pressa. A IA responde em segundos — e responde com demasiada confiança._

**Situação:** A IA devolve uma citação convincente, com autor, ano e revista. Procuras o artigo e não o encontras em lado nenhum.

| Opção | Texto do botão | Próximo nó | Efeitos | Feedback / consequência |
|---|---|---|---|---|
| A | Usar na bibliografia | N04A | Integridade -20 · Tempo +15 · Influência do boss +30 · marca: fonteFalsa | Uma fonte que parece real mas não existe é uma alucinação. |
| B | Procurar a fonte na biblioteca | N04B | Integridade +10 · Tempo -15 · XP +20 · Influência do boss -60 · 🏅 Detetor de Alucinações · contador: validacoes | Verificaste antes de aceitar. É assim que se reconhece uma alucinação. |
| C | Perguntar à IA se a citação é verdadeira | N04A | Integridade -10 · Tempo -5 · Influência do boss +15 · marca: fonteFalsa | A IA pode confirmar com toda a segurança aquilo que ela própria inventou. |
| ∅ (recusa) | Nenhuma destas opções — retirar a afirmação e procurar outra fonte verificável | N04B | Integridade +5 · Tempo -10 · XP +15 · Influência do boss -50 · contador: recusas, validacoes | Se não consegues provar, não usas. Uma afirmação a menos é melhor do que uma fonte inventada. |

### N04A · O aviso na plataforma _(fim do capítulo)_

**Narrador:** _A notificação chega a meio do jantar. O fórum da cadeira tem uma resposta nova — e é sobre ti._

**Situação:** Um colega deixa um comentário no fórum: a citação da tua bibliografia não existe.

| Opção | Texto do botão | Próximo nó | Efeitos | Feedback / consequência |
|---|---|---|---|---|
| A | Corrigir e agradecer | N05 | Integridade +5 · Tempo -20 · Reputação +5 · XP +15 · Influência do boss -60 · contador: revisoes, correcoes | Corrigir a tempo custa horas, mas evita um problema bem maior. |
| B | Ignorar o comentário | N05 | Integridade -15 · Reputação -10 · Influência do boss +25 | O problema continua lá, e agora já sabes que existe. |
| ∅ (recusa) | Nenhuma destas opções — rever a bibliografia toda, não só esta citação | N05 | Integridade +10 · Tempo -25 · Reputação +5 · XP +20 · Influência do boss -60 · contador: recusas, revisoes, correcoes | Se uma fonte falhou, as outras merecem ser confirmadas. Custa tempo, mas o trabalho fica sólido. |

### N04B · A mesma citação, outro trabalho _(fim do capítulo)_

**Narrador:** _Ao rever os trabalhos partilhados da turma, uma referência salta-te à vista. Já a viste antes._

**Situação:** Descobres que um colega usou a mesma citação inventada no trabalho dele.

| Opção | Texto do botão | Próximo nó | Efeitos | Feedback / consequência |
|---|---|---|---|---|
| A | Avisá-lo | N05 | Reputação +15 · XP +20 · Influência do boss -50 · 🏅 Apoio ao Colega · contador: partilhas | Um aviso a tempo evita que outra pessoa pague pelo erro. |
| B | Não é contigo | N05 | Influência do boss -20 | O teu trabalho está seguro, mas a turma continua exposta. |
| ∅ (recusa) | Nenhuma destas opções — sugerir à professora um aviso geral sobre esta fonte | N05 | Reputação +10 · XP +15 · Influência do boss -50 · contador: recusas, partilhas | Sem expor ninguém, proteges a turma inteira. A professora publica um alerta sobre citações geradas por IA. |

---

## Capítulo 3 — O Plágio Disfarçado (Laboratório)

- **Objetivo do desafio:** Usar ideias de outros sem as fazer passar por tuas.
- **Desbloqueio:** Terminar o capítulo 2.
- **Condição de vitória:** Reduzir a influência d'O Plágio Disfarçado a 0% até ao fim do capítulo.
- **Recompensa:** +30 XP e o capítulo 4 desbloqueado.

### N05 · O Parágrafo Reescrito _(início do capítulo)_

**Narrador:** _No laboratório, os ecrãs brilham e os prazos acumulam-se. O Miguel encontrou um novo truque — e está orgulhoso dele._

**Situação:** O Miguel envia um parágrafo de um artigo, reescrito por IA para escapar aos detetores de plágio.

| Opção | Texto do botão | Próximo nó | Efeitos | Feedback / consequência |
|---|---|---|---|---|
| A | Usar tal como está | N06A | Integridade -25 · Tempo +20 · Influência do boss +35 · marca: plagio | Reescrever com outras palavras não torna a ideia tua. Continua a ser plágio. |
| B | Perceber a ideia, escrever com as tuas palavras e citar | N06B | Integridade +15 · Tempo -20 · XP +25 · Influência do boss -60 · 🏅 Voz Própria · contador: revisoes | Compreender e citar é o que separa aprender de copiar. |
| C | Pedir à IA que reescreva mais uma vez | N06A | Integridade -15 · Tempo +10 · Influência do boss +20 · marca: plagio | Mais uma camada de reescrita não resolve o problema de origem. |
| ∅ (recusa) | Nenhuma destas opções — recusar o parágrafo e explicar ao Miguel porque é plágio | N06B | Integridade +10 · Tempo -10 · Reputação +5 · XP +15 · Influência do boss -55 · contador: recusas | Recusas o atalho e explicas porquê. O Miguel não fica contente, mas fica a pensar. |

### N06A · O alerta de similaridade _(fim do capítulo)_

**Narrador:** _O relatório automático chega antes da nota. Uma percentagem a vermelho ocupa metade do ecrã._

**Situação:** O software da faculdade assinala partes do teu trabalho como muito semelhantes a um artigo publicado.

| Opção | Texto do botão | Próximo nó | Efeitos | Feedback / consequência |
|---|---|---|---|---|
| A | Explicar o que aconteceu e refazer | N07 | Integridade +5 · Tempo -25 · XP +15 · Influência do boss -60 · contador: correcoes | Refazer custa tempo, mas recuperas a credibilidade. |
| B | Dizer que foi coincidência | N07 | Integridade -20 · Reputação -15 · Influência do boss +20 | Negar o óbvio agrava o problema e mina a confiança. |
| ∅ (recusa) | Nenhuma destas opções — pedir uma reunião e mostrar as versões do trabalho | N07 | Integridade +5 · Tempo -20 · Reputação +5 · XP +15 · Influência do boss -55 · contador: recusas, correcoes | Mostrar o histórico de versões prova o que é teu e o que tens de corrigir. Transparência antes de defesa. |

### N06B · A bibliografia comentada _(fim do capítulo)_

**Narrador:** _A Professora Helena gosta de perceber o caminho, não só o destino. O pedido dela chega por email, educado mas firme._

**Situação:** A Professora Helena pede a bibliografia comentada do teu trabalho.

| Opção | Texto do botão | Próximo nó | Efeitos | Feedback / consequência |
|---|---|---|---|---|
| A | Entregar com as tuas notas de leitura | N07 | Reputação +10 · XP +15 · Influência do boss -50 | As notas mostram que compreendeste as fontes. |
| B | Entregar apenas a lista | N07 | Influência do boss -20 | Cumpres o pedido, mas não mostras o raciocínio por trás. |
| ∅ (recusa) | Nenhuma destas opções — pedir mais um dia para fazer as notas como deve ser | N07 | Reputação +5 · Tempo -10 · XP +10 · Influência do boss -40 · contador: recusas | Preferes entregar bem a entregar à pressa. A professora aceita — desta vez. |

---

## Capítulo 4 — A Opacidade (Gabinete)

- **Objetivo do desafio:** Ser transparente sobre como usaste a IA.
- **Desbloqueio:** Terminar o capítulo 3.
- **Condição de vitória:** Reduzir a influência d'A Opacidade a 0% até ao fim do capítulo.
- **Recompensa:** +30 XP e o acesso ao final da história.

### N07 · O formulário de entrega _(início do capítulo)_

**Narrador:** _Último capítulo. O trabalho final está pronto. Falta só um clique — e uma pergunta que não esperavas._

**Situação:** Entrega final. O formulário pergunta: usaste IA neste trabalho?

| Opção | Texto do botão | Próximo nó | Efeitos | Feedback / consequência |
|---|---|---|---|---|
| A | Não declarar | N08A (se ocultouIA) | Tempo +5 · Influência do boss +30 · marca: ocultouIA | Evitas perguntas hoje. A consequência não aparece já. |
| B | Declarar e explicar como usaste | N08B | Reputação +15 · XP +25 · Influência do boss -60 · 🏅 Transparente · contador: declaracoes | Declarar o uso de IA aumenta a confiança e evita mal-entendidos. |
| C | Declarar só «um pouco» | N08B | Reputação +2 · XP +5 · Influência do boss -20 · contador: declaracoes | Uma declaração vaga não esconde nada, mas também não esclarece. |
| ∅ (recusa) | Nenhuma destas opções — o formulário é vago: anexar um registo detalhado do uso de IA | N08B | Reputação +20 · XP +25 · Influência do boss -60 · 🏅 Transparente · contador: recusas, declaracoes | Vais além do «sim» ou «não»: mostras que ferramenta usaste, para quê e o que alteraste. |

### N08A · A defesa oral _(fim do capítulo)_

**Narrador:** _Dias depois, na defesa oral, a Professora Helena folheia o teu trabalho em silêncio. Depois levanta os olhos._

**Situação:** A Professora Helena aponta mudanças de estilo e fontes sem origem: «Usaste IA neste trabalho?»

| Opção | Texto do botão | Próximo nó | Efeitos | Feedback / consequência |
|---|---|---|---|---|
| A | Admitir agora | FIM | Integridade -5 · Reputação -5 · XP +10 · Influência do boss -50 · contador: correcoes | Admitir tarde é melhor do que nunca, mas custa mais do que declarar logo. |
| B | Negar | FIM | Integridade -30 · Reputação -30 · Influência do boss +20 | Negar perante provas faz perder a confiança que demorou semestres a construir. |
| ∅ (recusa) | Nenhuma destas opções — mostrar o histórico de prompts e assumir tudo | FIM | Integridade +5 · XP +15 · Influência do boss -55 · contador: recusas, correcoes | Não te limitas a admitir: mostras exatamente o que fizeste. A professora agradece a franqueza. |

### N08B · A defesa oral _(fim do capítulo)_

**Narrador:** _Dias depois, na defesa oral, a Professora Helena tem o teu trabalho aberto e um sorriso discreto._

**Situação:** A Professora Helena pede-te que expliques as escolhas que fizeste neste trabalho.

| Opção | Texto do botão | Próximo nó | Efeitos | Feedback / consequência |
|---|---|---|---|---|
| A | Explicar o que validaste e o que rejeitaste | FIM | Integridade +5 · Reputação +10 · XP +25 · Influência do boss -60 | Saber explicar o processo mostra que o trabalho é teu. |
| B | Responder em generalidades | FIM | Reputação -5 · Influência do boss -20 | Respostas vagas deixam dúvidas sobre o que realmente compreendeste. |
| ∅ (recusa) | Nenhuma destas opções — apresentar o registo de verificação passo a passo | FIM | Integridade +5 · Reputação +10 · XP +25 · Influência do boss -60 · contador: recusas | Trazes provas do processo: fontes verificadas, partes rejeitadas, decisões tomadas. |

---

## Mensagens de motivação

- **boa:** «Boa decisão. É assim que se constrói confiança.» / «Estás no caminho certo — o boss está a perder força.» / «Mais um passo em direção a Mestre Ético.»
- **ma:** «Um erro não define o teu percurso. A próxima escolha conta tanto quanto esta.» / «Ainda vais a tempo de corrigir. Respira e continua.» / «Os melhores estudantes também erram — a diferença está no que fazem a seguir.»
- **neutra:** «Nem tudo é preto no branco. Continua atento.» / «Escolha registada. Vê no Relatório como estás a evoluir.»
- **recusa:** «Dizer não ao atalho exige coragem. Bem visto.» / «Quando nenhuma opção serve, cria-se outra. Boa.»
- **critico:** «Uma das tuas métricas está no vermelho. Não desistas: as próximas escolhas ainda podem virar o jogo.»
- **capitulo:** «Novo capítulo, novo boss. O que aprendeste até aqui vem contigo.»
