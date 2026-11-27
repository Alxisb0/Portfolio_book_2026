<template>
  <div>
    <h1>{{ t('contact.titre') }}</h1>
    <p class="lead">{{ t('contact.lead') }}</p>

    <section>
      <h2>{{ t('contact.form.titre') }}</h2>

      <form class="form" name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" novalidate @submit.prevent="onSubmit">
        <input type="hidden" name="form-name" value="contact" />

        <div class="champ">
          <label for="c-nom">{{ t('contact.form.nom') }}</label>
          <input id="c-nom" v-model.trim="form.nom" name="nom" type="text" autocomplete="name" required
            :aria-invalid="errors.nom ? 'true' : 'false'" :aria-describedby="errors.nom ? 'e-nom' : null" />
          <p v-if="errors.nom" id="e-nom" class="erreur">{{ errors.nom }}</p>
        </div>

        <div class="champ">
          <label for="c-email">{{ t('contact.form.email') }}</label>
          <input id="c-email" v-model.trim="form.email" name="email" type="email" autocomplete="email" required
            :aria-invalid="errors.email ? 'true' : 'false'" :aria-describedby="errors.email ? 'e-email' : null" />
          <p v-if="errors.email" id="e-email" class="erreur">{{ errors.email }}</p>
        </div>

        <div class="champ">
          <label for="c-sujet">{{ t('contact.form.sujet') }}</label>
          <input id="c-sujet" v-model.trim="form.sujet" name="sujet" type="text" />
        </div>

        <div class="champ">
          <label for="c-message">{{ t('contact.form.message') }}</label>
          <textarea id="c-message" v-model.trim="form.message" name="message" rows="6" required
            :aria-invalid="errors.message ? 'true' : 'false'" :aria-describedby="errors.message ? 'e-message' : null"></textarea>
          <p v-if="errors.message" id="e-message" class="erreur">{{ errors.message }}</p>
        </div>

        <!-- Champ piège contre les robots : laissé vide par les humains -->
        <p class="piege" aria-hidden="true">
          <label>{{ t('contact.piege') }} <input v-model="form.bot" name="bot-field" type="text" tabindex="-1" autocomplete="off" /></label>
        </p>

        <div class="actions">
          <button type="submit" class="btn btn-primary" :disabled="status === 'sending'">
            {{ status === 'sending' ? t('contact.form.envoi') : t('contact.form.envoyer') }}
          </button>
          <p class="rgpd">{{ t('contact.form.rgpd') }}</p>
        </div>

        <p role="status" aria-live="polite" class="retour">
          <span v-if="status === 'ok'" class="ok">{{ t('contact.form.ok') }}</span>
          <span v-if="status === 'error'" class="erreur">{{ t('contact.form.erreur') }}</span>
        </p>
      </form>
      <p class="direct">{{ t('contact.directement') }} <a href="mailto:alexisbollengier2@gmail.com">alexisbollengier2@gmail.com</a></p>
    </section>

    <section>
      <h2>{{ t('contact.autres') }}</h2>
      <div class="grid contacts">
        <a class="card contact-card" href="mailto:alexisbollengier2@gmail.com">
          <svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></svg>
          <span><span class="label">{{ t('contact.email') }}</span><span class="valeur">alexisbollengier2@gmail.com</span></span>
        </a>
        <a class="card contact-card" href="https://github.com/Alxisb0" target="_blank" rel="noopener">
          <svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor"><path :d="logos.GitHub.path" /></svg>
          <span><span class="label">{{ t('contact.code') }}</span><span class="valeur">Alxisb0</span></span>
        </a>
        <a class="card contact-card" href="https://www.linkedin.com/in/alexis-bollengier-a3b3a8337/" target="_blank" rel="noopener">
          <svg class="ico ico-linkedin" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path :d="linkedinPath" /></svg>
          <span><span class="label">LinkedIn</span><span class="valeur">Alexis Bollengier</span></span>
        </a>
        <a class="card contact-card" href="/CV_Alexis_BOLLENGIER.pdf" download>
          <svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" /><path d="M12 11v6" /><path d="m9 14 3 3 3-3" /></svg>
          <span><span class="label">{{ t('contact.cv') }}</span><span class="valeur">{{ t('contact.cvTexte') }}</span></span>
        </a>
      </div>
    </section>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { t } from '@/i18n/index.js'
import { logos, linkedinPath } from '@/data/logos.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const form = reactive({ nom: '', email: '', sujet: '', message: '', bot: '' })
const errors = reactive({ nom: '', email: '', message: '' })
const status = ref('idle') // idle | sending | ok | error

function validate() {
  errors.nom = form.nom ? '' : t('contact.form.requis')
  errors.email = !form.email
    ? t('contact.form.requis')
    : EMAIL_RE.test(form.email) ? '' : t('contact.form.emailInvalide')
  errors.message = !form.message
    ? t('contact.form.requis')
    : form.message.length < 10 ? t('contact.form.minMessage') : ''
  return !errors.nom && !errors.email && !errors.message
}

async function onSubmit() {
  status.value = 'idle'
  if (!validate()) {
    document.querySelector('[aria-invalid="true"]')?.focus()
    return
  }
  // Pot de miel : un robot qui remplit ce champ est ignoré sans erreur visible.
  if (form.bot) {
    status.value = 'ok'
    return
  }
  status.value = 'sending'
  try {
    const body = new URLSearchParams({
      'form-name': 'contact',
      nom: form.nom,
      email: form.email,
      sujet: form.sujet,
      message: form.message,
    })
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    })
    if (!res.ok) throw new Error('HTTP ' + res.status)
    Object.assign(form, { nom: '', email: '', sujet: '', message: '' })
    status.value = 'ok'
  } catch (e) {
    status.value = 'error'
  }
}
</script>

<style scoped>
.form { display: grid; gap: 18px; max-width: 620px; }
.champ { display: grid; gap: 6px; }
.champ label { font-weight: 500; font-size: 0.95rem; }
.champ input,
.champ textarea {
  font: inherit;
  color: var(--text);
  background: transparent;
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 10px 12px;
  width: 100%;
  box-sizing: border-box;
}
.champ input:focus-visible,
.champ textarea:focus-visible { outline: 3px solid var(--accent); outline-offset: 1px; }
.champ input[aria-invalid='true'],
.champ textarea[aria-invalid='true'] { border-color: #d92d20; }
.champ textarea { resize: vertical; }
.erreur { margin: 0; font-size: 0.88rem; color: #d92d20; }
.ok { color: var(--accent); }
.piege { position: absolute; left: -9999px; width: 1px; height: 1px; overflow: hidden; }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; }
.btn {
  font: inherit;
  padding: 10px 18px;
  border: 1px solid var(--accent);
  border-radius: 8px;
  background: var(--accent);
  color: var(--bg);
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s;
}
@media (hover: hover) {
  .btn:not(:disabled):hover { transform: translateY(-2px); box-shadow: 0 6px 16px -10px var(--accent); }
}
.btn:disabled { opacity: 0.6; cursor: progress; }
.btn:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
.rgpd { margin: 0; font-size: 0.85rem; color: var(--muted); }
.retour { margin: 0; min-height: 1.4em; }
.direct { margin: 16px 0 0; font-size: 0.95rem; color: var(--muted); }
.contacts { grid-template-columns: repeat(2, minmax(0, 1fr)); }
@media (max-width: 600px) { .contacts { grid-template-columns: 1fr; } }
.contact-card {
  display: flex;
  align-items: center;
  gap: 14px;
  color: var(--text);
  text-decoration: none;
  border-bottom: none !important;
  transition: transform 0.2s ease;
}
.ico {
  width: 26px;
  height: 26px;
  flex-shrink: 0;
  color: var(--muted);
  transition: color 0.2s, transform 0.2s;
}
.ico-linkedin { fill: #0a66c2; }
.label { display: block; font-weight: 600; }
.valeur { display: block; color: var(--accent); font-size: 0.92rem; word-break: break-word; }
@media (hover: hover) {
  .contact-card:hover { transform: translateY(-2px); }
  .contact-card:hover .ico { color: var(--accent); transform: scale(1.08); }
}
@media (prefers-reduced-motion: reduce) {
  .contact-card, .ico, .btn { transition: none; }
  .contact-card:hover, .contact-card:hover .ico, .btn:hover { transform: none; }
}
</style>
