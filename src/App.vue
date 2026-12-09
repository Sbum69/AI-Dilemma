<script setup>
import { computed, ref, watch } from 'vue'
import { useGameStore, estadoBoss } from './stores/game'
import { useAuthStore } from './stores/auth'
import AuthScreen from './components/AuthScreen.vue'
import Definicoes from './components/Definicoes.vue'
import story from './data/story.json'
import StatBars from './components/StatBars.vue'
import Portrait from './components/Portrait.vue'
import BadgeIcon from './components/BadgeIcon.vue'
import Relatorio from './components/Relatorio.vue'
import Modal from './components/Modal.vue'
import { cover, orb, names } from './art'

const g = useGameStore()
const auth = useAuthStore()
const ecra = ref('capa') // capa | onboarding | jogo | definicoes
const ecraAnterior = ref('capa')
const modoAuth = ref('entrar')

const passoOnboarding = ref(0)
const verRelatorio = ref(false)
const mood = ref('neutral') // neutral | good | bad — reação das personagens à última decisão
// ---- Contas: cada perfil tem o seu próprio progresso guardado
let aCarregar = false
const carregarProgresso = () => {
  aCarregar = true
  const p = auth.utilizador?.progresso ? JSON.parse(JSON.stringify(auth.utilizador.progresso)) : null
  g.$reset()
  if (p) g.$patch({ ...p, novasInsignias: [] })
  aCarregar = false
  mood.value = 'neutral'
  ecra.value = 'capa'
}
// Ao entrar (login ou conta nova) carrega o progresso desse perfil; um perfil novo vê o onboarding
watch(() => auth.sessaoId, (id) => {
  if (!id) return
  const novo = !auth.utilizador?.progresso
  carregarProgresso()
  if (novo) ecra.value = 'onboarding'
})
if (auth.autenticado) carregarProgresso()
g.$subscribe((_m, estado) => { if (auth.autenticado && !aCarregar) auth.guardarProgresso(estado) }, { flush: 'sync' })
watch(() => g.final, (f) => { if (f && !aCarregar) auth.registarFinal(f) }, { flush: 'sync' })

const userWho = computed(() => (auth.utilizador?.avatar === 'tu' ? 'player' : auth.utilizador?.avatar || 'player'))
const abrirDefinicoes = () => { if (ecra.value !== 'definicoes') ecraAnterior.value = ecra.value === 'onboarding' ? 'capa' : ecra.value; ecra.value = 'definicoes'; verRelatorio.value = false; window.scrollTo({ top: 0 }) }
const fecharDefinicoes = () => { ecra.value = ecraAnterior.value }
const terminarSessao = (modo = 'entrar') => { verRelatorio.value = false; auth.sair(); aCarregar = true; g.$reset(); aCarregar = false; modoAuth.value = modo; ecra.value = 'capa' }
const recomecarHistoria = () => { g.reiniciar(); mood.value = 'neutral'; ecra.value = 'capa' }
const temJogoEmCurso = computed(() => g.historico.length > 0 && !g.final)

const reiniciar = () => {
  g.reiniciar()
  mood.value = 'neutral'
  passoOnboarding.value = 0
  ecra.value = 'capa'
}
const comecar = () => { ecra.value = 'jogo' }
const escolher = (c) => {
  const e = c.effects || {}
  const score = (e.integridade || 0) + (e.reputacao || 0) - (e.boss || 0)
  mood.value = score > 0 ? 'good' : score < 0 ? 'bad' : 'neutral'
  g.choose(c)
}
const continuar = () => {
  mood.value = 'neutral'
  g.continuar()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// Ícones de linha para cada boss (conceitos, não monstros)
const bosses = [
  { icon: 'clock', title: 'A Pressa', subtitle: 'O inimigo dos prazos impossíveis', detail: 'Tenta convencer-te de que entregar depressa é mais importante do que pensar.' },
  { icon: 'quote', title: 'A Alucinação', subtitle: 'A especialista em fontes inventadas', detail: 'Veste informações falsas com uma aparência convincente. Confirma sempre as referências.' },
  { icon: 'copy', title: 'O Plágio Disfarçado', subtitle: 'O mestre das palavras emprestadas', detail: 'Esconde cópias atrás de pequenas alterações. Compreender e citar é essencial.' },
  { icon: 'eye', title: 'A Opacidade', subtitle: 'A sombra da falta de transparência', detail: 'Quer que escondas como usaste a IA. A honestidade protege a tua reputação.' }
]
const boss = computed(() => bosses[(g.no?.cap || 1) - 1] || bosses[0])

// Quem fala em cada nó
const SPEAKERS = {
  N01: 'miguel', N02A: 'helena', N02B: 'miguel',
  N03: 'ia', N04A: 'player', N04B: 'player',
  N05: 'miguel', N06A: 'player', N06B: 'helena',
  N07: 'player', N08A: 'helena', N08B: 'helena'
}
const QUOTES = {
  miguel: '“Tenho uma ideia que te pode poupar algum tempo…”',
  helena: '“Quero perceber o raciocínio por trás do teu trabalho.”',
  ia: '“Aqui tens uma referência perfeita. Podes confiar em mim.”',
  player: '“Preciso de pensar bem no próximo passo.”'
}
const speaker = computed(() => SPEAKERS[g.noAtual] || 'player')
const speakerInfo = computed(() => names[speaker.value])
const expression = computed(() => (g.feedback && mood.value === 'good' ? 'happy' : 'neutral'))
const playerExpression = computed(() => (g.feedback && mood.value === 'good' ? 'happy' : 'neutral'))
const capProgress = computed(() => Math.round(((g.no?.cap || 1) / 4) * 100))
const place = computed(() => ['BIBLIOTECA', 'SALA DE ESTUDO', 'LABORATÓRIO', 'GABINETE'][(g.no?.cap || 1) - 1])
const finalInfo = computed(() => story.finais[g.final] || {})
const endingMood = computed(() => (finalInfo.value.tipo === 'bom' ? 'happy' : 'neutral'))
const insigniaAtual = computed(() => (g.novasInsignias.length ? { id: g.novasInsignias[0], ...story.insignias[g.novasInsignias[0]] } : null))
const letra = (c, i) => (c.recusa ? '∅' : String.fromCharCode(65 + i))
</script>

<template>
  <main class="game-shell">
    <header class="topbar">
      <a class="brand" href="#top" aria-label="Academic Integrity, início" @click.prevent="auth.autenticado && (ecra = 'capa')">
        <img class="brand-mark" :src="orb" alt="" />
        <span>ACADEMIC <b>INTEGRITY</b><small>THE AI DILEMMA</small></span>
      </a>
      <div class="top-right">
        <div class="top-meta">
          <span class="live-dot"></span>
          <span class="top-label">A TUA JORNADA</span>
          <span class="top-divider">•</span>
          <span>CAPÍTULO {{ ecra === 'jogo' && !g.final ? g.no.cap : '—' }}/4</span>
        </div>
        <button v-if="auth.autenticado" class="user-btn" :class="{ ativo: ecra === 'definicoes' }" :aria-label="'Definições de ' + auth.utilizador.nome" @click="abrirDefinicoes">
          <Portrait :who="userWho" face />
          <span class="user-nome">{{ auth.utilizador.nome }}</span>
          <span class="user-gear" aria-hidden="true">⚙</span>
        </button>
      </div>
    </header>

    <!-- LOGIN / CRIAR CONTA -->
    <AuthScreen v-if="!auth.autenticado" :key="modoAuth + auth.contas.length" :modo-inicial="modoAuth" />

    <!-- DEFINIÇÕES -->
    <Definicoes v-else-if="ecra === 'definicoes'" @voltar="fecharDefinicoes" @trocar-perfil="terminarSessao('entrar')" @sair="terminarSessao('entrar')" @recomecar="recomecarHistoria" />

    <!-- CAPA / INÍCIO -->
    <section v-else-if="ecra !== 'jogo'" class="intro" id="top">
      <div class="cover-frame">
        <img :src="cover" width="1344" height="756" alt="Capa do jogo: um estudante entre o Miguel e a Professora Helena, e uma IA sorridente a oferecer atalhos" />
      </div>
      <div class="intro-card">
        <div class="intro-main">
          <p class="eyebrow"><span></span> UMA HISTÓRIA SOBRE ÉTICA E INTELIGÊNCIA ARTIFICIAL</p>
          <h1>O teu futuro <em>não se gera</em> com um clique.</h1>
          <p class="intro-lead">{{ story.intro }}</p>
          <div class="intro-actions">
            <template v-if="temJogoEmCurso">
              <button class="btn primary big" @click="ecra = 'jogo'">Continuar — capítulo {{ g.no.cap }} <span aria-hidden="true">→</span></button>
              <button class="btn ghost" @click="recomecarHistoria(); ecra = 'onboarding'">Recomeçar</button>
            </template>
            <button v-else class="btn primary big" @click="g.final && g.reiniciar(); ecra = 'onboarding'">{{ auth.utilizador ? 'Começar a história, ' + auth.utilizador.nome.split(' ')[0] : 'Começar a história' }} <span aria-hidden="true">→</span></button>
            <span class="play-note">4 capítulos <i>·</i> escolhas com consequências <i>·</i> 4 finais</span>
          </div>
        </div>
        <ul class="cast" aria-label="Personagens">
          <li class="cast-title">AS PERSONAGENS</li>
          <li><Portrait who="player" face /><span><b>Tu</b>Estudante universitário</span></li>
          <li><Portrait who="miguel" face /><span><b>Miguel</b>Colega apressado</span></li>
          <li><Portrait who="helena" face /><span><b>Prof.ª Helena</b>Docente exigente, mas justa</span></li>
        </ul>
      </div>
    </section>

    <!-- ONBOARDING -->
    <Modal v-if="auth.autenticado && ecra === 'onboarding'" kicker="ANTES DE COMEÇAR" titulo="Como se joga" @fechar="ecra = 'capa'">
      <p class="narrator-line onboarding-narr"><b>NARRADOR</b> {{ story.narradorIntro }}</p>
      <div class="onboarding-steps">
        <div v-for="(p, i) in story.onboarding" :key="p.titulo" class="ob-step" :class="{ ativo: i === passoOnboarding }" @click="passoOnboarding = i">
          <span class="ob-num">{{ i + 1 }}</span>
          <div><b>{{ p.titulo }}</b><p>{{ p.texto }}</p></div>
        </div>
      </div>
      <div class="modal-actions">
        <button v-if="passoOnboarding < story.onboarding.length - 1" class="btn ghost" @click="comecar">Saltar</button>
        <button v-if="passoOnboarding < story.onboarding.length - 1" class="btn primary" @click="passoOnboarding++">Seguinte →</button>
        <button v-else class="btn primary" @click="comecar">Entendi, vamos a isso →</button>
      </div>
    </Modal>

    <!-- FINAL -->
    <section v-if="auth.autenticado && ecra === 'jogo' && g.final" class="ending" :class="'final-' + finalInfo.tipo">
      <div class="ending-art">
        <Portrait who="player" :mood="endingMood" />
        <Portrait class="ending-chip" who="helena" :mood="endingMood" face />
      </div>
      <p class="eyebrow center">FIM DA TUA JORNADA <i>·</i> {{ finalInfo.tipo === 'alternativo' ? 'FINAL ALTERNATIVO' : 'FINAL' }}</p>
      <h1>{{ g.final }}</h1>
      <p class="ending-text">{{ finalInfo.texto }}</p>
      <p class="narrator-line ending-narr"><b>NARRADOR</b> {{ finalInfo.epilogo }}</p>
      <div class="final-stats">
        <div><strong>{{ g.xp }}</strong><span>XP · {{ g.nivel }}</span></div>
        <div><strong>{{ g.integridade }}</strong><span>INTEGRIDADE</span></div>
        <div><strong>{{ g.reputacao }}</strong><span>REPUTAÇÃO</span></div>
        <div><strong>{{ g.bossesDerrotados.length }}/4</strong><span>BOSSES VENCIDOS</span></div>
      </div>

      <div class="final-block">
        <h2>O teu relatório</h2>
        <Relatorio compacto />
      </div>

      <div class="final-block">
        <h2>Insígnias <small>{{ g.insignias.length }}/{{ Object.keys(story.insignias).length }}</small></h2>
        <div class="badge-grid">
          <div v-for="(b, id) in story.insignias" :key="id" class="badge-cell" :class="{ off: !g.insignias.includes(id) }">
            <BadgeIcon :id="id" :size="44" :locked="!g.insignias.includes(id)" />
            <div><b>{{ b.nome }}</b><span>{{ g.insignias.includes(id) ? b.descricao : 'Como desbloquear: ' + b.criterio }}</span></div>
          </div>
        </div>
      </div>

      <div class="final-block percurso">
        <h2>O teu percurso</h2>
        <ol><li v-for="h in g.historico" :key="h.no" :class="'tom-' + h.tom"><span>Cap. {{ h.cap }} · {{ h.titulo }}</span>{{ h.escolha }}</li></ol>
      </div>

      <div class="motivacao-final">
        <b>{{ finalInfo.motivacao }}</b>
        <span v-if="g.proximaInsignia">Desafio para a próxima partida: desbloqueia «{{ g.proximaInsignia.nome }}» — {{ g.proximaInsignia.criterio }}</span>
      </div>
      <button class="btn primary big" @click="reiniciar">↻ Jogar novamente e explorar outro caminho</button>
    </section>

    <!-- JOGO -->
    <template v-else-if="auth.autenticado && ecra === 'jogo'">
      <div class="chapter-heading">
        <div>
          <p class="eyebrow"><span></span> CAPÍTULO 0{{ g.no.cap }} <i>·</i> {{ story.capitulos[g.no.cap - 1] }}</p>
          <h1>{{ g.no.title }}</h1>
        </div>
        <div class="chapter-count"><b>0{{ g.no.cap }}</b><span>/ 04</span></div>
      </div>
      <div class="chapter-progress" role="progressbar" aria-label="Progresso da história" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="capProgress"><span :style="{ width: capProgress + '%' }"></span></div>
      <StatBars @relatorio="verRelatorio = true" />

      <div v-if="g.alertaCritico && !g.feedback" class="alerta-critico" role="status">
        <b>Não desistas.</b> {{ story.motivacao.critico }} <button class="link-btn" @click="verRelatorio = true">Ver o que está a falhar →</button>
      </div>

      <div class="play-layout">
        <aside class="scene-panel" :class="'chapter-' + g.no.cap">
          <div class="scene-top"><span>CAPÍTULO 0{{ g.no.cap }}</span><span>{{ place }}</span></div>

          <figure class="stage" :class="{ 'is-ia': speaker === 'ia' }">
            <div class="stage-frame">
              <Portrait :key="speaker + expression" :who="speaker" :mood="expression" />
            </div>
            <Portrait v-if="speaker !== 'player'" class="stage-chip" who="player" :mood="playerExpression" face />
            <figcaption><b>{{ speakerInfo.name }}</b><span>{{ speakerInfo.role }}</span></figcaption>
          </figure>

          <div class="boss-card">
            <div class="boss-head">
              <span class="boss-icon" aria-hidden="true">
                <svg v-if="boss.icon === 'clock'" viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 3h6"/></svg>
                <svg v-else-if="boss.icon === 'quote'" viewBox="0 0 24 24"><path d="M5 17c0-4 1-7 4-9M13 17c0-4 1-7 4-9M5 17h4v-4H5zM13 17h4v-4h-4z"/></svg>
                <svg v-else-if="boss.icon === 'copy'" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>
                <svg v-else viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 6.1A9.8 9.8 0 0 1 12 6c5 0 8.5 4 9.5 6a14 14 0 0 1-2.6 3.3M6.6 7.7A14 14 0 0 0 2.5 12C3.5 14 7 18 12 18c1.4 0 2.6-.3 3.7-.8"/><path d="M9.9 10a3 3 0 0 0 4.1 4.1"/></svg>
              </span>
              <div>
                <span class="kicker">BOSS DO CAPÍTULO</span>
                <h2>{{ boss.title }}</h2>
              </div>
              <span class="boss-status" :class="{ defeated: g.bossInfluencia <= 0 }">{{ g.bossInfluencia <= 0 ? 'DERROTADO' : 'ATIVO' }}</span>
            </div>
            <p class="boss-detail">{{ boss.detail }}</p>
            <p class="boss-goal"><b>Desafio:</b> {{ g.desafio.objetivo }} <span>Vitória: {{ g.desafio.vitoria }}</span></p>
            <div class="boss-meter">
              <div class="boss-meter-head"><span>Influência da IA irresponsável</span><b>{{ g.bossInfluencia }}%</b></div>
              <div class="bar boss-bar" role="meter" aria-label="Influência da IA irresponsável" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="g.bossInfluencia"><i :class="'st-' + estadoBoss(g.bossInfluencia)" :style="{ width: g.bossInfluencia + '%' }"></i></div>
            </div>
          </div>
        </aside>

        <section class="story-panel">
          <div class="story-top"><span class="chapter-tag">CAPÍTULO 0{{ g.no.cap }}</span><span class="story-location">● {{ place }}</span></div>
          <p v-if="g.no.narracao" class="narrator-line"><b>NARRADOR</b> {{ g.no.narracao }}</p>
          <div class="speaker-row">
            <Portrait class="speaker-face" :who="speaker" :mood="expression" face />
            <div>
              <span class="speaker-label">{{ speakerInfo.name }} <span>·</span> {{ speakerInfo.role }}</span>
              <p class="speaker-quote">{{ QUOTES[speaker] }}</p>
            </div>
          </div>
          <div class="story-copy"><p class="scene-label">A SITUAÇÃO</p><p class="narrative-text">{{ g.no.text }}</p></div>

          <div v-if="!g.feedback" class="choices-wrap">
            <div class="choice-heading"><span>QUAL É A TUA DECISÃO?</span><small>ESCOLHE COM ATENÇÃO</small></div>
            <div class="choices">
              <button v-for="(c, i) in g.no.choices" :key="c.label" class="choice-btn" :class="{ 'choice-refuse': c.recusa }" @click="escolher(c)">
                <span class="choice-letter">{{ letra(c, i) }}</span><span>{{ c.label }}</span><b aria-hidden="true">→</b>
              </button>
            </div>
          </div>
          <div v-else class="feedback" :class="mood" role="status">
            <Portrait class="feedback-face" who="player" :mood="mood === 'good' ? 'happy' : 'neutral'" face />
            <div>
              <span class="scene-label">CONSEQUÊNCIA DA TUA ESCOLHA</span>
              <p>{{ g.feedback.texto }}</p>
              <p v-if="g.feedback.boss" class="boss-down">{{ g.feedback.boss }}</p>
              <p class="motivacao-line">{{ g.feedback.motivacao }}</p>
            </div>
            <button class="btn primary continue-btn" @click="continuar">Continuar a história <span aria-hidden="true">→</span></button>
          </div>
          <div class="story-foot"><span>AS TUAS ESCOLHAS MOLDAM O TEU PERCURSO</span><button class="link-btn" @click="verRelatorio = true">RELATÓRIO</button></div>
        </section>
      </div>
    </template>

    <!-- RELATÓRIO -->
    <Modal v-if="verRelatorio" largo kicker="RELATÓRIO DE PROGRESSO" titulo="Como estás a jogar" @fechar="verRelatorio = false">
      <Relatorio />
      <div class="modal-actions"><button class="btn primary" @click="verRelatorio = false">Voltar à história</button></div>
    </Modal>

    <!-- RECOMPENSA / INSÍGNIA -->
    <Modal v-if="auth.autenticado && ecra === 'jogo' && insigniaAtual && !verRelatorio" kicker="NOVA INSÍGNIA DESBLOQUEADA" @fechar="g.fecharInsignia()">
      <div class="reward">
        <div class="reward-icon"><BadgeIcon :id="insigniaAtual.id" :size="96" /></div>
        <h2 class="modal-title">{{ insigniaAtual.nome }}</h2>
        <p class="reward-desc">{{ insigniaAtual.descricao }}</p>
        <p class="reward-crit"><b>Critério:</b> {{ insigniaAtual.criterio }}</p>
        <p class="reward-count">{{ g.insignias.length }} de {{ Object.keys(story.insignias).length }} insígnias</p>
        <button class="btn primary" @click="g.fecharInsignia()">Guardar na coleção</button>
      </div>
    </Modal>

    <footer class="site-footer"><span>ACADEMIC INTEGRITY: THE AI DILEMMA</span><span>UMA EXPERIÊNCIA DE GAMIFICAÇÃO ACADÉMICA</span></footer>
  </main>
</template>
