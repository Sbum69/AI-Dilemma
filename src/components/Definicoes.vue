<script setup>
// Página de Definições: perfil, avatar, progresso, conselhos, trocar de perfil e terminar sessão
import { ref, computed } from 'vue'
import { useAuthStore, AVATARES } from '../stores/auth'
import { useGameStore, estadoDe } from '../stores/game'
import story from '../data/story.json'
import Portrait from './Portrait.vue'
import BadgeIcon from './BadgeIcon.vue'
import Relatorio from './Relatorio.vue'

const emit = defineEmits(['voltar', 'trocar-perfil', 'sair', 'recomecar'])
const auth = useAuthStore()
const g = useGameStore()
const u = computed(() => auth.utilizador)
const who = (id) => (id === 'tu' ? 'player' : id)
const nome = ref(u.value?.nome || '')
const editarNome = ref(false)
const msg = ref('')
const erro = ref('')

const guardarNome = () => {
  erro.value = ''
  try { auth.atualizarPerfil({ nome: nome.value }); editarNome.value = false; msg.value = 'Nome atualizado.' } catch (e) { erro.value = e.message }
}
const mudarAvatar = (id) => { auth.atualizarPerfil({ avatar: id }); msg.value = 'Avatar atualizado.' }

const ESTADO = { bom: 'Bom', atencao: 'Atenção', critico: 'Crítico' }
const metricas = computed(() => [
  { nome: 'Integridade', v: g.integridade }, { nome: 'Tempo', v: g.tempo }, { nome: 'Reputação', v: g.reputacao }
].map((m) => ({ ...m, estado: estadoDe(m.v) })))
const capitulo = computed(() => (g.final ? 'História concluída' : g.historico.length ? `Capítulo ${g.no.cap} de 4 — ${story.capitulos[g.no.cap - 1]}` : 'Ainda não começaste'))
const totalInsignias = Object.keys(story.insignias).length
const finais = computed(() => Object.entries(story.finais).map(([nome, f]) => ({ nome, tipo: f.tipo, vezes: u.value?.finais?.[nome] || 0 })))
const membroDesde = computed(() => (u.value ? new Date(u.value.criadoEm).toLocaleDateString('pt-PT', { day: 'numeric', month: 'long', year: 'numeric' }) : ''))
</script>

<template>
  <section v-if="u" class="definicoes">
    <div class="def-head">
      <div>
        <p class="eyebrow"><span></span> DEFINIÇÕES</p>
        <h1>O teu perfil e progresso</h1>
      </div>
      <button class="btn ghost" @click="emit('voltar')">← Voltar à história</button>
    </div>

    <div class="def-grid">
      <!-- PERFIL -->
      <aside class="def-card def-perfil">
        <Portrait class="def-avatar" :who="who(u.avatar)" face />
        <template v-if="!editarNome">
          <h2>{{ u.nome }}</h2>
          <button class="link-btn" @click="editarNome = true; nome = u.nome">Editar nome</button>
        </template>
        <form v-else class="def-nome" @submit.prevent="guardarNome">
          <input v-model="nome" aria-label="Nome" />
          <button class="btn primary" type="submit">Guardar</button>
        </form>
        <p class="def-meta">{{ u.email }}<br />Membro desde {{ membroDesde }}</p>
        <p class="def-nivel">✧ {{ g.nivel }} · {{ g.xp }} XP</p>

        <div class="def-bloco">
          <span class="kicker">TROCAR DE AVATAR</span>
          <div class="def-avatares">
            <button v-for="a in AVATARES" :key="a.id" class="avatar-op" :class="{ ativo: u.avatar === a.id }" :aria-pressed="u.avatar === a.id" :title="a.nome" @click="mudarAvatar(a.id)">
              <Portrait :who="who(a.id)" face /><span>{{ a.nome }}</span>
            </button>
          </div>
        </div>
        <p v-if="msg" class="def-ok" role="status">{{ msg }}</p>
        <p v-if="erro" class="auth-erro" role="alert">{{ erro }}</p>

        <div class="def-acoes">
          <button class="btn primary" @click="emit('trocar-perfil')">⇄ Trocar de perfil</button>
          <button class="btn ghost" @click="emit('sair')">Terminar sessão (logout)</button>
          <button class="link-btn def-perigo" @click="emit('recomecar')">Recomeçar a história do zero</button>
        </div>
      </aside>

      <div class="def-main">
        <!-- PROGRESSO -->
        <section class="def-card">
          <div class="def-card-head"><h2>O teu progresso</h2><span class="kicker">{{ capitulo }}</span></div>
          <div class="def-metricas">
            <div v-for="m in metricas" :key="m.nome" class="stat-item">
              <div class="stat-head"><span>{{ m.nome }}</span><b>{{ m.v }}<small>/100</small></b></div>
              <div class="bar"><i :class="'st-' + m.estado" :style="{ width: m.v + '%' }"></i></div>
              <span class="stat-state" :class="'st-' + m.estado"><i></i>{{ ESTADO[m.estado] }}</span>
            </div>
          </div>
          <div class="def-numeros">
            <div><strong>{{ g.bossesDerrotados.length }}/4</strong><span>BOSSES VENCIDOS</span></div>
            <div><strong>{{ g.insignias.length }}/{{ totalInsignias }}</strong><span>INSÍGNIAS</span></div>
            <div><strong>{{ g.historico.length }}</strong><span>DECISÕES</span></div>
            <div><strong>{{ u.partidas || 0 }}</strong><span>PARTIDAS TERMINADAS</span></div>
          </div>
          <span class="kicker">INSÍGNIAS</span>
          <div class="def-insignias">
            <BadgeIcon v-for="(b, id) in story.insignias" :key="id" :id="id" :size="40" :locked="!g.insignias.includes(id)" :title="b.nome + (g.insignias.includes(id) ? '' : ' — ' + b.criterio)" />
          </div>
          <span class="kicker">FINAIS DESCOBERTOS</span>
          <div class="def-finais">
            <span v-for="f in finais" :key="f.nome" class="def-final" :class="{ off: !f.vezes, ['final-' + f.tipo]: true }">{{ f.vezes ? '✓' : '?' }} {{ f.vezes ? f.nome : 'Final por descobrir' }}<small v-if="f.vezes"> ×{{ f.vezes }}</small></span>
          </div>
        </section>

        <!-- CONSELHOS -->
        <section class="def-card">
          <div class="def-card-head"><h2>Conselhos para ti</h2><span class="kicker">COM BASE NO TEU PROGRESSO</span></div>
          <ul class="def-conselhos">
            <li v-for="c in g.conselhos" :key="c.texto" :class="'c-' + c.tipo">{{ c.texto }}</li>
          </ul>
          <p v-if="g.proximaInsignia" class="def-proxima"><b>Próximo objetivo:</b> «{{ g.proximaInsignia.nome }}» — {{ g.proximaInsignia.criterio }}</p>
        </section>

        <!-- RELATÓRIO -->
        <section class="def-card">
          <div class="def-card-head"><h2>Relatório detalhado</h2></div>
          <Relatorio compacto />
        </section>
      </div>
    </div>
  </section>
</template>
