<script setup>
import { ref, watch } from 'vue'
import { wedding } from '../config/wedding.js'
import { dottedDate } from '../utils/dates.js'
import { gsap, prefersReducedMotion, useMotion } from '../composables/useMotion.js'
import CoupleNames from './CoupleNames.vue'
import GaneshaMark from './GaneshaMark.vue'
import ParallaxPhoto from './ParallaxPhoto.vue'

const props = defineProps({ isRevealed: { type: Boolean, required: true } })
const hero = ref(null)

useMotion(hero, (root) => {
  gsap.fromTo(
    '.arch',
    { rotateY: 0 },
    {
      rotateY: 10,
      transformPerspective: 900,
      ease: 'none',
      scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: 0.6 },
    },
  )
})

// Timed to start as the envelope doors swing open in SealedEnvelope.
watch(
  () => props.isRevealed,
  () => {
    if (prefersReducedMotion()) return
    gsap.from(hero.value, { scale: 1.14, duration: 2, ease: 'power3.out', delay: 0.9, clearProps: 'transform' })
    gsap.from(hero.value.children, { opacity: 0, y: 36, stagger: 0.08, duration: 1.1, ease: 'power3.out', delay: 1.25 })
  },
)
</script>

<template>
  <section ref="hero" class="hero">
    <GaneshaMark class="ganesha" />
    <p class="devanagari mantra" lang="ne">॥ श्री गणेशाय नमः ॥</p>
    <ParallaxPhoto
      class="arch"
      src="img/couple-paint.jpg"
      :alt="`${wedding.bride.firstName} and ${wedding.groom.firstName}`"
      is-priority
    />
    <h1><CoupleNames /></h1>
    <p class="label full-names" translate="no">{{ wedding.bride.fullName }} · {{ wedding.groom.fullName }}</p>
    <p class="date">{{ dottedDate(wedding.ceremonyAt) }}</p>
    <p class="label scroll-hint">Scroll down</p>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  align-content: center;
  justify-items: center;
  min-height: 100svh;
  padding: max(56px, env(safe-area-inset-top)) 22px 40px;
}

.ganesha {
  width: 66px;
  height: auto;
}

.mantra {
  margin-top: 6px;
  font-size: 15px;
  color: var(--champagne);
}

.arch {
  /* Sized from both axes so the names and date stay on the first screen of short phones. */
  width: min(76vw, 300px, 36svh);
  aspect-ratio: 3/4;
  margin-top: 22px;
  border-radius: 999px 999px 14px 14px;
  background: var(--ivory);
  box-shadow:
    0 0 0 6px var(--brown),
    0 0 0 7px var(--champagne),
    0 0 0 13px var(--brown),
    0 0 0 14px rgba(217, 177, 142, 0.5),
    0 30px 60px rgba(30, 10, 6, 0.5);
}

h1 {
  margin-top: 30px;
  font-size: clamp(34px, 10vw, 46px);
  line-height: 1;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

h1 :deep(.ampersand) {
  display: inline-block;
  margin: 0 0.12em;
  color: var(--champagne);
  text-transform: none;
  vertical-align: -0.06em;
}

h1 :deep(.groom) {
  display: block;
}

.full-names {
  margin-top: 10px;
  letter-spacing: 0.16em;
  color: var(--greige);
}

.date {
  margin-top: 14px;
  font-size: 15px;
  font-weight: 400;
  letter-spacing: 0.2em;
  color: var(--champagne);
}

.scroll-hint {
  margin-top: 26px;
  font-size: 11px;
  letter-spacing: 0.24em;
  opacity: 0.85;
}

.scroll-hint::after {
  content: '';
  display: block;
  width: 9px;
  height: 9px;
  margin: 6px auto 0;
  border: solid currentColor;
  border-width: 0 1px 1px 0;
  transform: rotate(45deg);
  animation: bob 1.8s ease-in-out infinite;
}

/* Phones with their browser bars showing: keeps the names and date on the first screen. */
@media (max-height: 760px) {
  .hero {
    padding-block: max(20px, env(safe-area-inset-top)) 20px;
  }

  .ganesha {
    width: 50px;
  }

  h1 {
    margin-top: 26px;
  }
}

@keyframes bob {
  50% {
    transform: translateY(6px) rotate(45deg);
  }
}
</style>
