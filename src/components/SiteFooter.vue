<script setup>
import { ref } from 'vue'
import { wedding } from '../config/wedding.js'
import { gsap, useMotion } from '../composables/useMotion.js'
import FamilyContact from './FamilyContact.vue'

const footer = ref(null)

useMotion(footer, (root) => {
  // Ends exactly where the page does, so everything is at rest on the last pixel.
  const whileEntering = { trigger: root, start: 'top bottom', end: 'bottom bottom', scrub: 0.6 }

  gsap.fromTo('.content', { y: 70 }, { y: 0, ease: 'none', scrollTrigger: whileEntering })
  gsap.fromTo(
    '.doorlight',
    { scale: 0.3, opacity: 0 },
    { scale: 1, opacity: 1, ease: 'none', scrollTrigger: whileEntering },
  )
  gsap.from('h2, .family', {
    opacity: 0,
    stagger: 0.25,
    duration: 1.3,
    ease: 'power2.out',
    scrollTrigger: { trigger: root, start: 'top bottom-=60' },
  })
})
</script>

<template>
  <footer ref="footer">
    <div class="doorlight" />
    <div class="content">
      <h2>Two families, one open door</h2>
      <div class="families">
        <FamilyContact side="The bride’s family" :person="wedding.bride" />
        <FamilyContact side="The groom’s family" :person="wedding.groom" />
      </div>
    </div>
  </footer>
</template>

<style scoped>
footer {
  position: relative;
  padding: 28px 16px calc(22px + env(safe-area-inset-bottom));
  overflow: hidden;
  /* Starts in the colour of the palace ground, so the finale has no visible edge. */
  background: linear-gradient(#3e1f18, var(--deep));
  color: var(--greige);
}

.content {
  position: relative;
}

/* Light from the palace doorway. Fades out before every side, or it would draw an edge under the palace. */
.doorlight {
  position: absolute;
  inset: 0;
  width: min(100%, 640px);
  margin: 0 auto;
  background: radial-gradient(closest-side, rgba(232, 160, 110, 0.2), transparent);
}

/* On narrow screens the floating music button would cover the groom's number. */
@media (max-width: 599px) {
  footer {
    padding-bottom: calc(54px + env(safe-area-inset-bottom));
  }
}

h2 {
  font-size: clamp(22px, 6vw, 26px);
  line-height: 1.1;
  color: var(--champagne-text);
}

.families {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 180px));
  justify-content: center;
  margin-top: 14px;
}
</style>
