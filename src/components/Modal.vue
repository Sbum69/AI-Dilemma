<script setup>
defineProps({ titulo: String, kicker: String, largo: Boolean })
const emit = defineEmits(['fechar'])
</script>

<template>
  <div class="modal-bg" @click.self="emit('fechar')">
    <div class="modal" :class="{ largo }" role="dialog" aria-modal="true" :aria-label="titulo">
      <button class="modal-x" aria-label="Fechar" @click="emit('fechar')">✕</button>
      <p v-if="kicker" class="eyebrow"><span></span> {{ kicker }}</p>
      <h2 v-if="titulo" class="modal-title">{{ titulo }}</h2>
      <slot />
    </div>
  </div>
</template>
