<script setup>
// Relatório de progresso: mostra o que o jogador está a melhorar e o que está a falhar.
import { useGameStore } from '../stores/game'

defineProps({ compacto: { type: Boolean, default: false } })
const g = useGameStore()
const NOMES = { integridade: 'Integridade', tempo: 'Tempo', reputacao: 'Reputação' }
const ESTADO = { bom: 'Bom', atencao: 'Atenção', critico: 'Crítico' }
const seta = (d) => (d > 0 ? `▲ +${d}` : d < 0 ? `▼ ${d}` : '■ 0')
</script>

<template>
  <div class="relatorio">
    <p class="rel-resumo">{{ g.relatorio.resumo }}</p>
    <div class="rel-metricas">
      <div v-for="m in g.relatorio.metricas" :key="m.id" class="rel-metrica" :class="'st-' + m.estado">
        <div class="rel-m-top">
          <b>{{ NOMES[m.id] }}</b>
          <span class="rel-chip"><i></i>{{ ESTADO[m.estado] }}</span>
        </div>
        <div class="rel-m-valor">{{ m.valor }}<small>/100</small> <em :title="'Variação neste capítulo'">{{ seta(m.delta) }}</em></div>
        <p>{{ m.mensagem }}</p>
      </div>
    </div>
    <div class="rel-listas" :class="{ compacto }">
      <div class="rel-lista ok">
        <h3>✓ Estás a melhorar</h3>
        <ul><li v-for="f in g.relatorio.fortes" :key="f">{{ f }}</li><li v-if="!g.relatorio.fortes.length" class="vazio">Ainda nada — as boas práticas aparecem aqui.</li></ul>
      </div>
      <div class="rel-lista ko">
        <h3>! A melhorar</h3>
        <ul><li v-for="f in g.relatorio.melhorar" :key="f">{{ f }}</li><li v-if="!g.relatorio.melhorar.length" class="vazio">Nada a apontar. Continua assim!</li></ul>
      </div>
    </div>
  </div>
</template>
