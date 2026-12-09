# 01 · Identidade visual

> No Figma: página **«01 · Identidade Visual»**. No código: variáveis CSS em `src/style.css` (`:root`).

## Conceito

**Caderno de estudante desenhado à mão.** As ilustrações têm traço castanho e fundo de papel, por isso a interface segue a mesma linguagem: cartões cor de papel, contornos castanhos de 2 px e sombras duras de 3 px («autocolantes»). O resultado parece um diário do semestre, e não um painel genérico de software.

## Paleta

| Papel | Token | Hex | Uso |
|---|---|---|---|
| Papel | `--paper` | `#ECE4D0` | Fundo da página |
| Papel 2 | `--paper-2` | `#E2D9C2` | Fundos secundários |
| Cartão | `--card` | `#F7F1E2` | Cartões e modais |
| Tinta | `--ink` | `#3B2B23` | Texto, contornos e sombras |
| Tinta suave | `--ink-soft` | `#6A5649` | Texto secundário |
| Salva | `--sage` / `--sage-d` | `#9BB083` / `#56704F` | Capítulo, etiquetas, sucesso |
| Terracota | `--terra` / `--terra-d` | `#DD8F6D` / `#A9553A` | Botão principal, destaques, boss |
| Âmbar | `--amber` | `#E6B06C` | Narrador, letras das opções, insígnias |
| Céu | `--sky` | `#86ADBD` | Insígnias (transparência) |
| Lilás | `--lilac` | `#AD94B8` | Barra de XP |

### Cores de estado (barras de progresso)

| Estado | Token | Hex | Fundo | Regra |
|---|---|---|---|---|
| 🟢 Bom | `--ok` | `#7FA66A` | `#DBE6C6` | valor ≥ 70 |
| 🟡 Atenção | `--warn` | `#E8B55A` | `#F5E3B8` | 40 – 69 |
| 🔴 Crítico | `--bad` | `#D9694A` | `#F2D3C4` | valor < 40 |

- Integridade, Tempo e Reputação usam estas cores, e cada barra tem também um rótulo escrito («Bom», «Atenção», «Crítico»): a informação nunca depende **só** da cor (acessibilidade).
- A **Influência do boss** usa a escala ao contrário: 100% é vermelho (mau para o jogador) e 0% é verde.
- As mesmas cores pintam os cartões do relatório e a linha do tempo do percurso no ecrã final.

## Tipografia

| Uso | Fonte | Peso | Tamanho |
|---|---|---|---|
| Títulos (H1 / H2), números grandes, narrador | **Fraunces** (serifada, Google Fonts) | 600–700 (narrador em itálico) | H1 38–46 px · H2 20–28 px |
| Texto, botões, etiquetas | **DM Sans** (Google Fonts) | 400 / 500 / 700 | Corpo 15–17 px · etiquetas 11–12 px em maiúsculas, espaçamento 1–1,5 px |

A Fraunces dá o tom «livro/história», e a DM Sans garante leitura confortável no ecrã.

## Componentes base

- **Contorno:** 2 px `--ink`. **Raio:** 12–20 px. **Sombra:** `3px 3px 0 --ink` (6 px nos cartões grandes).
- **Botão principal:** fundo terracota, sombra dura, que desce 2 px ao carregar.
- **Opção de escolha:** fundo `#FFFAF0` com a letra A/B/C num quadrado âmbar. A **recusa** («Nenhuma destas opções») tem contorno tracejado e o símbolo ∅.
- **Narrador:** fundo `#F3EAD2`, barra âmbar de 4 px à esquerda e Fraunces itálico.
- **Modal:** cartão com sombra de 6 px sobre um véu `#3B2B2366`.

## Ícones das insígnias

São ícones de linha (traço 1,9 px, cantos arredondados) dentro de um disco de cor com contorno de 2 px. Estão desenhados em SVG em `src/components/BadgeIcon.vue`. Uma insígnia bloqueada fica com o disco cinzento e o contorno tracejado.

| Insígnia | Ícone | Cor |
|---|---|---|
| Detetor de Alucinações | lupa | âmbar |
| Verificador Incansável | visto num círculo | salva |
| Voz Própria | pena | céu |
| Transparente | janela | céu |
| Apoio ao Colega | mãos / ligação | terracota |
| Coragem de Dizer Não | escudo com ✕ | lilás |
| Segunda Oportunidade | seta circular | âmbar |
| Zero Atalhos | estrela | salva |
| Caçador de Bosses | espada | terracota |
| Mestre Ético | coroa | âmbar |

## Ícones dos bosses

São ícones de conceito, e não monstros: relógio (A Pressa), aspas (A Alucinação), cópia (O Plágio Disfarçado) e olho riscado (A Opacidade), num quadrado terracota.

## Ilustrações

Estão em `src/assets/art/` e mostram três personagens, cada uma com duas expressões (neutra e feliz), mais os recortes de rosto, a IA («orb») e a capa. Para trocar uma ilustração, basta substituir o ficheiro mantendo o nome.
