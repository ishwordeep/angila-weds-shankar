<script setup>
import { ref } from 'vue'
import { useCountdown } from '../composables/useCountdown.js'
import { gsap, useMotion } from '../composables/useMotion.js'
import { fullDate, time } from '../utils/dates.js'
import mandala from '../assets/art/countdown-mandala.svg?raw'
import PaperCard from './PaperCard.vue'

const props = defineProps({
  ceremonyAt: { type: String, required: true },
  ceremonyDate: { type: Object, required: true },
})

const { units, isOver } = useCountdown(props.ceremonyAt)
const countdown = ref(null)

useMotion(countdown, (root) => {
  gsap.to('.mandala-rings', {
    rotation: 120,
    svgOrigin: '0 0',
    ease: 'none',
    scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true },
  })
  gsap.from('.unit', {
    rotateY: -90,
    opacity: 0,
    stagger: 0.12,
    duration: 1,
    ease: 'back.out(1.4)',
    scrollTrigger: { trigger: '.units', start: 'top 85%' },
  })
})
</script>

<template>
  <div ref="countdown">
    <PaperCard>
      <template #background>
        <svg class="mandala" viewBox="-200 -200 400 400" aria-hidden="true" v-html="mandala" />
      </template>
      <p class="label accent">We were never patient</p>
      <h2>So we count the days</h2>
      <div v-show="!isOver" class="units" role="timer">
        <div v-for="unit in units" :key="unit.label" class="unit">
          <b>{{ unit.value }}</b>
          <span class="label accent">{{ unit.label }}</span>
        </div>
      </div>
      <p v-if="isOver" class="celebration">The day came, and we stopped counting. Thank you for being part of it.</p>
      <p v-else class="label accent until">
        until it all begins<br />{{ time(ceremonyAt) }} · {{ fullDate(ceremonyDate) }}
      </p>
    </PaperCard>
  </div>
</template>

<style scoped>
.mandala {
  position: absolute;
  inset: 50% auto auto 50%;
  width: 720px;
  height: 720px;
  margin: -360px 0 0 -360px;
  opacity: 0.18;
  pointer-events: none;
}

.accent {
  color: var(--terracotta-text);
}

h2 {
  margin-top: 8px;
  font-size: clamp(32px, 9vw, 48px);
}

.units {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  max-width: 440px;
  margin: 24px auto 0;
}

.unit {
  padding: 18px 2px 10px;
  border: 1px solid rgba(166, 117, 100, 0.45);
  border-radius: 70px 70px 6px 6px;
  background: rgba(251, 250, 248, 0.8);
}

.unit b {
  display: block;
  font: 300 clamp(32px, 9.6vw, 46px) / 1 var(--serif);
  font-variant-numeric: lining-nums tabular-nums;
}

.unit .label {
  letter-spacing: 0.08em;
}

.celebration {
  margin-top: 20px;
  font: 400 22px/1.4 var(--serif);
}

.until {
  margin-top: 18px;
}
</style>
