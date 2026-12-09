# 03 · Storytelling e base de dados narrativa (`story.json`)

> GDD: capítulos 8 (premissa e mundo), 9A (árvore narrativa), 10 (escrita web e modelo JSON) e 11 (matriz de integração).

## 1. Porque é que a história está num JSON?

A arquitetura **separa o conteúdo da lógica**:

| Camada | Ficheiro | Quem mexe |
|---|---|---|
| **Conteúdo** — textos, escolhas, efeitos, insígnias, finais | `src/data/story.json` | Quem escreve (narrativa) |
| **Estado e regras** — métricas, contadores, insígnias, finais | `src/stores/game.js` (Pinia) | Quem programa a lógica |
| **Interface** — ecrãs, HUD, modais | `src/App.vue` e `src/components/` | Quem trata do front-end/UI |

Assim, a escrita criativa pode ser fechada **antes** de mexer nos componentes Vue: o motor narrativo lê o JSON e não precisa de saber o que diz cada cena. Para acrescentar uma cena basta criar um nó novo no JSON e apontar uma escolha para ele. Correr `npm run guiao` volta a gerar o guião e as tabelas de insígnias a partir do JSON, e `node scripts/validar-story.mjs` confirma que não há ligações partidas.

## 2. Premissa, mundo e tom

- **Premissa:** um estudante universitário, com prazos apertados, tem à mão uma IA que gera textos em segundos. O conflito não é «IA sim ou não», mas **como** usá-la sem perder a integridade, a reputação e a aprendizagem.
- **Porquê multilinear:** o mesmo atalho tem consequências diferentes consoante o que fizeste antes (ex.: esconder o uso de IA no capítulo 4 só se paga na defesa oral). Uma narrativa linear não mostraria que a ética académica é feita de escolhas acumuladas.
- **Mundo:** um semestre numa universidade portuguesa — biblioteca, sala de estudo, laboratório e gabinete da docente.
- **Tom:** próximo e empático (tratamento por «tu»), com humor ligeiro e sem moralismo; as consequências explicam *porquê*, não dão sermões.
- **Personagens:** Tu (protagonista), Miguel (colega apressado, representa o atalho), Professora Helena (docente exigente mas justa, representa a confiança institucional), Assistente de IA (ferramenta poderosa e confiante demais) e o **Narrador**.

## 3. O Narrador (storytelling)

O narrador conta a história e liga as cenas. Aparece em quatro momentos:

1. **Abertura** (`narradorIntro`) — no ecrã «Como se joga».
2. **Cada cena** (`narracao` de cada nó) — uma ou duas frases antes da situação, com ambiente e hora («São 22:51 e a biblioteca está quase vazia…»).
3. **Feedback** — a mensagem de motivação depois de cada escolha.
4. **Epílogo** (`finais[x].epilogo`) — o que acontece depois do fim.

Na interface o narrador tem uma caixa própria: fundo creme, barra âmbar à esquerda e texto em itálico (Fraunces), para se distinguir das falas das personagens.

## 4. Estrutura do `story.json`

```jsonc
{
  "intro": "…",                    // texto da capa
  "narradorIntro": "…",            // narrador no onboarding
  "onboarding": [ { "titulo", "texto", "icone" } ],
  "capitulos": ["A Pressa", "A Alucinação", "O Plágio Disfarçado", "A Opacidade"],
  "desafios":  [ { "cap", "boss", "local", "objetivo", "desbloqueio", "vitoria", "recompensa" } ],
  "patentes":  [ { "nome", "xp", "descricao" } ],
  "insignias": { "detetor": { "nome", "icone", "cor", "descricao", "criterio", "regra" } },
  "finais":    { "Mestre Ético": { "tipo", "condicao", "texto", "epilogo", "motivacao" } },
  "motivacao": { "boa": [], "ma": [], "neutra": [], "recusa": [], "critico": "…", "capitulo": "…" },
  "nodes": {
    "N01": {
      "cap": 1, "capStart": true,          // capStart: novo boss (influência volta a 100%)
      "title": "A Véspera da Entrega",
      "narracao": "São 22:51 e…",
      "text": "Faltam 2 horas para o prazo…",
      "choices": [
        {
          "label": "Usar como base e validar as fontes",   // texto do botão
          "next": "N02B",                                 // próximo nó (ou "FIM")
          "effects": {
            "integridade": 10, "tempo": -15, "xp": 20,    // variações das métricas
            "boss": -60,                                  // variação da influência do boss
            "badge": "detetor",                           // insígnia dada por esta escolha (opcional)
            "count": "validacoes",                        // contador(es) a incrementar (texto ou lista)
            "set": { "copiou": true }                     // flags para consequências a longo prazo
          },
          "why": "Validar demora mais, mas…"              // feedback/consequência mostrado ao jogador
        },
        { "label": "Nenhuma destas opções — …", "recusa": true, "next": "N02B", "effects": { … }, "why": "…" }
      ]
    }
  }
}
```

### Campos importantes

- **`next` condicional** — pode ser uma lista de regras: `[{ "if": "ocultouIA", "to": "N08A" }]`. É assim que funciona a **consequência a longo prazo**: não declarar a IA no N07 leva à defesa oral difícil (N08A).
- **`recusa: true`** — marca a opção «Nenhuma destas opções». Aparece em **todas** as cenas (pedido da professora), com outro estilo (contorno tracejado e símbolo ∅). Conta para a insígnia *Coragem de Dizer Não*.
- **`count`** — contadores usados no relatório e nas insígnias: `validacoes`, `revisoes`, `declaracoes`, `partilhas`, `recusas`, `correcoes`.
- **`set`** — flags negativas que reaparecem no relatório («Copiaste um texto…») e bloqueiam a insígnia *Zero Atalhos*.

## 5. Árvore narrativa

```
N01 A Véspera ─┬─ A copiar ───────────────► N02A Reunião com a Prof.ª ─┐
               └─ B validar / C zero / ∅ ─► N02B Elogio e pedido ──────┤
                                                                        ▼
N03 Citação Perfeita ─┬─ A usar / C perguntar à IA ─► N04A Aviso no fórum ─┐
                      └─ B biblioteca / ∅ ──────────► N04B Mesma citação ──┤
                                                                            ▼
N05 Parágrafo Reescrito ─┬─ A usar / C reescrever ─► N06A Alerta de similaridade ─┐
                         └─ B tuas palavras / ∅ ───► N06B Bibliografia comentada ─┤
                                                                                   ▼
N07 Formulário ─┬─ A não declarar ──────────────► N08A Defesa oral difícil ─┐
                └─ B declarar / C «um pouco» / ∅ ► N08B Defesa oral ─────────┤
                                                                             ▼
                          FIM → Mestre Ético | Estudante em Recuperação | Segunda Oportunidade | Risco Académico
```

12 nós, 4 capítulos, 40 opções (12 delas de recusa), 4 finais. O guião completo está em [04-guiao-narrativo.md](04-guiao-narrativo.md).

## 6. Matriz de integração narrativa ↔ gamificação (resumo)

| Escolha narrativa | Ação Pinia | Recompensa visível | Impacto no fluxo | Longo prazo? |
|---|---|---|---|---|
| Validar fontes (N01 B) | `choose()` → `updateIntegridade(+10)`, `contadores.validacoes++` | Barra verde sobe, boss −60% | Vai para N02B (elogio) | NÃO |
| Procurar a fonte na biblioteca (N03 B) | `unlockBadge('detetor')` | Modal «Nova insígnia» | Vai para N04B | NÃO |
| Não declarar IA (N07 A) | `flags.ocultouIA = true` | Nada de imediato | Leva à defesa oral difícil (N08A) | **SIM** |
| Copiar sem validar (N01 A) | `flags.copiou = true`, integridade −25 | Barra fica amarela, boss +30% | Reunião com a professora | **SIM** (relatório e *Zero Atalhos*) |
| Nenhuma destas opções | `contadores.recusas++` | Mensagem «Dizer não exige coragem» | Caminho seguro | Insígnia *Coragem* (2 recusas) |
| Admitir um erro (N02A A, N06A A…) | `contadores.correcoes++` | Insígnia *Segunda Oportunidade* | Desbloqueia o final alternativo | **SIM** |

## 7. Princípios de escrita para a web (GDD 10.1)

- **Frases curtas** e uma ideia por frase; a situação de cada cena tem no máximo 2 frases.
- **Botões com verbos** («Procurar a fonte na biblioteca»), nunca «Sim/Não».
- **Feedback em 1–2 frases** que explica o *porquê* da consequência.
- **Hierarquia visual:** narrador (itálico) → personagem (citação) → situação → decisão.
- **Microcopy de motivação** curta e positiva mesmo depois de erros («Um erro não define o teu percurso»).
- **Responsivo:** em telemóvel os painéis empilham e os botões ocupam a largura toda.

## 8. Escrita adaptada aos perfis (GDD 10.2)

- **Achiever / competitivo:** XP, patentes, 10 insígnias com critérios explícitos e «desafio para a próxima partida» no fim.
- **Explorer / curioso:** 4 finais, opção de recusa em todas as cenas e o percurso completo no fim, para comparar caminhos.
- **Socializer / filantropo:** escolhas de ajudar colegas (insígnia *Apoio ao Colega*) e reputação como métrica principal.
