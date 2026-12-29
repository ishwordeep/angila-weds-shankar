<script setup>
import { ref } from 'vue'
import { gsap, useMotion } from '../composables/useMotion.js'
import SprigDivider from './SprigDivider.vue'

defineProps({
  title: { type: String, required: true },
  nepaliTitle: { type: String, default: '' },
  tagline: { type: String, default: '' },
})

const heading = ref(null)

useMotion(heading, (root) => {
  gsap.from(root.children, {
    opacity: 0,
    y: 30,
    stagger: 0.12,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: { trigger: root, start: 'top 88%' },
  })
})
</script>

<template>
  <header ref="heading">
    <h2>{{ title }}</h2>
    <p v-if="nepaliTitle" class="devanagari nepali" lang="ne">{{ nepaliTitle }}</p>
    <SprigDivider v-else />
    <p v-if="tagline" class="tagline">{{ tagline }}</p>
  </header>
</template>

<style scoped>
h2 {
  font-size: clamp(32px, 9.5vw, 56px);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.nepali {
  margin: 8px 0;
  color: var(--champagne-text);
}
</style>
