<template>
  <div class="layout">
    <a href="#contenu" class="skip-link">{{ t('skip') }}</a>

    <header class="site-header">
      <router-link to="/" class="brand">Alexis Bollengier</router-link>
      <nav class="site-nav" :aria-label="t('navLabel')">
        <router-link v-for="item in navItems" :key="item.path" :to="item.path" class="nav-link">
          {{ t(item.key) }}
        </router-link>
        <button type="button" class="lang-toggle" :aria-label="t('lang.switch')" @click="toggleLocale">
          {{ t('lang.label') }}
        </button>
        <ThemeToggle />
      </nav>
    </header>

    <main id="contenu" class="content">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in" @after-enter="revealPage">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <footer class="site-footer">
      <p>{{ t('footer') }}</p>
    </footer>
  </div>
</template>

<script setup>
import { onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import ThemeToggle from '@/components/ThemeToggle.vue'
import { t, toggleLocale } from '@/i18n/index.js'

// Apparition douce des sections et des cartes quand elles entrent à l'écran.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
let observer = null

function revealPage() {
  if (reduce || !('IntersectionObserver' in window)) return
  observer?.disconnect()
  observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-in')
        observer.unobserve(e.target)
      }
    })
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' })
  const blocs = document.querySelectorAll('.content section > h2, .content .grid > *, .content .bloc, .content .texte > p')
  blocs.forEach(el => {
    if (el.classList.contains('is-in')) return
    const parent = el.parentElement
    const rang = parent && parent.classList.contains('grid') ? [...parent.children].indexOf(el) : 0
    el.style.setProperty('--rd', Math.min(rang, 4) * 0.08 + 's')
    el.classList.add('reveal')
    observer.observe(el)
  })
}

const router = useRouter()
onMounted(async () => {
  await router.isReady()
  await nextTick()
  revealPage()
})

const navItems = [
  { path: '/', key: 'nav.accueil' },
  { path: '/projets', key: 'nav.projets' },
  { path: '/competences', key: 'nav.competences' },
  { path: '/a-propos', key: 'nav.apropos' },
  { path: '/contact', key: 'nav.contact' },
]
</script>

<style scoped>
.lang-toggle {
  border: none;
  background: none;
  color: var(--muted);
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  padding: 4px 2px;
  cursor: pointer;
}
.lang-toggle:hover { color: var(--text); }
.lang-toggle:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
</style>
