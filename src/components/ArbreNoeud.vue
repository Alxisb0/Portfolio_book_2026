<template>
  <li class="noeud" role="treeitem" :aria-expanded="noeud.enfants?.length ? 'true' : undefined">
    <span class="etiquette" :class="'niv-' + noeud.niveau">
      <span class="nom">{{ noeud.nom }}</span>
      <span class="niveau">{{ t('arbre.' + noeud.niveau) }}</span>
    </span>
    <ul v-if="noeud.enfants?.length" role="group">
      <ArbreNoeud v-for="e in noeud.enfants" :key="e.nom" :noeud="e" />
    </ul>
  </li>
</template>

<script setup>
import { t } from '@/i18n/index.js'

defineOptions({ name: 'ArbreNoeud' })
defineProps({
  noeud: { type: Object, required: true },
})
</script>

<style scoped>
.noeud { position: relative; }
.noeud ul { list-style: none; margin: 0; padding: 0 0 0 26px; }
.noeud ul > .noeud { padding-top: 8px; }
/* Traits de l'arbre : un trait vertical le long des frères, un trait horizontal vers chaque nœud */
.noeud ul > .noeud::before {
  content: '';
  position: absolute;
  left: -14px;
  top: 0;
  bottom: 0;
  border-left: 2px solid var(--accent);
  opacity: 0.55;
}
.noeud ul > .noeud:last-child::before { bottom: auto; height: 25px; }
.noeud ul > .noeud::after {
  content: '';
  position: absolute;
  left: -14px;
  top: 24px;
  width: 12px;
  border-top: 2px solid var(--accent);
  opacity: 0.55;
}
.etiquette {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  padding: 5px 10px;
  border: 1px solid var(--border);
  border-left: 3px solid var(--accent);
  border-radius: 6px;
  font-size: 0.86rem;
  transition: border-color 0.2s, transform 0.2s;
}
.etiquette:hover { border-color: var(--accent); transform: translateX(2px); }
.nom { font-weight: 600; }
.niveau {
  font-size: 0.68rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--muted);
}
@media (prefers-reduced-motion: reduce) {
  .etiquette { transition: none; }
  .etiquette:hover { transform: none; }
}
</style>
