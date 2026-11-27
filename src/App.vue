<template>
  <div class="layout">
    <a href="#contenu" class="skip-link">{{ t('skip') }}</a>

    <header class="site-header">
      <router-link to="/" class="brand">Alexis Bollengier</router-link>
      <nav class="site-nav" :aria-label="t('navLabel')">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="nav-link"
          :class="{ actif: item.path !== '/' && route.path.startsWith(item.path) }"
        >
          {{ t(item.key) }}
        </router-link>
        <button type="button" class="lang-toggle" :aria-label="t('lang.switch')" @click="toggleLocale">
          {{ t('lang.label') }}
        </button>
        <ThemeToggle />
      </nav>
      <!-- Liens affichés dans la barre latérale du design v3 uniquement -->
      <div class="side-extra">
        <p class="side-lieu">{{ t('side.lieu') }}</p>
        <div class="side-liens">
          <a href="https://github.com/Alxisb0" target="_blank" rel="noopener" aria-label="GitHub">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor"><path :d="logos.GitHub.path" /></svg>
          </a>
          <a href="https://www.linkedin.com/in/alexis-bollengier-a3b3a8337/" target="_blank" rel="noopener" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor"><path :d="linkedinPath" /></svg>
          </a>
          <a href="mailto:alexisbollengier2@gmail.com" :aria-label="t('contact.email')">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></svg>
          </a>
        </div>
      </div>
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
import { useRouter, useRoute } from 'vue-router'
import ThemeToggle from '@/components/ThemeToggle.vue'
import { logos, linkedinPath } from '@/data/logos.js'
import { DESIGN } from '@/design.js'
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

// Design v4 : halo lumineux qui suit la souris sur les cartes.
if (DESIGN === 'v4' && !reduce && window.matchMedia('(hover: hover)').matches) {
  document.addEventListener('pointermove', e => {
    const carte = e.target.closest?.('.card')
    if (!carte) return
    const r = carte.getBoundingClientRect()
    carte.style.setProperty('--mx', e.clientX - r.left + 'px')
    carte.style.setProperty('--my', e.clientY - r.top + 'px')
  }, { passive: true })
}

const router = useRouter()
const route = useRoute()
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
