<template>
  <div class="layout">
    <a href="#contenu" class="skip-link">{{ t('skip') }}</a>

    <header class="site-header" :class="{ 'entete-cache': enteteCache }" @focusin="enteteCache = false">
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
import { ref, onMounted, onBeforeUnmount, nextTick, watchEffect } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import ThemeToggle from '@/components/ThemeToggle.vue'
import { logos, linkedinPath } from '@/data/logos.js'
import { DESIGN } from '@/design.js'
import { t, pick, locale, toggleLocale } from '@/i18n/index.js'
import { projets } from '@/data/projets.js'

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

// Téléphone : l'en-tête se cache quand on descend dans la page et revient dès qu'on remonte.
// (L'effet n'est visible que sur petit écran : voir .entete-cache dans design-v4.css.)
const enteteCache = ref(false)
let dernierY = 0
function onScroll() {
  const y = window.scrollY
  if (y < 80) enteteCache.value = false
  else if (y > dernierY + 6) enteteCache.value = true
  else if (y < dernierY - 6) enteteCache.value = false
  dernierY = y
}
window.addEventListener('scroll', onScroll, { passive: true })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
router.afterEach(() => { enteteCache.value = false })
onMounted(async () => {
  await router.isReady()
  await nextTick()
  revealPage()
})

// Titre de l'onglet du navigateur (et des résultats de recherche), propre à chaque page.
const PAGES = { '/projets': 'nav.projets', '/competences': 'nav.competences', '/a-propos': 'nav.apropos', '/contact': 'nav.contact' }
watchEffect(() => {
  locale.value // le titre change aussi avec la langue
  const nom = 'Alexis Bollengier'
  const metier = t('titre.metier')
  let titre
  if (route.path === '/') titre = `${nom} — ${metier}`
  else if (PAGES[route.path]) titre = `${t(PAGES[route.path])} · ${nom}, ${metier.charAt(0).toLowerCase() + metier.slice(1)}`
  else if (route.path.startsWith('/projets/')) {
    const p = projets.find(x => x.id === route.params.id)
    titre = `${p ? pick(p, 'titre') : t('notfound.titre')} · ${nom}`
  } else titre = `${t('notfound.titre')} · ${nom}`
  document.title = titre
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
