import { defineStore } from 'pinia'

// Contas locais (protótipo): guardadas no localStorage deste browser.
// A palavra-passe nunca é guardada em texto: guarda-se um hash SHA-256 com o email como "sal".
// Num produto real isto seria feito num servidor (ex.: Supabase Auth).
const CHAVE_CONTAS = 'ai-dilemma:contas'
const CHAVE_SESSAO = 'ai-dilemma:sessao'

export const AVATARES = [
  { id: 'tu', nome: 'Estudante' },
  { id: 'miguel', nome: 'Miguel' },
  { id: 'helena', nome: 'Prof.ª Helena' },
  { id: 'ia', nome: 'Assistente de IA' }
]

const ler = (k, def) => {
  try { return JSON.parse(localStorage.getItem(k)) ?? def } catch { return def }
}
const gravar = (k, v) => {
  try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* armazenamento indisponível */ }
}

async function hash(email, password) {
  const dados = new TextEncoder().encode(`${email.toLowerCase()}::${password}`)
  if (globalThis.crypto?.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', dados)
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
  }
  // alternativa simples se o browser não tiver Web Crypto (ex.: http sem https)
  let h = 0
  for (const b of dados) h = (h * 31 + b) >>> 0
  return 'h' + h.toString(16)
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    contas: ler(CHAVE_CONTAS, []),
    sessaoId: ler(CHAVE_SESSAO, null)
  }),
  getters: {
    utilizador: (s) => s.contas.find((c) => c.id === s.sessaoId) || null,
    autenticado() { return !!this.utilizador }
  },
  actions: {
    _guardar() { gravar(CHAVE_CONTAS, this.contas); gravar(CHAVE_SESSAO, this.sessaoId) },

    async registar({ nome, email, password, avatar }) {
      email = email.trim().toLowerCase()
      nome = nome.trim()
      if (nome.length < 2) throw new Error('Escreve um nome com pelo menos 2 letras.')
      if (!/^\S+@\S+\.\S+$/.test(email)) throw new Error('Esse email não parece válido.')
      if (password.length < 6) throw new Error('A palavra-passe precisa de pelo menos 6 caracteres.')
      if (this.contas.some((c) => c.email === email)) throw new Error('Já existe um perfil com esse email neste dispositivo.')
      const conta = {
        id: (globalThis.crypto?.randomUUID?.() || String(Date.now())),
        nome, email, avatar: avatar || 'tu',
        hash: await hash(email, password),
        criadoEm: new Date().toISOString(),
        progresso: null,
        finais: {},
        partidas: 0
      }
      this.contas.push(conta)
      this.sessaoId = conta.id
      this._guardar()
      return conta
    },

    async entrar(email, password) {
      email = email.trim().toLowerCase()
      const conta = this.contas.find((c) => c.email === email)
      if (!conta || conta.hash !== (await hash(email, password))) throw new Error('Email ou palavra-passe incorretos.')
      this.sessaoId = conta.id
      this._guardar()
      return conta
    },

    sair() { this.sessaoId = null; this._guardar() },

    atualizarPerfil(dados) {
      const u = this.utilizador
      if (!u) return
      if (dados.nome !== undefined) {
        const n = dados.nome.trim()
        if (n.length < 2) throw new Error('Escreve um nome com pelo menos 2 letras.')
        u.nome = n
      }
      if (dados.avatar) u.avatar = dados.avatar
      this._guardar()
    },

    guardarProgresso(estado) {
      const u = this.utilizador
      if (!u) return
      u.progresso = JSON.parse(JSON.stringify(estado))
      this._guardar()
    },

    registarFinal(nome) {
      const u = this.utilizador
      if (!u) return
      u.finais[nome] = (u.finais[nome] || 0) + 1
      u.partidas = (u.partidas || 0) + 1
      this._guardar()
    }
  }
})
