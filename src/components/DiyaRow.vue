<script setup>
import { ref } from 'vue'
import { gsap, useMotion } from '../composables/useMotion.js'

defineProps({ count: { type: Number, required: true } })

const row = ref(null)

useMotion(row, (root) => {
  const eachInTurn = { stagger: 0.32 }
  gsap
    .timeline({ scrollTrigger: { trigger: root, start: 'top 82%' } })
    .from('.flame', { scale: 0, transformOrigin: '50% 100%', duration: 0.7, ease: 'back.out(2.2)', ...eachInTurn }, 0)
    .from(
      '.glow',
      { scale: 0.2, opacity: 0, transformOrigin: '50% 50%', duration: 1.3, ease: 'power2.out', ...eachInTurn },
      0.1,
    )
})
</script>

<template>
  <div ref="row" class="row" aria-hidden="true">
    <svg v-for="lamp in count" :key="lamp" viewBox="-40 -62 80 84">
      <circle class="glow" cy="-22" r="38" fill="url(#gGlow)" />
      <path d="M-32 0C-26 18 26 18 32 0Z" fill="#A67564" />
      <path d="M-32 0Q0 8 32 0" fill="none" stroke="#EBD0B2" stroke-width="2" />
      <!-- GSAP lights the outer group, CSS flickers the inner one. -->
      <g class="flame">
        <g class="flicker" :style="{ animationDelay: `${lamp * -0.37}s` }">
          <path d="M0-40C9-27 10-12 0-3C-10-12-9-27 0-40Z" fill="#E3A872" />
          <path d="M0-29C5-21 5-12 0-7C-5-12-5-21 0-29Z" fill="#FFF7E8" />
        </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.row {
  display: flex;
  justify-content: center;
}

svg {
  width: 46px;
  overflow: visible;
}

.flicker {
  transform-box: fill-box;
  transform-origin: 50% 100%;
  animation: flicker 1.3s ease-in-out infinite alternate;
}

@keyframes flicker {
  50% {
    transform: scale(0.94, 1.08) skewX(3deg);
  }
  100% {
    transform: scale(1.04, 0.96) skewX(-3deg);
  }
}
</style>
