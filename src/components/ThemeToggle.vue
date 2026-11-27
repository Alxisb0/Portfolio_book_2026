<template>
  <button
    type="button"
    class="theme-toggle"
    :aria-label="isDark ? t('theme.toLight') : t('theme.toDark')"
    :title="isDark ? t('theme.toLight') : t('theme.toDark')"
    @click="toggle"
  >
    <svg v-if="isDark" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
    <svg v-else viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  </button>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { t } from '@/i18n/index.js'

const KEY = 'theme'
const isDark = ref(false)

function systemDark() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function apply(theme) {
  document.documentElement.dataset.theme = theme
  isDark.value = theme === 'dark'
}

function toggle() {
  const next = isDark.value ? 'light' : 'dark'
  apply(next)
  try { localStorage.setItem(KEY, next) } catch (e) { /* stockage indisponible : le choix vaut pour la visite */ }
}

onMounted(() => {
  let saved = null
  try { saved = localStorage.getItem(KEY) } catch (e) { saved = null }
  apply(saved || (systemDark() ? 'dark' : 'light'))
})
</script>

<style scoped>
.theme-toggle {
  display: inline-grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border: none;
  background: none;
  color: var(--muted);
  padding: 0;
  cursor: pointer;
}
.theme-toggle:hover { color: var(--text); }
.theme-toggle:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
.theme-toggle svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
