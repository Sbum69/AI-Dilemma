import { defineStore } from 'pinia'
import story from '../data/story.json'

const clamp = (v) => Math.max(0, Math.min(100, v))
const METRICAS = ['integridade', 'tempo', 'reputacao']

// Estado de uma métrica: verde (bom), amarelo (atenção) ou vermelho (crítico)
export const estadoDe = (v) => (v >= 70 ? 'bom' : v >= 40 ? 'atencao' : 'critico')
// Na influência do boss a leitura é inversa: quanto mais alta, pior para o jogador
export const estadoBoss = (v) => (v >= 70 ? 'critico' : v >= 40 ? 'atencao' : 'bom')

const FLAGS_NEGATIVAS = {
  copiou: 'Copiaste um texto gerado por IA sem o validar (Capítulo 1).',
  culpou: 'Culpaste um colega por um erro que era teu (Capítulo 1).',
  fonteFalsa: 'Usaste uma citação que não existe (Capítulo 2).',
  plagio: 'Entregaste um parágrafo reescrito por IA como se fosse teu (Capítulo 3).',
  ocultouIA: 'Não declaraste o uso de IA no formulário de entrega (Capítulo 4).'
}

const MENSAGENS = {
  integridade: {
    bom: 'Estás a validar o que usas e a assumir o que entregas.',
    atencao: 'Algumas escolhas puseram a tua integridade em risco. Verifica antes de usar.',
    critico: 'A tua integridade está em risco. Assume os erros e corrige-os — ainda vais a tempo.'
  },
  tempo: {
    bom: 'Estás a gerir bem o tempo sem sacrificar a qualidade.',
    atencao: 'O tempo está a apertar. A IA pode ajudar como apoio (organizar ideias, resumir), desde que verifiques.',
    critico: 'Quase sem tempo. Planeia melhor: fazer tudo do zero ou rever tudo à última hora tem um custo.'
  },
  reputacao: {
    bom: 'Os colegas e a professora confiam em ti.',
    atencao: 'A tua reputação está estável, mas podes partilhar mais e ser mais transparente.',
    critico: 'A confiança dos outros caiu. Ser transparente e ajudar colegas é a forma de a recuperar.'
  }
}

const pick = (lista) => lista[Math.floor(Math.random() * lista.length)]

const estadoInicial = () => ({
  xp: 0,
  nivel: 'Novato',
  integridade: 100,
  tempo: 100,
  reputacao: 50,
  bossInfluencia: 100,
  insignias: [],
  novasInsignias: [], // fila para o modal de recompensa
  noAtual: 'N01',
  // Estado adicional ao GDD: permite consequências a longo prazo (secção 8.5)
  flags: {},
  contadores: { validacoes: 0, revisoes: 0, declaracoes: 0, partilhas: 0, recusas: 0, correcoes: 0 },
  bossesDerrotados: [],
  historico: [], // percurso: uma entrada por decisão
  inicioCapitulo: { integridade: 100, tempo: 100, reputacao: 50 },
  feedback: null,
  proximo: null,
  final: null
})

export const useGameStore = defineStore('game', {
  state: estadoInicial,
  getters: {
    no: (s) => story.nodes[s.noAtual],
    bossNome() { return story.capitulos[this.no.cap - 1] },
    desafio() { return story.desafios[this.no.cap - 1] },
    alertaCritico: (s) => METRICAS.some((m) => s[m] < 40),

    // Relatório de progresso: o que está a melhorar e o que está a falhar
    relatorio(s) {
      const metricas = METRICAS.map((m) => {
        const estado = estadoDe(s[m])
        const base = s.final ? { integridade: 100, tempo: 100, reputacao: 50 } : s.inicioCapitulo
        const delta = s[m] - base[m]
        return { id: m, valor: s[m], estado, delta, mensagem: MENSAGENS[m][estado] }
      })
      const c = s.contadores
      const fortes = []
      if (c.validacoes) fortes.push(`Verificaste fontes ${c.validacoes} ${c.validacoes === 1 ? 'vez' : 'vezes'}.`)
      if (c.revisoes) fortes.push(`Reviste e reescreveste o trabalho ${c.revisoes} ${c.revisoes === 1 ? 'vez' : 'vezes'}.`)
      if (c.declaracoes) fortes.push('Declaraste o uso de IA na entrega.')
      if (c.partilhas) fortes.push(`Ajudaste colegas ${c.partilhas} ${c.partilhas === 1 ? 'vez' : 'vezes'}.`)
      if (c.correcoes) fortes.push(`Assumiste e corrigiste ${c.correcoes} ${c.correcoes === 1 ? 'erro' : 'erros'}.`)
      if (c.recusas) fortes.push(`Recusaste ${c.recusas} ${c.recusas === 1 ? 'atalho' : 'atalhos'} quando nenhuma opção servia.`)
      if (s.bossesDerrotados.length) fortes.push(`Derrotaste: ${s.bossesDerrotados.join(', ')}.`)

      const melhorar = Object.keys(FLAGS_NEGATIVAS).filter((f) => s.flags[f]).map((f) => FLAGS_NEGATIVAS[f])
      metricas.filter((m) => m.delta < 0 && m.estado !== 'bom').forEach((m) => melhorar.push(`${m.id === 'reputacao' ? 'Reputação' : m.id === 'tempo' ? 'Tempo' : 'Integridade'} a descer neste capítulo (${m.delta}).`))
      const cap = story.nodes[s.noAtual]?.cap || 1
      const passados = story.capitulos.slice(0, s.final ? 4 : cap - 1)
      const falhados = passados.filter((b) => !s.bossesDerrotados.includes(b))
      if (falhados.length) melhorar.push(`Ainda não derrotaste: ${falhados.join(', ')}. Usa as opções que enfraquecem o boss.`)
      if (!c.validacoes) melhorar.push('Ainda não verificaste nenhuma fonte. Experimenta confirmar antes de aceitar.')

      const boas = s.historico.filter((h) => h.tom === 'boa').length
      const resumo = !s.historico.length
        ? 'Ainda não tomaste decisões. O relatório vai-se preenchendo à medida que jogas.'
        : `${boas} de ${s.historico.length} decisões foram boas práticas.`
      return { metricas, fortes, melhorar, resumo }
    },

    // Conselhos personalizados com base no progresso (página de Definições)
    conselhos(s) {
      const c = s.contadores
      const out = []
      if (!s.historico.length) return [{ tipo: 'info', texto: 'Começa a história: os conselhos aparecem à medida que tomas decisões.' }]
      if (s.integridade < 40) out.push({ tipo: 'critico', texto: 'A tua integridade está crítica. Na próxima cena, escolhe verificar ou corrigir — assumir um erro também conta e abre o final «Segunda Oportunidade».' })
      else if (s.integridade < 70) out.push({ tipo: 'atencao', texto: 'Antes de usares um texto ou uma citação da IA, confirma a fonte. É a forma mais rápida de subir a Integridade.' })
      if (s.tempo < 40) out.push({ tipo: 'atencao', texto: 'Estás a gastar muito Tempo. Usar a IA como apoio (organizar ideias, resumir) e depois validar é mais rápido do que fazer tudo do zero.' })
      if (s.reputacao < 60) out.push({ tipo: 'atencao', texto: 'A tua Reputação sobe quando ajudas colegas e és transparente: partilha o teu método e declara o uso de IA.' })
      if (s.flags.fonteFalsa) out.push({ tipo: 'critico', texto: 'Usaste uma citação que não existe. Regra de ouro: se não a encontras numa base de dados ou na biblioteca, não a uses.' })
      if (s.flags.plagio) out.push({ tipo: 'critico', texto: 'Reescrever com outras palavras não torna uma ideia tua. Compreende, escreve com a tua voz e cita a origem.' })
      if (s.flags.ocultouIA) out.push({ tipo: 'critico', texto: 'Esconder o uso de IA acaba por pesar mais tarde. Declarar como a usaste protege a tua reputação.' })
      if (s.flags.copiou) out.push({ tipo: 'atencao', texto: 'Copiar sem validar poupa tempo hoje e custa caro amanhã. Usa o texto da IA só como ponto de partida.' })
      if (!c.recusas) out.push({ tipo: 'info', texto: 'Quando nenhuma opção te parecer certa, experimenta «Nenhuma destas opções»: recusar um atalho também é uma decisão.' })
      if (!c.validacoes) out.push({ tipo: 'info', texto: 'Ainda não verificaste nenhuma fonte. Experimenta confirmar antes de aceitar — vale a insígnia «Detetor de Alucinações».' })
      if (!out.some((o) => o.tipo !== 'info')) out.unshift({ tipo: 'bom', texto: 'Estás a jogar muito bem: validas, assumes e partilhas. Tenta terminar sem nenhum atalho para ganhar «Zero Atalhos».' })
      return out.slice(0, 5)
    },

    // Próxima insígnia a perseguir (para motivar o jogador)
    proximaInsignia(s) {
      const id = Object.keys(story.insignias).find((k) => !s.insignias.includes(k))
      return id ? { id, ...story.insignias[id] } : null
    }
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
    unlockBadge(id) {
      if (!story.insignias[id] || this.insignias.includes(id)) return
      this.insignias.push(id)
      this.novasInsignias.push(id)
    },
    fecharInsignia() { this.novasInsignias.shift() },

    // Avalia as insígnias com regras automáticas (contadores, bosses, fim e final)
    avaliarInsignias(noFim = false) {
      for (const [id, b] of Object.entries(story.insignias)) {
        const r = b.regra || {}
        if (r.tipo === 'contador' && this.contadores[r.chave] >= r.min) this.unlockBadge(id)
        if (r.tipo === 'bosses' && this.bossesDerrotados.length >= r.min) this.unlockBadge(id)
        if (noFim && r.tipo === 'fim' && !r.sem.some((f) => this.flags[f])) this.unlockBadge(id)
        if (noFim && r.tipo === 'final' && this.final === r.valor) this.unlockBadge(id)
      }
    },

    goToNode(id) {
      this.feedback = null
      this.proximo = null
      if (id === 'FIM') return this.terminar()
      this.noAtual = id
      if (this.no.capStart) {
        this.bossInfluencia = 100 // novo capítulo, novo boss
        this.inicioCapitulo = { integridade: this.integridade, tempo: this.tempo, reputacao: this.reputacao }
      }
    },

    choose(escolha) {
      const e = escolha.effects || {}
      this.updateIntegridade(e.integridade || 0)
      this.updateTempo(e.tempo || 0)
      this.updateReputacao(e.reputacao || 0)
      this.updateBossInfluencia(e.boss || 0)
      if (e.xp) this.addXp(e.xp)
      if (e.badge) this.unlockBadge(e.badge)
      for (const k of [].concat(e.count || [])) this.contadores[k] = (this.contadores[k] || 0) + 1
      Object.assign(this.flags, e.set)

      let boss = null
      if (this.no.capEnd && this.bossInfluencia <= 0) {
        this.bossesDerrotados.push(this.bossNome)
        this.addXp(30)
        boss = `Derrotaste ${this.bossNome}! +30 XP`
      }
      this.avaliarInsignias()

      const score = (e.integridade || 0) + (e.reputacao || 0) - (e.boss || 0)
      const tom = escolha.recusa ? 'recusa' : score > 0 ? 'boa' : score < 0 ? 'ma' : 'neutra'
      this.historico.push({ no: this.noAtual, cap: this.no.cap, titulo: this.no.title, escolha: escolha.label, tom: tom === 'recusa' ? 'boa' : tom })

      // next pode ser um id ou uma lista de regras condicionais sobre as flags
      this.proximo = Array.isArray(escolha.next)
        ? escolha.next.find((r) => !r.if || this.flags[r.if]).to
        : escolha.next
      this.feedback = {
        texto: escolha.why,
        boss,
        tom,
        motivacao: this.alertaCritico ? story.motivacao.critico : pick(story.motivacao[tom])
      }
    },

    continuar() { this.goToNode(this.proximo) },

    terminar() {
      const bosses = this.bossesDerrotados.length
      if (this.integridade >= 70 && this.reputacao >= 60 && bosses >= 3) this.final = 'Mestre Ético'
      else if (this.integridade >= 40) this.final = 'Estudante em Recuperação'
      else if (this.contadores.correcoes >= 1) this.final = 'Segunda Oportunidade' // final alternativo
      else this.final = 'Risco Académico'
      this.avaliarInsignias(true)
    },

    reiniciar() { this.$reset() }
  }
})
