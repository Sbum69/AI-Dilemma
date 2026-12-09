import { defineStore } from 'pinia'
import story from '../data/story.json'

const clamp = (v) => Math.max(0, Math.min(100, v))

const estadoInicial = () => ({
  xp: 0,
  nivel: 'Novato',
  integridade: 100,
  tempo: 100,
  reputacao: 50,
  bossInfluencia: 100,
  insignias: [],
  noAtual: 'N01',
  // Estado adicional ao GDD: permite consequências a longo prazo (secção 8.5)
  flags: {},
  contadores: { validacoes: 0, revisoes: 0, declaracoes: 0, partilhas: 0 },
  bossesDerrotados: [],
  feedback: null,
  proximo: null,
  final: null
})

export const useGameStore = defineStore('game', {
  state: estadoInicial,
  getters: {
    no: (s) => story.nodes[s.noAtual],
    bossNome() { return story.capitulos[this.no.cap - 1] }
  },
  actions: {
    addXp(n) { this.xp += n; this.checkLevelUp() },
    checkLevelUp() {
      for (const p of story.patentes) if (this.xp >= p.xp) this.nivel = p.nome
    },
    updateIntegridade(d) { this.integridade = clamp(this.integridade + d) },
    updateTempo(d) { this.tempo = clamp(this.tempo + d) },
    updateReputacao(d) { this.reputacao = clamp(this.reputacao + d) },
    updateBossInfluencia(d) { this.bossInfluencia = clamp(this.bossInfluencia + d) },
    unlockBadge(id) { if (!this.insignias.includes(id)) this.insignias.push(id) },

    goToNode(id) {
      this.feedback = null
      this.proximo = null
      if (id === 'FIM') return this.terminar()
      this.noAtual = id
      if (this.no.capStart) this.bossInfluencia = 100 // novo capítulo, novo boss
    },

    choose(escolha) {
      const e = escolha.effects || {}
      this.updateIntegridade(e.integridade || 0)
      this.updateTempo(e.tempo || 0)
      this.updateReputacao(e.reputacao || 0)
      this.updateBossInfluencia(e.boss || 0)
      if (e.xp) this.addXp(e.xp)
      if (e.badge) this.unlockBadge(e.badge)
      if (e.count) this.contadores[e.count]++
      Object.assign(this.flags, e.set)

      let boss = null
      if (this.no.capEnd && this.bossInfluencia <= 0) {
        this.bossesDerrotados.push(this.bossNome)
        this.addXp(30)
        boss = `Derrotaste ${this.bossNome}! +30 XP`
      }

      // next pode ser um id ou uma lista de regras condicionais sobre as flags
      this.proximo = Array.isArray(escolha.next)
        ? escolha.next.find((r) => !r.if || this.flags[r.if]).to
        : escolha.next
      this.feedback = { texto: escolha.why, boss }
    },

    continuar() { this.goToNode(this.proximo) },

    terminar() {
      const bosses = this.bossesDerrotados.length
      if (this.integridade >= 70 && this.reputacao >= 60 && bosses >= 3) this.final = 'Mestre Ético'
      else if (this.integridade >= 40) this.final = 'Estudante em Recuperação'
      else this.final = 'Risco Académico'
    },

    reiniciar() { this.$reset() }
  }
})
