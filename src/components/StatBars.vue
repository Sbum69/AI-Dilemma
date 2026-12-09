<script setup>
import { computed } from 'vue'
import { useGameStore, estadoDe } from '../stores/game'
import story from '../data/story.json'
import BadgeIcon from './BadgeIcon.vue'

const emit = defineEmits(['relatorio'])
const g = useGameStore()
const ESTADO = { bom: 'Bom', atencao: 'Atenção', critico: 'Crítico' }
const barras = computed(() => [
  { nome: 'Integridade', v: g.integridade, icon: '✦' },
  { nome: 'Tempo', v: g.tempo, icon: '◷' },
  { nome: 'Reputação', v: g.reputacao, icon: '♧' }
].map((b) => ({ ...b, estado: estadoDe(b.v) })))
const nextLevel = computed(() => story.patentes.find(p => p.xp > g.xp)?.xp ?? story.patentes.at(-1)?.xp ?? 100)
const currentLevel = computed(() => [...story.patentes].reverse().find(p => g.xp >= p.xp)?.xp ?? 0)
const xpProgress = computed(() => Math.max(0, Math.min(100, ((g.xp - currentLevel.value) / Math.max(1, nextLevel.value - currentLevel.value)) * 100)))
const total = Object.keys(story.insignias).length
</script>
<template>
  <section class="stats-card" aria-label="Estado do jogador">
    <div class="stats-main">
      <div v-for="b in barras" :key="b.nome" class="stat-item">
        <div class="stat-head"><span><i>{{ b.icon }}</i>{{ b.nome }}</span><b>{{ b.v }}<small>/100</small></b></div>
        <div class="bar" role="meter" :aria-label="b.nome" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="b.v"><i :class="'st-' + b.estado" :style="{ width: b.v + '%' }"></i></div>
        <span class="stat-state" :class="'st-' + b.estado"><i></i>{{ ESTADO[b.estado] }}</span>
      </div>
    </div>
    <div class="xp-card">
      <div class="xp-head"><span>✧ {{ g.nivel }}</span><b>{{ g.xp }} XP</b></div>
      <div class="bar xp-bar" role="meter" aria-label="Progresso de XP" aria-valuemin="0" :aria-valuemax="nextLevel" :aria-valuenow="g.xp"><i :style="{ width: xpProgress + '%' }"></i></div>
      <div class="xp-foot"><span>INSÍGNIAS</span><span>{{ g.insignias.length }}/{{ total }}</span></div>
      <div class="badge-row">
        <BadgeIcon v-for="id in g.insignias" :key="id" :id="id" :size="26" :title="story.insignias[id].nome" />
        <span v-if="!g.insignias.length" class="badge-empty">As tuas conquistas aparecem aqui</span>
      </div>
      <button class="report-btn" @click="emit('relatorio')">Ver relatório de progresso →</button>
    </div>
  </section>
</template>
