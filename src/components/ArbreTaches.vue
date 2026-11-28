<template>
  <div class="arbre-defile">
    <svg
      class="arbre-svg"
      :viewBox="`0 0 ${largeur} ${hauteur}`"
      role="img"
      :aria-label="t('arbre.titre')"
    >
      <!-- Lignes guides : relient chaque niveau de l'arbre à sa vue -->
      <line
        v-for="v in vues"
        :key="'g' + v.niveau"
        class="guide"
        :x1="PAD"
        :x2="xVues - 8"
        :y1="yNiveau(v.niveau) + NH / 2"
        :y2="yNiveau(v.niveau) + NH / 2"
      />

      <!-- Liens entre parents et enfants -->
      <path v-for="(d, i) in liens" :key="'l' + i" class="lien" :d="d" />

      <!-- Blocs -->
      <g v-for="n in noeuds" :key="n.nom" :transform="`translate(${n.x - NW / 2}, ${yNiveau(n.niveau)})`">
        <rect class="n-fond" :width="NW" :height="NH" rx="5" />
        <rect class="n-barre" width="4" :height="NH" rx="1" />
        <text class="n-texte" :x="NW / 2 + 2" :y="NH / 2" dominant-baseline="central" text-anchor="middle">{{ pick(n, 'nom') }}</text>
      </g>

      <!-- Vues, alignées sur le niveau qu'elles affichent -->
      <g v-for="v in vues" :key="'v' + v.niveau" :transform="`translate(${xVues}, ${yNiveau(v.niveau) + NH / 2 - hauteurVue(v) / 2})`">
        <rect class="v-fond" :width="LV" :height="hauteurVue(v)" rx="8" />
        <rect class="v-barre" width="4" :height="hauteurVue(v)" rx="1" />
        <text class="v-titre" x="16" y="17">{{ pick(v, 'titre') }}</text>
        <text class="v-texte">
          <tspan v-for="(ligne, i) in lignes(v)" :key="i" x="16" :y="34 + i * 15">{{ ligne }}</tspan>
        </text>
      </g>
    </svg>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { t, pick } from '@/i18n/index.js'

const props = defineProps({
  arbre: { type: Object, required: true },
  vues: { type: Array, default: () => [] },
})

// Dimensions du schéma (unités du viewBox)
const PAD = 12      // marge
const SLOT = 130    // largeur réservée à chaque feuille
const NW = 114      // largeur d'un bloc
const NH = 32       // hauteur d'un bloc
const ROW = 76      // hauteur d'un niveau
const LV = 300      // largeur d'une étiquette de vue

const yNiveau = n => PAD + n * ROW

// Texte d'une vue : une ligne, ou plusieurs lignes données sous forme de liste.
const lignes = v => {
  const texte = pick(v, 'texte')
  return Array.isArray(texte) ? texte : [texte]
}
const hauteurVue = v => 29 + lignes(v).length * 15

// Placement : les feuilles se suivent de gauche à droite, chaque parent est centré sur ses enfants.
const placement = computed(() => {
  const noeuds = []
  const liens = []
  let feuille = 0
  let profondeur = 0
  const placer = (n, niveau) => {
    profondeur = Math.max(profondeur, niveau)
    const enfants = (n.enfants || []).map(e => placer(e, niveau + 1))
    const x = enfants.length
      ? (enfants[0].x + enfants[enfants.length - 1].x) / 2
      : PAD + feuille++ * SLOT + SLOT / 2
    const noeud = { nom: n.nom, nom_en: n.nom_en, niveau, x }
    noeuds.push(noeud)
    if (enfants.length) {
      const bas = yNiveau(niveau) + NH
      const milieu = bas + (ROW - NH) / 2
      liens.push(`M${x},${bas} V${milieu}`)
      if (enfants.length > 1) liens.push(`M${enfants[0].x},${milieu} H${enfants[enfants.length - 1].x}`)
      enfants.forEach(e => liens.push(`M${e.x},${milieu} V${yNiveau(e.niveau)}`))
    }
    return noeud
  }
  placer(props.arbre, 0)
  return { noeuds, liens, feuilles: feuille, profondeur }
})

const noeuds = computed(() => placement.value.noeuds)
const liens = computed(() => placement.value.liens)
const xVues = computed(() => PAD + placement.value.feuilles * SLOT + 28)
const largeur = computed(() => xVues.value + LV + PAD)
const hauteur = computed(() => yNiveau(placement.value.profondeur) + NH + PAD)
</script>

<style scoped>
.arbre-defile {
  overflow-x: auto;
  padding: 4px 0;
}
.arbre-svg {
  display: block;
  width: 100%;
  min-width: 760px;
  height: auto;
  font-family: inherit;
}
.guide {
  stroke: var(--border);
  stroke-width: 1;
  stroke-dasharray: 3 5;
}
.lien {
  fill: none;
  stroke: var(--accent);
  stroke-width: 2;
  stroke-linecap: round;
}
.n-fond {
  fill: color-mix(in srgb, var(--accent) 9%, var(--bg));
  stroke: color-mix(in srgb, var(--accent) 30%, transparent);
  stroke-width: 1;
}
.n-barre,
.v-barre { fill: var(--accent); }
.n-texte {
  fill: var(--text);
  font-size: 12.5px;
  font-weight: 600;
}
.v-fond {
  fill: color-mix(in srgb, var(--text) 4%, var(--bg));
  stroke: var(--border);
  stroke-width: 1;
}
.v-titre {
  fill: var(--accent);
  font-size: 13px;
  font-weight: 700;
}
.v-texte {
  fill: var(--muted);
  font-size: 11.5px;
}
</style>
