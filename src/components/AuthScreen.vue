<script setup>
// Ecrãs de Entrar (login) e Criar conta (sign up)
import { ref, computed } from 'vue'
import { useAuthStore, AVATARES } from '../stores/auth'
import Portrait from './Portrait.vue'
import { cover } from '../art'

const props = defineProps({ modoInicial: { type: String, default: 'entrar' } })
const emit = defineEmits(['entrou'])
const auth = useAuthStore()
const modo = ref(auth.contas.length || props.modoInicial === 'registar' ? props.modoInicial : 'registar')
const nome = ref('')
const email = ref('')
const password = ref('')
const confirmar = ref('')
const avatar = ref('tu')
const erro = ref('')
const aCarregar = ref(false)
const who = (id) => (id === 'tu' ? 'player' : id)
const perfis = computed(() => auth.contas)

const trocarModo = (m) => { modo.value = m; erro.value = ''; password.value = ''; confirmar.value = '' }
const escolherPerfil = (c) => { email.value = c.email; password.value = ''; modo.value = 'entrar'; erro.value = '' }

async function submeter() {
  erro.value = ''
  aCarregar.value = true
  try {
    if (modo.value === 'registar') {
      if (password.value !== confirmar.value) throw new Error('As palavras-passe não coincidem.')
      await auth.registar({ nome: nome.value, email: email.value, password: password.value, avatar: avatar.value })
      emit('entrou', 'novo')
    } else {
      await auth.entrar(email.value, password.value)
      emit('entrou', 'existente')
    }
  } catch (e) {
    erro.value = e.message
  } finally {
    aCarregar.value = false
  }
}
</script>

<template>
  <section class="auth">
    <div class="auth-art">
      <img :src="cover" alt="Capa do jogo" />
      <div class="auth-art-text">
        <p class="eyebrow"><span></span> ACADEMIC INTEGRITY · THE AI DILEMMA</p>
        <h1>O teu futuro <em>não se gera</em> com um clique.</h1>
        <p>Cria o teu perfil para guardares o progresso, as insígnias e os finais que já descobriste.</p>
      </div>
    </div>

    <div class="auth-card">
      <div class="auth-tabs" role="tablist">
        <button role="tab" :aria-selected="modo === 'entrar'" :class="{ ativo: modo === 'entrar' }" @click="trocarModo('entrar')">Entrar</button>
        <button role="tab" :aria-selected="modo === 'registar'" :class="{ ativo: modo === 'registar' }" @click="trocarModo('registar')">Criar conta</button>
      </div>

      <h2>{{ modo === 'entrar' ? 'Bem-vindo de volta' : 'Cria o teu perfil' }}</h2>
      <p class="auth-sub">{{ modo === 'entrar' ? 'Entra para continuares a tua jornada.' : 'Leva menos de um minuto. Os dados ficam só neste dispositivo.' }}</p>

      <div v-if="modo === 'entrar' && perfis.length" class="auth-perfis">
        <span class="kicker">PERFIS NESTE DISPOSITIVO</span>
        <div class="auth-perfis-lista">
          <button v-for="c in perfis" :key="c.id" class="perfil-chip" :class="{ ativo: email === c.email }" @click="escolherPerfil(c)">
            <Portrait :who="who(c.avatar)" face /><span><b>{{ c.nome }}</b>{{ c.email }}</span>
          </button>
        </div>
      </div>

      <form class="auth-form" @submit.prevent="submeter">
        <label v-if="modo === 'registar'">Nome
          <input v-model="nome" type="text" autocomplete="name" placeholder="Como te chamas?" required />
        </label>
        <label>Email
          <input v-model="email" type="email" autocomplete="email" placeholder="nome@exemplo.pt" required />
        </label>
        <label>Palavra-passe
          <input v-model="password" type="password" :autocomplete="modo === 'entrar' ? 'current-password' : 'new-password'" placeholder="mínimo 6 caracteres" required />
        </label>
        <label v-if="modo === 'registar'">Confirmar palavra-passe
          <input v-model="confirmar" type="password" autocomplete="new-password" required />
        </label>

        <fieldset v-if="modo === 'registar'" class="avatar-picker">
          <legend>Escolhe o teu avatar</legend>
          <button v-for="a in AVATARES" :key="a.id" type="button" class="avatar-op" :class="{ ativo: avatar === a.id }" :aria-pressed="avatar === a.id" @click="avatar = a.id">
            <Portrait :who="who(a.id)" face /><span>{{ a.nome }}</span>
          </button>
        </fieldset>

        <p v-if="erro" class="auth-erro" role="alert">{{ erro }}</p>
        <button class="btn primary big auth-submit" type="submit" :disabled="aCarregar">
          {{ modo === 'entrar' ? 'Entrar' : 'Criar conta e começar' }} <span aria-hidden="true">→</span>
        </button>
      </form>

      <p class="auth-switch">
        <template v-if="modo === 'entrar'">Ainda não tens perfil? <button class="link-btn" @click="trocarModo('registar')">Criar conta</button></template>
        <template v-else>Já tens perfil? <button class="link-btn" @click="trocarModo('entrar')">Entrar</button></template>
      </p>
      <p class="auth-nota">Protótipo académico: as contas são guardadas apenas no armazenamento local deste browser (a palavra-passe é guardada cifrada com hash).</p>
    </div>
  </section>
</template>
