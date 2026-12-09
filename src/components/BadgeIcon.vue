<script setup>
// Ícones das insígnias: traço castanho (como as ilustrações) sobre um disco de cor.
import { computed } from 'vue'
import story from '../data/story.json'

const props = defineProps({
  id: { type: String, required: true },
  size: { type: Number, default: 40 },
  locked: { type: Boolean, default: false }
})
const b = computed(() => story.insignias[props.id] || {})
const PATHS = {
  lupa: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="M14.5 14.5 20 20"/><path d="M8.5 9a2.5 2.5 0 0 1 2-1.5"/>',
  visto: '<circle cx="12" cy="12" r="8"/><path d="m8.5 12.3 2.4 2.4 4.8-5.2"/>',
  pena: '<path d="M19 4c-6 1-10 5-11.5 11.5L6 20"/><path d="M19 4c.5 5-3 9.5-9 11"/><path d="M10.5 10.5h4"/>',
  janela: '<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M12 4v16M5 12h14"/>',
  maos: '<path d="M4 13l3-3 3 2 3-3 3 2 4-4"/><path d="M7 10v7a2 2 0 0 0 2 2h2"/><path d="M17 9v8"/>',
  escudo: '<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z"/><path d="m9 9 6 6M15 9l-6 6"/>',
  'seta-volta': '<path d="M5 10a7 7 0 1 1 1.8 7"/><path d="M5 5v5h5"/>',
  estrela: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>',
  espada: '<path d="M14 4h6v6L10 20l-3-3z"/><path d="m6 14 4 4M4 20l2-2"/>',
  coroa: '<path d="M4 8l4 4 4-6 4 6 4-4-2 10H6z"/><path d="M6 20h12"/>'
}
const svg = computed(() => PATHS[b.value.icone] || PATHS.estrela)
</script>

<template>
  <span class="badge-icon" :class="[`c-${b.cor || 'amber'}`, { locked }]" :style="{ width: size + 'px', height: size + 'px' }" role="img" :aria-label="b.nome + (locked ? ' (bloqueada)' : '')">
    <svg viewBox="0 0 24 24" v-html="svg"></svg>
  </span>
</template>

<style scoped>
.badge-icon { display: inline-grid; place-items: center; border-radius: 50%; border: 2px solid var(--ink); flex: none; box-shadow: 2px 2px 0 var(--ink); }
.badge-icon svg { width: 58%; height: 58%; fill: none; stroke: var(--ink); stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; }
.c-amber { background: var(--amber); }
.c-sage { background: var(--sage); }
.c-sky { background: var(--sky); }
.c-terra { background: var(--terra); }
.c-lilac { background: var(--lilac); }
.locked { background: #e2d9c2; box-shadow: none; border-style: dashed; opacity: .75; }
.locked svg { stroke: var(--ink-soft); }
</style>
