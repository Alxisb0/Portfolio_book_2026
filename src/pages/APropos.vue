<template>
  <div>
    <h1>{{ t('apropos.titre') }}</h1>
    <p class="lead">{{ t('apropos.lead') }}</p>

    <section class="texte">
      <p>{{ t('apropos.p1') }}</p>
      <p>{{ t('apropos.p2') }}</p>
      <p>{{ t('apropos.qualites') }}</p>
      <p>{{ t('apropos.veille') }}</p>
      <p>{{ t('apropos.interets') }}</p>
    </section>

    <section>
      <h2>{{ t('apropos.parcours') }}</h2>
      <h3>{{ t('apropos.experiences') }}</h3>
      <ul class="timeline frise" ref="exp">
        <li v-for="(e, i) in experiences" :key="e.titre + e.lieu" :style="{ '--d': i * 0.25 + 's' }">
          <p class="periode">{{ pick(e, 'periode') }}</p>
          <p class="titre">{{ pick(e, 'titre') }} · {{ e.lieu }}</p>
          <p>{{ pick(e, 'detail') }}</p>
        </li>
      </ul>

      <h3>{{ t('apropos.formation') }}</h3>
      <ul class="timeline frise" ref="form">
        <li v-for="(f, i) in formation" :key="f.titre" :style="{ '--d': i * 0.25 + 's' }">
          <p class="periode">{{ pick(f, 'periode') }}</p>
          <p class="titre">{{ pick(f, 'titre') }} · {{ f.lieu }}</p>
          <p>{{ pick(f, 'detail') }}</p>
        </li>
      </ul>
    </section>

    <section>
      <h2>{{ t('apropos.langues') }}</h2>
      <ul class="liste">
        <li v-for="l in langues" :key="l.langue"><strong>{{ pick(l, 'langue') }}</strong> : {{ pick(l, 'niveau') }}</li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { formation, experiences, langues } from '@/data/parcours.js'
import { t, pick } from '@/i18n/index.js'

const exp = ref(null)
const form = ref(null)
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
let observer = null

onMounted(() => {
  const lists = [exp.value, form.value].filter(Boolean)
  if (reduce) {
    lists.forEach(l => l.classList.add('is-visible'))
    return
  }
  lists.forEach(l => l.classList.add('ready'))
  observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible')
        observer.unobserve(e.target)
      }
    })
  }, { threshold: 0.25 })
  lists.forEach(l => observer.observe(l))
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<style scoped>
.texte p { margin: 0 0 12px; }
.timeline { list-style: none; padding: 0; margin: 0; }
.timeline li { padding: 0 0 24px 24px; position: relative; }
.frise { position: relative; }
.frise::before {
  content: '';
  position: absolute;
  left: 0; top: 6px; bottom: 6px;
  width: 1px;
  background: var(--border);
}
.frise::after {
  content: '';
  position: absolute;
  left: 0; top: 6px; bottom: 6px;
  width: 1px;
  background: var(--accent);
  transform-origin: top;
}
.frise li::before {
  content: '';
  position: absolute;
  left: -4px; top: 6px;
  width: 9px; height: 9px;
  border-radius: 50%;
  background: var(--bg);
  border: 2px solid var(--accent);
  box-sizing: border-box;
}
.frise.ready::after { transform: scaleY(0); transition: transform 1.6s cubic-bezier(0.2, 0.7, 0.2, 1); }
.frise.ready li::before { transform: scale(0); transition: transform 0.45s ease; transition-delay: var(--d, 0s); }
.frise.ready.is-visible::after { transform: scaleY(1); }
.frise.ready.is-visible li::before { transform: scale(1); }
.timeline p { margin: 0; }
.periode { font-size: 0.85rem; color: var(--muted); }
.titre { font-weight: 600; }
.liste { padding-left: 20px; }
</style>
