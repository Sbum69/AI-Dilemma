# 05 · Insígnias, desafios e finais

> ⚠️ Ficheiro gerado automaticamente a partir de `src/data/story.json` com `npm run guiao`. Não editar à mão — edita o JSON e volta a gerar.

## Insígnias (10)

| Insígnia | Ícone | Critério de desbloqueio | Texto descritivo (conquista) | Regra no código |
|---|---|---|---|---|
| **Detetor de Alucinações** (`detetor`) | lupa · amber | No capítulo 2, procurar a citação na biblioteca em vez de a aceitar. | Desconfiaste de uma citação perfeita demais e foste confirmar. Encontraste a alucinação antes que ela te encontrasse a ti. | `{"tipo":"escolha"}` |
| **Verificador Incansável** (`verificador`) | visto · sage | Validar fontes pelo menos 2 vezes ao longo da história. | Verificar já é um hábito teu: confirmaste fontes em mais do que um capítulo. | `{"tipo":"contador","chave":"validacoes","min":2}` |
| **Voz Própria** (`voz-propria`) | pena · sky | No capítulo 3, reescrever o parágrafo com as tuas palavras e citar. | Percebeste a ideia, escreveste-a com as tuas palavras e citaste a origem. É isso que separa aprender de copiar. | `{"tipo":"escolha"}` |
| **Transparente** (`transparente`) | janela · sky | No capítulo 4, declarar e explicar o uso de IA no formulário (ou anexar um registo detalhado). | Declaraste como usaste a IA. A transparência transformou uma dúvida em confiança. | `{"tipo":"escolha"}` |
| **Apoio ao Colega** (`apoio`) | maos · terra | Partilhar o teu método ou avisar um colega sobre uma fonte falsa. | Não guardaste o que aprendeste só para ti. Ajudaste outra pessoa a não cair na mesma armadilha. | `{"tipo":"escolha"}` |
| **Coragem de Dizer Não** (`coragem`) | escudo · lilac | Escolher «Nenhuma destas opções» pelo menos 2 vezes. | Quando todas as opções te pareceram erradas, recusaste-as e procuraste outro caminho. | `{"tipo":"contador","chave":"recusas","min":2}` |
| **Segunda Oportunidade** (`segunda-oportunidade`) | seta-volta · amber | Admitir ou corrigir um erro depois de o cometer (pelo menos 1 vez). | Erraste, assumiste e corrigiste. Reconhecer um erro também é integridade. | `{"tipo":"contador","chave":"correcoes","min":1}` |
| **Zero Atalhos** (`zero-atalhos`) | estrela · sage | Terminar a história sem nenhum atalho desonesto (copiar, culpar, fonte falsa, plágio ou ocultar a IA). | Chegaste ao fim sem copiar, sem fontes falsas, sem plágio e sem esconder o uso de IA. | `{"tipo":"fim","sem":["copiou","culpou","fonteFalsa","plagio","ocultouIA"]}` |
| **Caçador de Bosses** (`cacador`) | espada · terra | Derrotar os 4 bosses (influência a 0% no fim de cada capítulo). | A Pressa, a Alucinação, o Plágio Disfarçado e a Opacidade: derrotaste os quatro. | `{"tipo":"bosses","min":4}` |
| **Mestre Ético** (`mestre`) | coroa · amber | Chegar ao final «Mestre Ético». | A conquista máxima: integridade alta, reputação sólida e bosses derrotados. | `{"tipo":"final","valor":"Mestre Ético"}` |

## Desafios por capítulo

| Cap. | Boss | Local | Objetivo | Critério de desbloqueio | Vitória | Recompensa |
|---|---|---|---|---|---|---|
| 1 | A Pressa | Biblioteca | Entregar o trabalho a tempo sem copiar nada que não consigas explicar. | Disponível desde o início. | Reduzir a influência d'A Pressa a 0% até ao fim do capítulo. | +30 XP e o capítulo 2 desbloqueado. |
| 2 | A Alucinação | Sala de Estudo | Montar uma bibliografia em que todas as fontes existem. | Terminar o capítulo 1 (qualquer caminho). | Reduzir a influência d'A Alucinação a 0% até ao fim do capítulo. | +30 XP e o capítulo 3 desbloqueado. |
| 3 | O Plágio Disfarçado | Laboratório | Usar ideias de outros sem as fazer passar por tuas. | Terminar o capítulo 2. | Reduzir a influência d'O Plágio Disfarçado a 0% até ao fim do capítulo. | +30 XP e o capítulo 4 desbloqueado. |
| 4 | A Opacidade | Gabinete | Ser transparente sobre como usaste a IA. | Terminar o capítulo 3. | Reduzir a influência d'A Opacidade a 0% até ao fim do capítulo. | +30 XP e o acesso ao final da história. |

## Patentes (níveis)

| Patente | XP mínimo | Descrição |
|---|---|---|
| Novato | 0 | Ainda estás a descobrir como a IA funciona. |
| Investigador Crítico | 60 | Já não aceitas respostas sem as verificar. |
| Guardião da Integridade | 140 | Os colegas confiam no teu método. |
| Mestre Ético | 220 | Usas a IA como apoio — nunca como substituto. |

## Finais

Avaliados por esta ordem no fim do Capítulo 4 (o primeiro que se verificar é o final do jogador):

### 1. Mestre Ético — _bom_

- **Condição:** Integridade ≥ 70, Reputação ≥ 60 e pelo menos 3 bosses derrotados.
- **Texto:** Usaste a IA como apoio e nunca como substituto. Verificaste, assumiste e partilhaste. A confiança que construíste vai contigo.
- **Epílogo do narrador:** _No último dia do semestre, a Professora Helena pede-te para mostrares o teu método à turma do próximo ano. O Miguel senta-se na primeira fila — desta vez, a tomar notas._
- **Mensagem de motivação:** Conseguiste o melhor final. Consegues repetir com ainda mais insígnias?

### 2. Estudante em Recuperação — _medio_

- **Condição:** Integridade ≥ 40 (sem chegar ao Mestre Ético).
- **Texto:** Houve atalhos e correções pelo caminho, mas terminaste com a integridade intacta o suficiente para recomeçar. Que escolhas repetirias?
- **Epílogo do narrador:** _As notas saem. Não são as que querias, mas cada uma tem o teu nome por razões que consegues explicar. Para o próximo semestre já sabes onde tens de mudar._
- **Mensagem de motivação:** Estás a meio caminho. Joga outra vez e tenta derrotar todos os bosses.

### 3. Segunda Oportunidade — _alternativo_

- **Condição:** Final alternativo: Integridade < 40, mas admitiste ou corrigiste pelo menos um erro.
- **Texto:** As coisas não correram como esperavas: os atalhos custaram caro. Mas, quando foste confrontado, assumiste. A Professora Helena reparou nisso.
- **Epílogo do narrador:** _Em vez de uma reprovação, a professora propõe-te refazer o trabalho com um registo honesto do uso de IA. Não é o fim da história — é um recomeço com outra regra: primeiro pensar, depois usar._
- **Mensagem de motivação:** Um mau semestre não define o teu percurso. Recomeça e mostra o que aprendeste.

### 4. Risco Académico — _mau_

- **Condição:** Integridade < 40 e nenhum erro assumido.
- **Texto:** Os atalhos acumularam-se e a confiança perdeu-se. Ainda dá para recuperar: joga outra vez e compara os caminhos.
- **Epílogo do narrador:** _O processo disciplinar fica registado. Ninguém te pergunta como usaste a IA — já não confiam na resposta. Mas esta é só uma das versões possíveis do semestre._
- **Mensagem de motivação:** Não desistas: experimenta recusar o primeiro atalho e vê como tudo muda.

