<template>
  <div>
    <!-- Accueil en tuiles (design v4) -->
    <section v-if="design === 'v4'" class="bento" :aria-label="t('typed.nom')">
      <div class="card tuile tuile-hero">
        <p class="eyebrow">{{ t('accueil.eyebrow') }}</p>
        <h1 class="type-title" :aria-label="t('typed.nom')">
          <span aria-hidden="true">{{ typed }}</span><span class="caret" :class="{ done: typeDone }" aria-hidden="true"></span>
        </h1>
        <p class="lead">{{ t('accueil.lead') }}</p>
        <div class="actions">
          <router-link to="/projets" class="btn btn-primary">{{ t('accueil.voirProjets') }}</router-link>
          <router-link to="/contact" class="btn">{{ t('accueil.contact') }}</router-link>
        </div>
      </div>
      <div class="card tuile tuile-actu">
        <p class="tuile-label">{{ t('bento.actuellement') }}</p>
        <p class="tuile-texte">{{ t('bento.formation') }}</p>
      </div>
      <div class="card tuile tuile-stack">
        <p class="tuile-label">{{ t('bento.stack') }}</p>
        <ul class="stack">
          <li v-for="nom in STACK" :key="nom" :title="nom">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" :style="{ fill: logos[nom].hex === '000000' ? 'currentColor' : '#' + logos[nom].hex }"><path :d="logos[nom].path" /></svg>
            <span>{{ nom }}</span>
          </li>
        </ul>
      </div>
      <router-link to="/contact" class="card tuile tuile-contact">
        <p class="tuile-label">{{ t('nav.contact') }}</p>
        <p class="tuile-texte">{{ t('bento.contactTitre') }}</p>
        <span class="tuile-fleche" aria-hidden="true">→</span>
      </router-link>
    </section>

    <section v-else class="hero">
      <p class="eyebrow">{{ t('accueil.eyebrow') }}</p>
      <h1 class="type-title" :aria-label="t('typed.nom')">
        <span aria-hidden="true">{{ typed }}</span><span class="caret" :class="{ done: typeDone }" aria-hidden="true"></span>
      </h1>
      <p class="lead">{{ t('accueil.lead') }}</p>
      <div class="actions">
        <router-link to="/projets" class="btn btn-primary">{{ t('accueil.voirProjets') }}</router-link>
        <router-link to="/contact" class="btn">{{ t('accueil.contact') }}</router-link>
      </div>
    </section>

    <!-- Bandeau défilant des technologies (design v3 uniquement) -->
    <div v-if="design !== 'v4'" class="marquee" aria-hidden="true">
      <div class="marquee-track">
        <span v-for="(m, i) in bandeau" :key="i" class="marquee-item">{{ m }}</span>
      </div>
    </div>

    <!-- Projets récents : masqués dans le design v4 (la page Projets suffit) -->
    <section v-if="design !== 'v4'">
      <h2>{{ t('accueil.projetsRecents') }}</h2>
      <div class="grid projets-recents">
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
import { DESIGN as design } from '@/design.js'
import { logos } from '@/data/logos.js'

// Technologies affichées dans la tuile « Ma boîte à outils » (design v4).
const STACK = ['Vue.js', 'JavaScript', 'Node.js', 'Python', 'Docker', 'Git', 'MySQL', 'Linux']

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

// Technologies du bandeau défilant, répétées deux fois pour une boucle sans saut.
const TECHNOS = ['Vue.js', 'JavaScript', 'Java', 'Python', 'Node.js', 'SQL', 'Docker', 'Git', 'Symfony', 'PHP', 'MongoDB', 'Linux']
const bandeau = [...TECHNOS, ...TECHNOS]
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
