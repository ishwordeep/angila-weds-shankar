<script setup>
import { ref } from 'vue'
import { wedding } from '../config/wedding.js'
import { gsap, useMotion } from '../composables/useMotion.js'
import { dottedDate } from '../utils/dates.js'
import sky from '../assets/art/finale-sky.svg?raw'
import lanterns from '../assets/art/finale-lanterns.svg?raw'
import palace from '../assets/art/finale-palace.svg?raw'
import garland from '../assets/art/finale-garland.svg?raw'
import CoupleNames from './CoupleNames.vue'

const finale = ref(null)

useMotion(finale, (root) => {
  const whileHeld = { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true }
  const layer = { transformOrigin: '50% 100%', ease: 'none', scrollTrigger: whileHeld }

  gsap.fromTo('.sky', { yPercent: 12 }, { ...layer, yPercent: -14 })
  gsap.fromTo('.palace', { yPercent: 8, scale: 1.08 }, { ...layer, yPercent: 0, scale: 1 })
  gsap.fromTo('.garland', { scale: 1 }, { ...layer, transformOrigin: '50% 0%', scale: 1.06 })
  gsap.utils.toArray('.sl').forEach((lantern) => {
    const depth = Number(lantern.dataset.d)
    gsap.fromTo(lantern, { y: depth * 200 }, { y: depth * -360, ease: 'none', scrollTrigger: whileHeld })
  })
  gsap.from('.words > *', {
    opacity: 0,
    y: 40,
    stagger: 0.15,
    duration: 1.4,
    ease: 'power3.out',
    scrollTrigger: { trigger: root, start: 'top 40%' },
  })
})

const scene = { viewBox: '0 0 1600 1000', 'aria-hidden': 'true' }
</script>

<template>
  <section ref="finale" class="finale">
    <div class="stage">
      <svg class="sky" v-bind="scene" preserveAspectRatio="xMidYMax slice" v-html="sky" />
      <svg class="lanterns" v-bind="scene" preserveAspectRatio="xMidYMax slice" v-html="lanterns" />
      <svg class="palace" v-bind="scene" preserveAspectRatio="xMidYMax slice" v-html="palace" />
      <svg class="garland" v-bind="scene" preserveAspectRatio="xMidYMin slice" v-html="garland" />
      <div class="words">
        <p class="tagline">
          We have done nothing to deserve this much love. We can only light a fire and ask you to stand near it.
        </p>
        <p class="names"><CoupleNames /></p>
        <p class="date">{{ dottedDate(wedding.ceremonyAt) }}</p>
        <p class="devanagari" lang="ne">शुभ विवाह</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.finale {
  height: 200svh;
  background: linear-gradient(transparent 0%, #6b3a2e 30%, #8e5442 56%, #c8936f 82%, #e8c9a0 100%);
}

.stage {
  position: sticky;
  top: 0;
  height: 100svh;
  overflow: hidden;
}

.stage svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.lanterns {
  /* Lanterns fade before they rise behind the names. */
  mask-image: linear-gradient(transparent 40%, #000 58%);
}

.words {
  container-type: inline-size;
  position: absolute;
  top: 13svh;
  left: 50%;
  /* Clears the bead strands, which hang at the same share of the screen height. */
  width: min(64vw, 30svh);
  translate: -50%;
}

.words::before {
  content: '';
  position: absolute;
  inset: -30% -40%;
  z-index: -1;
  background: radial-gradient(closest-side, rgba(60, 25, 18, 0.7), transparent);
}

.names {
  margin-top: 12px;
  font: 400 min(14cqw, 84px) / 1.1 var(--script);
  white-space: nowrap;
}

.date {
  margin-top: 12px;
  font: 400 clamp(24px, 6.6vw, 34px) var(--serif);
  letter-spacing: 0.06em;
  white-space: nowrap;
}

.words .devanagari {
  color: var(--champagne-text);
}

@media (min-aspect-ratio: 1/1) {
  .garland :deep(.strand-left) {
    transform: translateX(-200px);
  }

  .garland :deep(.strand-right) {
    transform: translateX(200px);
  }

  .words {
    width: min(64vw, 68svh);
  }
}
</style>
