<template>
  <div class="not-found">
    <h1>{{ t('notfound.titre') }}</h1>
    <p class="lead">{{ t('notfound.texte') }}</p>
    <p><router-link to="/" class="retour-lien">{{ t('notfound.retour') }}</router-link></p>
  </div>
</template>

<script setup>
import { t } from '@/i18n/index.js'
</script>

<style scoped>
.not-found { padding-top: 40px; }
.retour-lien { display: inline-block; margin-top: 12px; }
</style>
