<template>
  <div>
    <section class="hero">
      <h1 class="type-title" :aria-label="t('typed.nom')">
        <span aria-hidden="true">{{ typed }}</span><span class="caret" :class="{ done: typeDone }" aria-hidden="true"></span>
      </h1>
      <p class="lead">{{ t('accueil.lead') }}</p>
      <div class="actions">
        <router-link to="/projets" class="btn btn-primary">{{ t('accueil.voirProjets') }}</router-link>
        <router-link to="/contact" class="btn">{{ t('accueil.contact') }}</router-link>
      </div>
    </section>

    <section>
      <h2>{{ t('accueil.projetsRecents') }}</h2>
      <div class="grid">
        <ProjetCard v-for="p in projetsPublies.slice(0, 3)" :key="p.id" :projet="p" />
      </div>
      <p class="more"><router-link to="/projets">{{ t('accueil.tousProjets') }}</router-link></p>
    </section>

    <section>
      <h2>{{ t('accueil.ceQueJeFais') }}</h2>
      <div class="grid">
        <div class="card">
          <h3>{{ t('accueil.frontTitre') }}</h3>
          <p>{{ t('accueil.frontTexte') }}</p>
        </div>
        <div class="card">
          <h3>{{ t('accueil.backTitre') }}</h3>
          <p>{{ t('accueil.backTexte') }}</p>
        </div>
        <div class="card">
          <h3>{{ t('accueil.qualiteTitre') }}</h3>
          <p>{{ t('accueil.qualiteTexte') }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { projets } from '@/data/projets.js'
import ProjetCard from '@/components/ProjetCard.vue'
import { t } from '@/i18n/index.js'

const NOM = 'Alexis Bollengier'
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const typed = ref(reduce ? NOM : '')
const typeDone = ref(reduce)

onMounted(() => {
  if (reduce) return
  let i = 0
  const step = () => {
    if (i < NOM.length) {
      typed.value = NOM.slice(0, ++i)
      setTimeout(step, 70 + Math.random() * 60)
    } else {
      typeDone.value = true
    }
  }
  setTimeout(step, 300)
})

const projetsPublies = projets.filter((p) => p.publie)
</script>

<style scoped>
.hero { padding: 16px 0 8px; }
.type-title { min-height: 1.2em; }
.caret {
  display: inline-block;
  width: 3px;
  height: 0.9em;
  margin-left: 4px;
  vertical-align: -0.08em;
  background: var(--accent);
  animation: blink 0.9s steps(1) infinite;
}
.caret.done { animation: none; opacity: 0; transition: opacity 0.6s; }
@keyframes blink { 50% { opacity: 0; } }
.actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 20px; }
.btn {
  display: inline-block;
  padding: 10px 16px;
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--text);
  text-decoration: none;
  background: var(--surface);
}
.btn { transition: transform 0.2s ease, border-color 0.2s, box-shadow 0.2s; }
.btn-primary { background: var(--accent); border-color: var(--accent); color: var(--bg); }
@media (hover: hover) {
  .btn:hover { transform: translateY(-2px); border-color: var(--accent); box-shadow: 0 6px 16px -10px var(--accent); }
}
@media (prefers-reduced-motion: reduce) {
  .btn { transition: none; }
  .btn:hover { transform: none; }
}
.more { margin-top: 16px; }
</style>
