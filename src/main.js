import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './assets/main.css'
import './assets/design-v2.css'
import './assets/design-v3.css'
import './assets/design-v4.css'

// Le design actif se choisit dans src/design.js.
import { DESIGN } from './design.js'
document.documentElement.dataset.design = DESIGN
import Accueil from './pages/Accueil.vue'
import Projets from './pages/Projets.vue'
import Competences from './pages/Competences.vue'
import APropos from './pages/APropos.vue'
import Contact from './pages/Contact.vue'
import ProjetDetail from './pages/ProjetDetail.vue'
import NotFound from './pages/NotFound.vue'

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior: () => ({ top: 0 }),
  routes: [
    { path: '/', component: Accueil },
    { path: '/projets', component: Projets },
    { path: '/competences', component: Competences },
    { path: '/a-propos', component: APropos },
    { path: '/projets/:id', component: ProjetDetail },
    { path: '/contact', component: Contact },
    { path: '/:pathMatch(.*)*', component: NotFound },
  ],
})

createApp(App).use(router).mount('#app')
