<template>
  <div class="skills-cloud">
    <div class="filters" role="group" :aria-label="t('comp.filtrer')">
      <button
        v-for="c in allFilters"
        :key="c.id"
        type="button"
        class="filter"
        :class="{ active: filter === c.id }"
        :aria-pressed="filter === c.id ? 'true' : 'false'"
        @click="filter = c.id"
      >
        <span v-if="c.color" class="dot" :style="{ background: c.color }" aria-hidden="true"></span>
        {{ c.label }}
      </button>
    </div>

    <!-- Version liste : mobile, préférence "réduire les animations" -->
    <ul v-if="!useSphere" class="flat-list">
      <li v-for="it in items" :key="it.label" :class="{ dim: isDim(it), hot: isHot(it) }">
        <TechBadge :nom="it.label" />
      </li>
    </ul>

    <!-- Version sphère : ordinateur -->
    <div
      v-else
      ref="stage"
      class="stage"
      aria-hidden="true"
      @pointerdown="onDown"
      @pointermove="onMove"
      @pointerup="onUp"
      @pointercancel="onUp"
    >
      <span
        v-for="it in items"
        :key="it.label"
        class="tag"
        :class="{ hot: isHot(it), dimmed: isDim(it) }"
        :style="{ '--c': colorOf(it.cat), fontSize: sizeOf(it.weight) }"
      >
        <svg
          v-if="logoOf(it.label)"
          class="tlogo"
          viewBox="0 0 24 24"
          aria-hidden="true"
          focusable="false"
          :style="{ fill: fillOf(logoOf(it.label)) }"
        ><path :d="logoOf(it.label).path" /></svg>
        <span>{{ it.label }}</span>
      </span>
    </div>

    <!-- Liste accessible pour les lecteurs d'écran, quelle que soit la version -->
    <ul class="sr-only">
      <li v-for="it in items" :key="'sr-' + it.label">{{ it.label }}, {{ labelOf(it.cat) }}</li>
    </ul>

    <p v-if="useSphere" class="hint">{{ t('comp.glisser') }}</p>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import TechBadge from '@/components/TechBadge.vue'
import { logos } from '@/data/logos.js'
import { t, pick } from '@/i18n/index.js'

const props = defineProps({
  items: { type: Array, required: true },
  categories: { type: Array, required: true },
})

const allFilters = computed(() => [
  { id: 'all', label: t('comp.tout'), color: null },
  ...props.categories.map(c => ({ ...c, label: pick(c, 'label') })),
])

const filter = ref('all')
const useSphere = ref(false)
const stage = ref(null)

let points = []
let R = 200
let stageW = 0
let stageH = 0
let raf = 0
let visible = true
let observer = null
let angX = -0.2
let angY = 0
let velX = 0
let velY = 0.0022
let dragging = false
let lastX = 0
let lastY = 0

const sizeOf = w => ({ 3: '0.82rem', 2: '0.76rem', 1: '0.7rem' })[w] || '0.76rem'
const colorOf = cat => props.categories.find(c => c.id === cat)?.color || 'var(--accent)'
const labelOf = cat => {
  const c = props.categories.find(c => c.id === cat)
  return c ? pick(c, 'label') : ''
}
const isDim = it => filter.value !== 'all' && it.cat !== filter.value
const isHot = it => filter.value === 'all' || it.cat === filter.value
const logoOf = label => logos[label] ?? null
const fillOf = logo => (logo.hex === '000000' ? 'currentColor' : '#' + logo.hex)

function decideMode() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  useSphere.value = !reduce && window.innerWidth >= 640
}

function measure() {
  if (!stage.value) return
  stageW = stage.value.clientWidth
  stageH = stage.value.clientHeight
  R = Math.max(130, Math.min(stageW * 0.36, stageH * 0.42, 280))
}

// Répartition régulière sur une sphère (spirale de Fibonacci).
function buildPoints() {
  const els = Array.from(stage.value.querySelectorAll('.tag'))
  const n = els.length
  points = els.map((el, i) => {
    const phi = Math.acos(-1 + (2 * i + 1) / n)
    const theta = Math.sqrt(n * Math.PI) * phi
    return {
      el,
      cat: props.items[i].cat,
      x: Math.cos(theta) * Math.sin(phi),
      y: Math.sin(theta) * Math.sin(phi),
      z: Math.cos(phi),
    }
  })
}

async function init() {
  await nextTick()
  if (!stage.value) return
  measure()
  buildPoints()
}

function frame() {
  raf = requestAnimationFrame(frame)
  if (!visible || !useSphere.value || !stage.value || points.length === 0) return

  if (!dragging) {
    angY += velY
    angX += velX
    velY += (0.0022 - velY) * 0.03
    velX += (0 - velX) * 0.03
  }
  angX = Math.max(-0.7, Math.min(0.7, angX))

  const cx = stageW / 2
  const cy = stageH / 2
  const f = R * 2.4
  const cY = Math.cos(angY), sY = Math.sin(angY)
  const cX = Math.cos(angX), sX = Math.sin(angX)

  for (const p of points) {
    const x1 = p.x * cY - p.z * sY
    const z1 = p.x * sY + p.z * cY
    const y2 = p.y * cX - z1 * sX
    const z2 = p.y * sX + z1 * cX
    const X = x1 * R
    const Y = y2 * R * 0.8
    const Z = z2 * R
    const s = f / (f + Z)

    p.el.style.transform = `translate(${(cx + X * s).toFixed(1)}px, ${(cy + Y * s).toFixed(1)}px) translate(-50%, -50%) scale(${s.toFixed(3)})`
    p.el.style.zIndex = Math.round(s * 100)

    const depth = (z2 + 1) / 2
    let op
    if (filter.value === 'all') {
      op = 0.9 + 0.1 * depth
    } else if (isDim(p)) {
      op = 0.08
    } else {
      op = 0.85 + 0.15 * depth
    }
    p.el.style.opacity = op.toFixed(3)
  }
}

function onDown(e) {
  dragging = true
  lastX = e.clientX
  lastY = e.clientY
  stage.value.setPointerCapture(e.pointerId)
}

function onMove(e) {
  if (!dragging) return
  const dx = e.clientX - lastX
  const dy = e.clientY - lastY
  lastX = e.clientX
  lastY = e.clientY
  angY += dx * 0.005
  angX -= dy * 0.005
  velY = dx * 0.002
  velX = -dy * 0.002
}

function onUp() {
  dragging = false
}

function onResize() {
  const was = useSphere.value
  decideMode()
  if (useSphere.value) {
    if (was) measure()
    else init()
  }
}

watch(useSphere, v => { if (v) init() })

onMounted(() => {
  decideMode()
  if (useSphere.value) init()
  window.addEventListener('resize', onResize, { passive: true })
  observer = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { rootMargin: '100px 0px' })
  if (stage.value) observer.observe(stage.value)
  raf = requestAnimationFrame(frame)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  observer?.disconnect()
  window.removeEventListener('resize', onResize)
})
</script>

<style scoped>
.skills-cloud { display: flex; flex-direction: column; gap: 16px; }

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
}
.filter {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--muted);
  font: inherit;
  font-size: 0.85rem;
  cursor: pointer;
}
.filter.active {
  color: var(--text);
  border-color: var(--accent);
  background: var(--accent-soft);
}
.filter:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
.dot { width: 8px; height: 8px; border-radius: 50%; }

.stage {
  position: relative;
  height: 560px;
  width: 100%;
  cursor: grab;
  touch-action: none;
  user-select: none;
}
.stage:active { cursor: grabbing; }

.tag {
  position: absolute;
  left: 0;
  top: 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
  transition: filter 0.3s, box-shadow 0.3s;
  padding: 4px 12px;
  border-radius: 999px;
  font-weight: 500;
  color: var(--text);
  border: 1px solid color-mix(in srgb, var(--c) 50%, transparent);
  background: color-mix(in srgb, var(--c) 14%, var(--surface));
  will-change: transform, opacity;
}
.tlogo {
  width: 1em;
  height: 1em;
  flex-shrink: 0;
}
.tag.hot {
  background: color-mix(in srgb, var(--c) 10%, var(--surface));
  border-color: var(--c);
  color: var(--text);
  box-shadow: 0 0 8px -3px color-mix(in srgb, var(--c) 50%, transparent);
}
.tag.dimmed {
  filter: grayscale(1);
}


.flat-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
}
.flat-list li { transition: opacity 0.3s, filter 0.3s; }
.flat-list li.dim { opacity: 0.08; filter: grayscale(1); }
.flat-list li {
  display: inline-flex;
  padding: 4px 12px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface);
  white-space: nowrap;
}
.flat-list li.dim { opacity: 0.12; }
.flat-list li.hot {
  opacity: 1;
  border-color: var(--accent);
  box-shadow: 0 0 10px -2px color-mix(in srgb, var(--accent) 60%, transparent);
}

.hint {
  margin: 0;
  text-align: center;
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
</style>
