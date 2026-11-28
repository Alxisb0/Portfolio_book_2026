<template>
  <div>
    <h1>{{ t('comp.titre') }}</h1>
    <p class="lead">{{ t('comp.lead') }}</p>

    <section>
      <SkillsCloud :items="nuage" :categories="categories" />
    </section>

    <section>
      <h2>{{ t('comp.outils') }}</h2>
      <div class="grid">
        <div class="card">
          <h3>{{ t('comp.versionnement') }}</h3>
          <p>Git, GitHub, GitLab</p>
          <p class="detail">{{ t('comp.versionnementTexte') }}</p>
        </div>
        <div class="card">
          <h3>{{ t('comp.environnements') }}</h3>
          <p>VS Code, IntelliJ IDEA, PyCharm, DataGrip</p>
          <p class="detail">{{ t('comp.environnementsTexte') }}</p>
        </div>
        <div class="card">
          <h3>{{ t('comp.conteneurs') }}</h3>
          <p>{{ t('comp.conteneursListe') }}</p>
          <p class="detail">{{ t('comp.conteneursTexte') }}</p>
        </div>
        <div class="card">
          <h3>{{ t('comp.methodes') }}</h3>
          <p>{{ t('comp.methodesListe') }}</p>
          <p class="detail">{{ t('comp.methodesTexte') }}</p>
        </div>
      </div>
    </section>

    <section>
      <h2>{{ t('comp.savoirFaire') }}</h2>
      <ul class="liste">
        <li v-for="s in savoir" :key="s">{{ s }}</li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { nuage, categories, savoirEtre, savoirEtreEn } from '@/data/competences.js'
import SkillsCloud from '@/components/SkillsCloud.vue'
import { t, locale } from '@/i18n/index.js'

const savoir = computed(() => (locale.value === 'en' ? savoirEtreEn : savoirEtre))
</script>

<style scoped>
.liste { padding-left: 20px; }
.detail { margin-top: 6px !important; font-size: 0.9rem; color: var(--muted); }
.liste li { margin-bottom: 6px; }
</style>
