<script setup>
import { computed, ref } from 'vue'
import { gsap, useMotion } from '../composables/useMotion.js'
import MandalaMark from './MandalaMark.vue'

const props = defineProps({
  text: { type: String, required: true },
  hasSilk: { type: Boolean, default: false },
})

const words = computed(() => props.text.split(' '))
const quote = ref(null)

useMotion(quote, (root) => {
  const acrossScreen = { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true }

  gsap.fromTo(
    '.word',
    { opacity: 0.12 },
    {
      opacity: 1,
      stagger: 0.08,
      ease: 'none',
      scrollTrigger: { trigger: root, start: 'top 70%', end: 'center 50%', scrub: true },
    },
  )
  gsap.fromTo(
    '.mandala',
    { rotation: -30, scale: 0.85 },
    { rotation: 40, scale: 1.15, ease: 'none', scrollTrigger: acrossScreen },
  )
  if (props.hasSilk) {
    gsap.fromTo('.silk', { yPercent: 18 }, { yPercent: -18, ease: 'none', scrollTrigger: acrossScreen })
  }
})
</script>

<template>
  <div ref="quote" class="quote">
    <MandalaMark class="mandala" />
    <svg v-if="hasSilk" class="silk" viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden="true">
      <g stroke="url(#silk)" fill="none" stroke-linecap="round">
        <path d="M-20 150C100 60 220 190 340 110S540 40 640 120" stroke-width="30" />
        <path d="M-20 180C120 100 240 200 360 140S560 80 640 150" stroke-width="14" opacity=".7" />
      </g>
    </svg>
    <span class="mark" aria-hidden="true">“</span>
    <p class="line">
      <template v-for="(word, index) in words" :key="index"
        ><span class="word">{{ word }}</span
        >{{ ' ' }}</template
      >
    </p>
  </div>
</template>

<style scoped>
.quote {
  position: relative;
  display: grid;
  place-content: center;
  justify-items: center;
  min-height: 74svh;
  margin: 0;
  padding: 70px 26px 130px;
  overflow: hidden;
}

.mandala {
  --size: min(560px, 130vw);
  position: absolute;
  left: calc(50% - var(--size) / 2);
  top: calc(50% - var(--size) / 2);
  width: var(--size);
  height: var(--size);
  opacity: 0.22;
  pointer-events: none;
}

.silk {
  position: absolute;
  left: -10%;
  bottom: 0;
  width: 120%;
  height: 170px;
  opacity: 0.45;
  pointer-events: none;
}

.silk path {
  animation: sway 9s ease-in-out infinite alternate;
}

.silk path:nth-child(2) {
  animation-duration: 12s;
}

.mark {
  height: 46px;
  font: 300 110px/0.6 var(--serif);
  color: var(--champagne);
}

.line {
  position: relative;
  max-width: 14em;
  margin: 0;
  font: italic 300 clamp(30px, 8.4vw, 52px) / 1.22 var(--serif);
  text-wrap: balance;
}

@keyframes sway {
  to {
    transform: translate(-30px, 14px);
  }
}
</style>
