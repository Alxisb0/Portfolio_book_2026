<template>
  <article class="card projet">
    <div v-if="projet.illustration" class="illus-cadre">
      <img class="illus" :src="projet.illustration" :alt="pick(projet, 'illustration_alt')" loading="lazy" />
    </div>
    <p v-if="projet.enCours" class="badge-cours">{{ t('projets.enCours') }}</p>
    <p class="contexte">{{ pick(projet, 'contexte') }}</p>
    <!-- Le lien du titre couvre toute la carte (voir .titre-lien::after) : la carte entière est cliquable. -->
    <h3><router-link :to="'/projets/' + projet.id" class="titre-lien">{{ pick(projet, 'titre') }}</router-link></h3>
    <p>{{ pick(projet, 'resume') || pick(projet, 'description') }}</p>
    <ul class="tags" :aria-label="t('projets.techno')">
      <li v-for="techno in projet.technologies" :key="techno"><TechBadge :nom="techno" /></li>
    </ul>
    <p class="lien"><router-link :to="'/projets/' + projet.id" tabindex="-1" aria-hidden="true">{{ t('projets.voirDetail') }}</router-link></p>
  </article>
</template>

<script setup>
import TechBadge from '@/components/TechBadge.vue'
import { t, pick } from '@/i18n/index.js'

defineProps({
  projet: { type: Object, required: true },
})
</script>

<style scoped>
.projet {
  position: relative;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition: transform 0.25s ease;
}
.contexte { font-size: 0.85rem; color: var(--muted); margin: 0 0 4px; }
.projet p { margin: 0; }
.titre-lien { color: inherit; text-decoration: none; transition: color 0.2s; }
.titre-lien::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 2;
}
.titre-lien:focus-visible { outline: none; }
.projet:has(.titre-lien:focus-visible) { outline: 2px solid var(--accent); outline-offset: 6px; }
.lien {
  margin-top: 12px !important;
  color: var(--accent);
  font-size: 0.92rem;
  transition: transform 0.25s ease;
}
.illus-cadre {
  max-width: 260px;
  margin: 0 0 12px;
  overflow: hidden;
  border: 1px solid var(--border);
}
.illus {
  display: block;
  width: 100%;
  height: auto;
  transition: transform 0.4s ease;
}
.badge-cours {
  align-self: flex-start;
  margin: 0 0 8px !important;
  padding: 1px 8px;
  border: 1px solid var(--accent);
  border-radius: 999px;
  font-size: 0.75rem;
  color: var(--accent);
}

@media (hover: hover) {
  .projet:hover { transform: translateY(-3px); }
  .projet:hover .titre-lien { color: var(--accent); }
  .projet:hover .illus { transform: scale(1.04); }
  .projet:hover .lien { transform: translateX(4px); }
}
@media (prefers-reduced-motion: reduce) {
  .projet, .illus, .lien { transition: none; }
  .projet:hover, .projet:hover .illus, .projet:hover .lien { transform: none; }
}
</style>
