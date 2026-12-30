<script setup>
import { ref, watch } from 'vue'
import { wedding } from '../config/wedding.js'
import { fullDate } from '../utils/dates.js'
import { gsap, prefersReducedMotion, useMotion } from '../composables/useMotion.js'
import CoupleNames from './CoupleNames.vue'
import GaneshaMark from './GaneshaMark.vue'
import MandalaMark from './MandalaMark.vue'
import ParallaxPhoto from './ParallaxPhoto.vue'

const props = defineProps({ isRevealed: { type: Boolean, required: true } })
const hero = ref(null)

useMotion(hero, (root) => {
  // Measured by hand because the reveal below scales the section while triggers are being set up.
  const whileLeaving = { start: 0, end: () => root.offsetHeight, scrub: 0.6, invalidateOnRefresh: true }

  gsap.fromTo(
    '.arch',
    { rotateY: 0 },
    { rotateY: 10, transformPerspective: 900, ease: 'none', scrollTrigger: whileLeaving },
  )
  // Gone before the greeting card reaches them, so the card never cuts through the names.
  gsap.fromTo(
    '.names',
    { opacity: 1 },
    { opacity: 0, ease: 'power2.in', scrollTrigger: { ...whileLeaving, end: () => root.offsetHeight * 0.7 } },
  )
  // A layer that lags looks far away, and one that runs ahead looks close.
  gsap.utils.toArray('[data-lag]').forEach((layer) => {
    const lag = Number(layer.dataset.lag)
    gsap.fromTo(layer, { y: 0 }, { y: () => lag * root.offsetHeight, ease: 'none', scrollTrigger: { ...whileLeaving } })
  })
})

// Timed to start as the envelope doors swing open in SealedEnvelope.
watch(
  () => props.isRevealed,
  () => {
    if (prefersReducedMotion()) return
    gsap.from(hero.value, { scale: 1.14, duration: 2, ease: 'power3.out', delay: 0.9, clearProps: 'transform' })
    gsap.from(hero.value.querySelectorAll('.layer > *'), {
      opacity: 0,
      y: 36,
      stagger: 0.08,
      duration: 1.1,
      ease: 'power3.out',
      delay: 1.25,
    })
  },
)
</script>

<template>
  <section ref="hero" class="hero">
    <MandalaMark class="mandala" data-lag="0.45" />
    <!-- Each layer lags more than the one above it, so they spread apart and never overlap. -->
    <div class="layer" data-lag="0">
      <GaneshaMark class="ganesha" />
      <p class="devanagari mantra" lang="ne">॥ श्री गणेशाय नमः ॥</p>
    </div>
    <div class="layer" data-lag="0.12">
      <ParallaxPhoto
        class="arch"
        src="img/couple-alive.jpg"
        loop="img/couple-alive.mp4"
        :alt="`${wedding.bride.firstName} and ${wedding.groom.firstName}`"
        is-priority
      />
    </div>
    <div class="layer names" data-lag="0.26">
      <h1><CoupleNames /></h1>
      <p class="label full-names" translate="no">
        <span>{{ wedding.bride.fullName }}</span> · <span>{{ wedding.groom.fullName }}</span>
      </p>
      <p class="date">{{ fullDate(wedding.ceremonyDate) }}</p>
      <p class="label scroll-hint">Scroll down</p>
    </div>
    <div class="near-petals" aria-hidden="true">
      <i class="petal" data-lag="-0.35" />
      <i class="petal" data-lag="-0.6" />
      <i class="petal" data-lag="-0.45" />
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  display: grid;
  align-content: center;
  justify-items: center;
  min-height: 100svh;
  padding: max(56px, env(safe-area-inset-top)) 22px 40px;
  /* Only sideways, so the names can sink behind the greeting card below. */
  overflow-x: clip;
}

.layer {
  display: grid;
  justify-items: center;
}

.mandala {
  /* Centred without a transform, because GSAP owns that one. */
  --size: min(1100px, max(125vw, 90svh));
  position: absolute;
  top: calc(50% - var(--size) / 2);
  left: calc(50% - var(--size) / 2);
  width: var(--size);
  height: var(--size);
  opacity: 0.16;
  will-change: transform;
}

/* Close to the eye, so large and out of focus. Kept at the edges, clear of the words. */
.near-petals i {
  width: 54px;
  height: 74px;
  opacity: 0.6;
  filter: blur(3px);
  will-change: transform;
  pointer-events: none;
}

.near-petals i:nth-child(1) {
  top: 74%;
  left: -26px;
  rotate: 24deg;
}

.near-petals i:nth-child(2) {
  top: 108%;
  right: -22px;
  rotate: -38deg;
}

.near-petals i:nth-child(3) {
  top: 126%;
  left: -18px;
  rotate: 70deg;
}

@media (prefers-reduced-motion: reduce) {
  .near-petals {
    display: none;
  }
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

/* A narrow phone breaks the line between the two names, never after a title. */
.full-names span {
  white-space: nowrap;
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
