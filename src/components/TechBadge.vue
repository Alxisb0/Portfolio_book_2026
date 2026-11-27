<template>
  <span class="badge">
    <svg
      v-if="logo"
      class="logo"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      :style="{ fill: logo.hex === '000000' ? 'currentColor' : '#' + logo.hex }"
    >
      <path :d="logo.path" />
    </svg>
    <span>{{ nom }}</span>
  </span>
</template>

<script setup>
import { computed } from 'vue'
import { logos } from '@/data/logos.js'

const props = defineProps({
  nom: { type: String, required: true },
})

const logo = computed(() => logos[props.nom] ?? null)
</script>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.85rem;
  color: var(--muted);
}
.logo {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}
</style>
