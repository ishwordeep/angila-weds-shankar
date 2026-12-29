<script setup>
import { wedding } from '../config/wedding.js'
import { prefersReducedMotion } from '../composables/useMotion.js'
import FamilyContact from './FamilyContact.vue'

const isStill = defineModel('isStill', { type: Boolean, required: true })

function backToTop() {
  scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'instant' : 'smooth' })
}
</script>

<template>
  <footer>
    <h2>Two families, one open door</h2>
    <FamilyContact :person="wedding.bride" />
    <FamilyContact :person="wedding.groom" />
    <div class="actions">
      <button class="pill" type="button" @click="backToTop">Back to the beginning</button>
      <button class="pill" type="button" :aria-pressed="isStill" @click="isStill = !isStill">Pause motion</button>
    </div>
    <p class="credit">
      Music: <a href="https://incompetech.com" target="_blank" rel="noopener">“Canon in D for Two Harps”</a> by Kevin
      MacLeod, edited,
      <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>
    </p>
  </footer>
</template>

<style scoped>
footer {
  position: relative;
  /* Room at the end for the music button, which floats over the corner. */
  padding: 48px 22px calc(76px + env(safe-area-inset-bottom));
  background: var(--deep);
  color: var(--greige);
}

h2 {
  margin-bottom: 8px;
  font-size: 26px;
  color: var(--champagne-text);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-top: 24px;
}

.credit {
  margin-top: 26px;
  font-size: 13px;
}

.credit a {
  color: inherit;
  text-underline-offset: 3px;
}

.pill[aria-pressed='true'] {
  background-color: rgba(217, 177, 142, 0.22);
}
</style>
