<template>
  <div class="page-projets">
    <h1>{{ t('projets.titre') }}</h1>
    <p class="lead">{{ t('projets.lead') }}</p>
    <div class="grid">
      <ProjetCard v-for="p in projetsPublies" :key="p.id" :projet="p" />
    </div>
  </div>
</template>

<script setup>
import { projets } from '@/data/projets.js'
import ProjetCard from '@/components/ProjetCard.vue'
import { t } from '@/i18n/index.js'

const projetsPublies = projets.filter((p) => p.publie)
</script>
