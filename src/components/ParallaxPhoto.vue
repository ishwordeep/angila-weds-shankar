<script setup>
import { ref } from 'vue'
import { gsap, useMotion } from '../composables/useMotion.js'

defineProps({
  src: { type: String, required: true },
  alt: { type: String, required: true },
  isPriority: { type: Boolean, default: false },
})

const frame = ref(null)

useMotion(frame, (root) => {
  gsap.fromTo(
    'img',
    { yPercent: -6 },
    {
      yPercent: 6,
      ease: 'none',
      // Eased towards the scroll position, because a mouse wheel moves the page in steps.
      scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
    },
  )
})
</script>

<template>
  <div ref="frame" class="frame">
    <img :src="src" :alt="alt" :loading="isPriority ? 'eager' : 'lazy'" :fetchpriority="isPriority ? 'high' : 'auto'" />
  </div>
</template>

<style scoped>
.frame {
  position: relative;
  overflow: hidden;
}

/* Taller than its frame, so the parallax never shows an edge. */
img {
  position: absolute;
  left: 0;
  top: -8%;
  width: 100%;
  height: 116%;
  object-fit: cover;
  object-position: 50% 20%;
}
</style>
