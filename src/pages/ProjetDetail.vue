<template>
  <article v-if="projet" class="detail">
    <p class="retour"><router-link to="/projets">{{ t('detail.retour') }}</router-link></p>
    <p class="contexte">{{ pick(projet, 'contexte') }}</p>
    <p v-if="projet.enCours" class="badge-cours">{{ t('projets.enCours') }}</p>
    <h1>{{ pick(projet, 'titre') }}</h1>
    <p class="lead">{{ pick(projet, 'description') }}</p>

    <ul class="tags" :aria-label="t('detail.technos')">
      <li v-for="techno in projet.technologies" :key="techno"><TechBadge :nom="techno" /></li>
    </ul>

    <section class="bloc">
      <h2>{{ t('detail.captures') }}</h2>
      <div v-if="captures.length" class="captures">
        <figure v-for="(c, i) in captures" :key="i">
          <img :src="c.src" :alt="pick(c, 'alt')" loading="lazy" />
          <figcaption class="legende"><span class="num">{{ t('detail.figure') }} {{ i + 1 }}.</span> {{ pick(c, 'legende') }}</figcaption>
        </figure>
      </div>
      <p v-else class="vide">{{ t('detail.capturesAVenir') }}</p>
    </section>

    <section v-if="features.length" class="bloc">
      <h2>{{ projet.fonctionnalitesPrevues ? t('detail.fonctionnalitesPrevues') : t('detail.fonctionnalites') }}</h2>
      <ul class="liste">
        <li v-for="f in features" :key="f">{{ f }}</li>
      </ul>
    </section>

    <section v-if="pick(projet, 'architecture')" class="bloc">
      <h2>{{ t('detail.architecture') }}</h2>
      <p>{{ pick(projet, 'architecture') }}</p>
    </section>

    <section v-if="pick(projet, 'defis')" class="bloc">
      <h2>{{ t('detail.defis') }}</h2>
      <p>{{ pick(projet, 'defis') }}</p>
    </section>

    <section v-if="pick(projet, 'role')" class="bloc">
      <h2>{{ t('detail.role') }}</h2>
      <p>{{ pick(projet, 'role') }}</p>
    </section>

    <section v-if="projet.code || projet.demo" class="bloc">
      <h2>{{ t('detail.liens') }}</h2>
      <ul class="liste">
        <li v-if="projet.code"><a :href="projet.code" target="_blank" rel="noopener">{{ t('detail.code') }}</a></li>
        <li v-if="projet.demo"><a :href="projet.demo" target="_blank" rel="noopener">{{ t('detail.demo') }}</a></li>
      </ul>
    </section>
  </article>

  <div v-else>
    <p>{{ t('detail.introuvable') }}</p>
    <p><router-link to="/projets">{{ t('detail.retour') }}</router-link></p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { projets } from '@/data/projets.js'
import TechBadge from '@/components/TechBadge.vue'
import { t, pick, locale } from '@/i18n/index.js'

const route = useRoute()
const projet = computed(() => projets.find((p) => p.id === route.params.id) || null)
const captures = computed(() => projet.value?.captures || [])
const features = computed(() => {
  const p = projet.value
  if (!p) return []
  return locale.value === 'en' && p.fonctionnalites_en?.length ? p.fonctionnalites_en : p.fonctionnalites || []
})
</script>

<style scoped>
.retour { font-size: 0.9rem; margin: 0 0 8px; }
.contexte { font-size: 0.85rem; color: var(--muted); margin: 0 0 4px; }
.bloc { margin-top: 40px; }
.bloc p { margin: 0; }
.captures { display: grid; gap: 20px; }
.captures img {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid var(--border);
}
.vide { color: var(--muted); }
.legende { margin: 8px 0 0; font-size: 0.88rem; color: var(--muted); }
.legende .num { font-weight: 600; color: var(--text); }
.captures figure { margin: 0; }
.badge-cours {
  display: inline-block;
  margin: 0 0 8px;
  padding: 1px 8px;
  border: 1px solid var(--accent);
  border-radius: 999px;
  font-size: 0.75rem;
  color: var(--accent);
}
.liste { padding-left: 20px; }
.liste li { margin-bottom: 6px; }
</style>
