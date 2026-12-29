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
  </footer>
</template>

<style scoped>
footer {
  position: relative;
  padding: 48px 22px max(48px, env(safe-area-inset-bottom));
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

.pill[aria-pressed='true'] {
  background-color: rgba(217, 177, 142, 0.22);
}
</style>
