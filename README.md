# Academic Integrity: The AI Dilemma

> **O teu futuro não se gera com um clique.**
> Aventura web interativa e gamificada sobre o uso ético da inteligência artificial no ensino superior.

| | |
|---|---|
| 🎮 **Jogar** | https://sbum69.github.io/AI-Dilemma/jogo/ |
| 🌐 **Página do projeto** | https://sbum69.github.io/AI-Dilemma/ |
| 🎨 **Figma** (identidade, wireframes, protótipo) | https://www.figma.com/design/WOPDqKHDWHFrFrqcAOZeKo |
| 🎬 **Vídeo-documentação** | _em breve_ |
| 📄 **GDD (PDF)** | _em breve_ |

**Grupo 17** · Gamificação e Narrativas Interativas · Licenciatura em Tecnologias e Desenvolvimento Web · ESMAD / P.PORTO · 2026/2027
Tema: *1. Ética da IA no Ensino e Trabalho*

![Capa do jogo](pagina-projeto/img/capa.jpg)

---

## Índice

1. [Apresentação](#1-apresentação)
2. [Objetivos pedagógicos](#2-objetivos-pedagógicos)
3. [Como se joga](#3-como-se-joga)
4. [Funcionalidades](#4-funcionalidades)
5. [Arquitetura](#5-arquitetura)
6. [Instalação e execução](#6-instalação-e-execução)
7. [Publicação (GitHub Pages)](#7-publicação-github-pages)
8. [Equipa e divisão de tarefas](#8-equipa-e-divisão-de-tarefas)
9. [Documentação](#9-documentação)
10. [Calendário de entregas](#10-calendário-de-entregas)
11. [Uso de IA](#11-uso-de-ia)

---

## 1. Apresentação

O jogador é um estudante universitário com prazos apertados e uma IA capaz de gerar textos em segundos. Ao longo de **quatro capítulos**, enfrenta quatro *bosses* conceptuais — formas de uso irresponsável da IA:

| Capítulo | Boss | Dilema | Local |
|---|---|---|---|
| 1 | **A Pressa** | Copiar um texto gerado por IA ou validá-lo? | Biblioteca |
| 2 | **A Alucinação** | Usar uma citação perfeita que não existe? | Sala de Estudo |
| 3 | **O Plágio Disfarçado** | Entregar um parágrafo «reescrito» por IA? | Laboratório |
| 4 | **A Opacidade** | Declarar ou esconder o uso de IA? | Gabinete |

Cada decisão altera a **Integridade**, o **Tempo** e a **Reputação** e enfraquece (ou fortalece) a **Influência da IA irresponsável**. Algumas escolhas só têm consequências mais tarde, e a história termina num de **quatro finais**.

Personagens: **Tu** (protagonista), **Miguel** (colega apressado), **Professora Helena** (docente exigente, mas justa), a **Assistente de IA** e o **Narrador**.

## 2. Objetivos pedagógicos

| Objetivo | Comportamento-alvo no jogo | Métrica de sucesso (KPI) |
|---|---|---|
| Promover o uso ético da IA generativa | Validar fontes e conteúdos antes de os usar | % de jogadores que escolhem validar no Cap. 1 e 2 |
| Reconhecer alucinações da IA | Confirmar se uma citação existe | % que desbloqueia *Detetor de Alucinações* |
| Distinguir paráfrase de plágio | Compreender, escrever com as próprias palavras e citar | % que desbloqueia *Voz Própria* |
| Fomentar a transparência | Declarar como a IA foi usada | % que desbloqueia *Transparente* |
| Desenvolver pensamento crítico | Recusar opções inadequadas e propor alternativas | Nº médio de recusas por partida |
| Reforçar a responsabilidade | Assumir e corrigir erros | % que desbloqueia *Segunda Oportunidade* |

## 3. Como se joga

1. **Entrar / Criar conta** (login e sign up, com escolha de avatar) → **Capa** → **«Como se joga»** (onboarding em 3 passos, com o narrador).
2. Em cada cena: o **narrador** situa a ação, uma personagem fala e é apresentada a **situação**.
3. Escolhe uma opção A/B/C ou **∅ «Nenhuma destas opções»**, se nenhuma te parecer certa.
4. Vês a **consequência** (porquê), uma mensagem de **motivação** e as barras a mudar: 🟢 bom (≥ 70), 🟡 atenção (40–69), 🔴 crítico (< 40).
5. Boas práticas desbloqueiam **insígnias** (modal de recompensa). O **Relatório** mostra a qualquer momento o que estás a melhorar e o que está a falhar.
6. No fim de cada capítulo, se a influência do boss chegar a 0%, derrotas o boss (+30 XP).
7. O **botão do avatar** (canto superior direito) abre as **Definições**: o teu progresso, conselhos personalizados, trocar de avatar, trocar de perfil e terminar sessão (logout).
8. No **final** vês o desfecho, o epílogo, o relatório completo, as insígnias (e como desbloquear as que faltam) e todo o teu percurso. Depois, joga outra vez para descobrir outro final.

## 4. Funcionalidades

- **Contas de jogador (login / sign up)**: cada perfil guarda o seu progresso, insígnias e finais descobertos; vários perfis no mesmo dispositivo.
- **Definições**: progresso (métricas, bosses, insígnias, finais), conselhos com base no progresso, trocar avatar/nome, trocar de perfil, logout e recomeçar.
- **Narrativa ramificada** com 12 nós, 40 opções e uma consequência a longo prazo (esconder a IA no Cap. 4 leva à defesa oral difícil).
- **Opção de recusa** («Nenhuma destas opções») em todas as cenas.
- **Narrador / storytelling**: abertura, narração por cena e epílogo por final.
- **HUD**: 3 métricas com cores de estado, XP, patente (Novato → Mestre Ético) e insígnias.
- **Boss por capítulo** com barra de influência e desafio (objetivo + condição de vitória).
- **10 insígnias** com nome, ícone, critério de desbloqueio e texto descritivo.
- **Relatório de progresso** («Estás a melhorar» / «A melhorar»), com variação por capítulo.
- **Motivação**: mensagens após cada escolha, alerta «Não desistas», desafio para a próxima partida.
- **4 finais**: Mestre Ético, Estudante em Recuperação, **Segunda Oportunidade** (alternativo) e Risco Académico.
- **Responsivo** (PC e telemóvel) e acessível (rótulos ARIA, estados escritos além da cor, `prefers-reduced-motion`).
- **Versão Twine** (SugarCube 2) da narrativa em `narrativa/twine/`.

## 5. Arquitetura

```
 ┌──────────────────────┐     ┌───────────────────────────┐     ┌──────────────────────────┐
 │  src/data/story.json │ ──► │  src/stores/game.js       │ ──► │  App.vue + components/   │
 │  CONTEÚDO            │     │  ESTADO + REGRAS (Pinia)  │     │  INTERFACE (Vue 3)       │
 │  nós, escolhas,      │     │  métricas, contadores,    │     │  capa, onboarding, cena, │
 │  efeitos, insígnias, │     │  flags, insígnias,        │     │  HUD, relatório, modal   │
 │  finais, narrador    │     │  relatório, finais        │     │  de insígnia, final      │
 └──────────────────────┘     └───────────────────────────┘     └──────────────────────────┘
```

**Stack:** Vue 3 (Composition API, `<script setup>`) · Pinia · Vite 5 · CSS puro com tokens · GitHub Actions + GitHub Pages.

### Estado global (Pinia)

| Variável | Tipo | Inicial | Ação |
|---|---|---|---|
| `integridade` | Number 0–100 | 100 | `updateIntegridade(delta)` |
| `tempo` | Number 0–100 | 100 | `updateTempo(delta)` |
| `reputacao` | Number 0–100 | 50 | `updateReputacao(delta)` |
| `bossInfluencia` | Number 0–100 | 100 | `updateBossInfluencia(delta)` |
| `xp` / `nivel` | Number / String | 0 / Novato | `addXp(n)` → `checkLevelUp()` |
| `insignias` | Array\<String> | [] | `unlockBadge(id)`, `avaliarInsignias()` |
| `contadores` | Object | todos a 0 | validacoes, revisoes, declaracoes, partilhas, recusas, correcoes |
| `flags` | Object | {} | consequências a longo prazo (copiou, fonteFalsa, plagio, ocultouIA, culpou) |
| `historico` | Array | [] | percurso de decisões (para o relatório final) |
| *getter* `conselhos` | Array | — | conselhos personalizados (página Definições) |
| `auth.contas` / `auth.utilizador` | Array / Object | localStorage | `registar()`, `entrar()`, `sair()`, `atualizarPerfil()`, `guardarProgresso()` |
| `final` | String | null | `terminar()` |
| *getter* `relatorio` | Object | — | métricas + «a melhorar» + «a falhar» |

Explicação detalhada do JSON: [documentacao/03-storytelling-e-story-json.md](documentacao/03-storytelling-e-story-json.md).

## 6. Instalação e execução

Requisitos: **Node.js 20+** e npm.

```bash
git clone https://github.com/Sbum69/AI-Dilemma.git
cd AI-Dilemma
npm install
npm run dev          # servidor local em http://localhost:5173
```

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento com *hot reload* |
| `npm run build` | Compila o jogo para `docs/jogo/` |
| `npm run build:pages` | Compila o jogo e prepara o site completo em `docs/` |
| `npm run preview` | Pré-visualiza o build |
| `npm run guiao` | Gera o guião narrativo e as tabelas de insígnias/finais a partir do `story.json` |
| `node scripts/validar-story.mjs` | Verifica o `story.json` (destinos, insígnias, opção de recusa em cada nó) |

**Contas (protótipo):** as contas ficam no `localStorage` do browser (`src/stores/auth.js`); a palavra-passe é guardada como hash SHA-256, nunca em texto. Num produto real, isto passaria para um servidor (ex.: Supabase Auth).

**Editar a história:** altera `src/data/story.json` e volta a correr `npm run guiao`. Não é preciso mexer nos componentes Vue.
**Trocar ilustrações:** substitui os ficheiros em `src/assets/art/`, mantendo os nomes.

## 7. Publicação (GitHub Pages)

- O Pages serve a pasta **`docs/`** do ramo `main`: a página de apresentação está em `docs/index.html` e o jogo em `docs/jogo/`.
- Em cada push para `main`, o workflow **Deploy GitHub Pages** (`.github/workflows/deploy.yml`) volta a compilar e atualiza `docs/`.
- Nos ramos `dev`, `feature/*` e em pull requests, o workflow **Verificar build** compila e valida o `story.json`.
- `base: './'` no Vite → caminhos relativos, sem erros de rotas.

Ramos, regras e passos manuais: [documentacao/09-github-e-pages.md](documentacao/09-github-e-pages.md) · [CONTRIBUTING.md](CONTRIBUTING.md).

## 8. Equipa e divisão de tarefas

> ✏️ Substituir pelos nomes, números e usernames do GitHub.

| Elemento | GDD | Desenvolvimento (Vue) | Entregáveis |
|---|---|---|---|
| **Elemento 1** — [Nome / Nº] | Cap. 1–4 (objetivos, comportamentos, personas, ciclos) | Store Pinia (`game.js`): métricas, insígnias, finais | Slides da defesa |
| **Elemento 2** — [Nome / Nº] | Cap. 5–7 (SDT, fluxo, ferramentas, estado Pinia) | HUD (`StatBars`), insígnias (`BadgeIcon`), relatório (`Relatorio`) | Identidade visual (Figma) |
| **Elemento 3** — [Nome / Nº] | Cap. 8–11 (narrativa, árvore, escrita web, JSON) | `story.json`, narrador, Twine | Guião + gravação do vídeo |
| **Elemento 4** — [Nome / Nº] | Cap. 12–13 (playtesting, auto-avaliação) | UI/UX responsiva (`App.vue`, `style.css`), GitHub Pages | Playtesting (relatório SUS) |

Todos: **2 jogadores para playtesting cada um** (8 no total) — ver [protocolo](documentacao/07-playtesting.md).

## 9. Documentação

| Documento | Conteúdo |
|---|---|
| [01 · Identidade visual](documentacao/01-identidade-visual.md) | Paleta (incluindo as cores de estado), tipografia, componentes e ícones das insígnias |
| [02 · Wireframes](documentacao/02-wireframes.md) | Ecrã inicial/onboarding, HUD, cartão de cena, modal de recompensa e resumo final |
| [03 · Storytelling e `story.json`](documentacao/03-storytelling-e-story-json.md) | Premissa, narrador, estrutura do JSON, árvore narrativa, matriz de integração |
| [04 · Guião narrativo](documentacao/04-guiao-narrativo.md) | Todos os textos, opções, efeitos e feedbacks (gerado) |
| [05 · Insígnias, desafios e finais](documentacao/05-insignias-desafios-e-finais.md) | Nomes, critérios, descrições e finais alternativos (gerado) |
| [06 · Guião do vídeo](documentacao/06-guiao-video.md) | Storyboard, narração e caminhos a mostrar |
| [07 · Playtesting](documentacao/07-playtesting.md) | Protocolo, formulário SUS e clareza dos dilemas, matriz de iteração |
| [08 · Slides da defesa oral](documentacao/08-slides-defesa-oral.md) | Estrutura de 9 slides (problema, 6D, árvore, arquitetura) |
| [09 · GitHub e Pages](documentacao/09-github-e-pages.md) | Pastas, ramos, equipa, deploy |
| [10 · Pedidos da professora](documentacao/10-feedback-professora.md) | Onde está implementado cada pedido |
| [Twine](narrativa/twine/README-TWINE.md) | Versão SugarCube da narrativa |

## 10. Calendário de entregas

| Entrega | Data |
|---|---|
| GDD — Parte A (Gamificação / 6D) | 1 nov 2026 |
| GDD — Parte B (Narrativa, JSON, playtesting) | 3 jan 2027 |
| Playtesting em aula | semana 13 |
| Protótipo + GitHub Pages + vídeo | **10 jan 2027** |
| Apresentação / defesa oral (10 min) | **11 jan 2027** |

## 11. Uso de IA

Ver [USO-DE-IA.md](USO-DE-IA.md).
