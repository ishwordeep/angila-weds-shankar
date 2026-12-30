<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { wedding } from '../config/wedding.js'
import { useGuestName } from '../composables/useGuestName.js'
import { gsap, prefersReducedMotion } from '../composables/useMotion.js'
import seal from '../assets/art/seal.svg?raw'
import MandalaMark from './MandalaMark.vue'

const emit = defineEmits(['opening', 'opened'])

const GOLD_DUST_COUNT = 22
const dust = Array.from({ length: GOLD_DUST_COUNT }, () => ({
  left: `${Math.random() * 100}%`,
  '--drift': `${(Math.random() - 0.5) * 80}px`,
  animationDuration: `${7 + Math.random() * 8}s`,
  animationDelay: `${-Math.random() * 12}s`,
}))

const guestName = useGuestName()
const envelope = ref(null)

const label = computed(() => {
  const invitation = `Open the invitation of ${wedding.bride.firstName} and ${wedding.groom.firstName}`
  return guestName.value ? `${invitation}, sealed for ${guestName.value}` : invitation
})

let isOpening = false
let timeline

function open() {
  if (isOpening) return
  isOpening = true
  emit('opening')
  if (prefersReducedMotion()) return emit('opened')

  const find = gsap.utils.selector(envelope.value)
  timeline = gsap
    .timeline({ onComplete: () => emit('opened') })
    .fromTo(find('.ring'), { scale: 0.6, opacity: 0.9 }, { scale: 3.2, opacity: 0, duration: 1.1 }, 0)
    .to(find('.seal'), { scale: 0.9, duration: 0.16 }, 0)
    .to(find('.seal'), { scale: 1.35, y: -50, rotation: -14, opacity: 0, duration: 0.8, ease: 'power3.in' }, 0.16)
    .to(find('.fades'), { y: -24, opacity: 0, duration: 0.6, ease: 'power2.in' }, 0.05)
    .to(find('.mandala'), { scale: 1.5, opacity: 0, duration: 1.4, ease: 'power2.inOut' }, 0.2)
    .to(find('.dust'), { opacity: 0, duration: 1 }, 0.6)
    .to(find('.ribbon-left'), { xPercent: -108, duration: 1.15, ease: 'expo.inOut' }, 0.42)
    .to(find('.ribbon-right'), { xPercent: 108, duration: 1.15, ease: 'expo.inOut' }, 0.42)
    .to(find('.door-left'), { rotateY: -104, xPercent: -6, duration: 1.7, ease: 'power4.inOut' }, 0.78)
    .to(find('.door-right'), { rotateY: 104, xPercent: 6, duration: 1.7, ease: 'power4.inOut' }, 0.78)
}

// Layers drift with the pointer by different amounts, see `translate` in the styles.
function followPointer({ clientX, clientY }) {
  if (prefersReducedMotion()) return
  gsap.to(envelope.value, {
    '--pointer-x': (clientX / innerWidth - 0.5) * 2,
    '--pointer-y': (clientY / innerHeight - 0.5) * 2,
    duration: 0.8,
    overwrite: 'auto',
  })
}

function openOnSwipe(event) {
  event.preventDefault()
  open()
}

onMounted(() => {
  envelope.value.focus({ preventScroll: true })
  // Needs a non-passive listener: it has to stop the page from scrolling underneath.
  envelope.value.addEventListener('touchmove', openOnSwipe, { passive: false })
})
onUnmounted(() => {
  timeline?.kill()
  gsap.killTweensOf(envelope.value)
})
</script>

<template>
  <button
    ref="envelope"
    class="envelope"
    type="button"
    :aria-label="label"
    @click="open"
    @wheel.passive="open"
    @pointermove.passive="followPointer"
  >
    <span class="door door-left" /><span class="door door-right" />
    <MandalaMark class="mandala" />
    <span class="dust"><i v-for="(style, index) in dust" :key="index" :style="style" /></span>
    <span class="ring" />
    <span class="top fades">
      <span class="devanagari" lang="ne">॥ शुभ विवाह ॥</span>
      <span class="initials" translate="no"
        >{{ wedding.bride.firstName[0] }} &amp; {{ wedding.groom.firstName[0] }}</span
      >
    </span>
    <span class="ribbon ribbon-left"><span class="shine" /></span>
    <span class="ribbon ribbon-right"><span class="shine" /></span>
    <span class="seal"><svg viewBox="-38 -38 76 76" aria-hidden="true" v-html="seal" /></span>
    <span class="below fades">
      <template v-if="guestName">
        <span class="sealed-for">sealed for</span>
        <span class="guest" translate="no" :style="{ '--name-length': guestName.length }">{{ guestName }}</span>
      </template>
      <span class="label prompt">Tap to open</span>
    </span>
  </button>
</template>

<style scoped>
.envelope {
  --pointer-x: 0;
  --pointer-y: 0;
  --middle: 46%;
  --seal-size: min(140px, 36vw);
  position: fixed;
  inset: 0;
  z-index: 100;
  width: 100%;
  padding: 0;
  border: 0;
  overflow: hidden;
  background: none;
  color: var(--ivory);
  font: inherit;
  perspective: 1600px;
  cursor: pointer;
}

.envelope:focus-visible {
  outline: none;
}

/* On the seal, because a ring around the full screen would linger while the doors open. */
.envelope:focus-visible .seal {
  outline: 2px solid var(--champagne-text);
  outline-offset: 10px;
}

.envelope > * {
  position: absolute;
}

.door {
  top: 0;
  bottom: 0;
  width: 50.2%;
  background: radial-gradient(ellipse 90% 70% at var(--glow) 50%, #86503f, var(--brown) 55%, var(--deep));
}

.door-left {
  --glow: 100%;
  left: 0;
  transform-origin: 0 50%;
}

.door-right {
  --glow: 0%;
  right: 0;
  transform-origin: 100% 50%;
}

.door::before {
  content: '';
  position: absolute;
  inset: 14px;
  border: 1px solid rgba(217, 177, 142, 0.28);
}

.door-left::before {
  right: 0;
  border-right: 0;
}

.door-right::before {
  left: 0;
  border-left: 0;
}

.mandala {
  --size: min(620px, 150vw);
  left: calc(50% - var(--size) / 2);
  top: calc(var(--middle) - var(--size) / 2);
  width: var(--size);
  height: var(--size);
  opacity: 0.16;
  translate: calc(var(--pointer-x) * -14px) calc(var(--pointer-y) * -10px);
}

.mandala :deep(use) {
  animation: spin 120s linear infinite;
}

.dust {
  inset: 0;
  translate: calc(var(--pointer-x) * 22px) calc(var(--pointer-y) * 15px);
}

.dust i {
  position: absolute;
  bottom: -10px;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: #f2ddb8;
  box-shadow: 0 0 6px #f2ddb8;
  opacity: 0;
  animation: rise linear infinite;
}

.top {
  top: max(34px, env(safe-area-inset-top));
  left: 0;
  right: 0;
  display: grid;
  gap: 4px;
  color: var(--champagne-text);
}

.initials {
  font: 400 34px/1.2 var(--serif);
  letter-spacing: 0.14em;
}

.ribbon {
  top: var(--middle);
  width: 50.5%;
  height: 54px;
  margin-top: -27px;
  background: linear-gradient(#d9c0a4 0%, #fff8ef 42%, #f1e2d0 62%, #cdb193 100%);
  box-shadow: 0 6px 16px rgba(40, 15, 10, 0.35);
}

.ribbon-left {
  left: 0;
}

.ribbon-right {
  right: 0;
}

.ribbon::before,
.ribbon::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  height: 9px;
  background: radial-gradient(circle at 50% 0, #f4e8da 0 4.5px, transparent 5px) 0 0 / 12px 9px repeat-x;
}

.ribbon::before {
  top: -8px;
  transform: scaleY(-1);
}

.ribbon::after {
  bottom: -8px;
}

.shine {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.shine::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: -40%;
  width: 40%;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.75), transparent);
  animation: shine 3.8s ease-in-out infinite;
}

.ribbon-right .shine::before {
  animation-delay: 1.1s;
}

.seal,
.ring {
  left: calc(50% - var(--seal-size) / 2);
  top: calc(var(--middle) - var(--seal-size) / 2);
  width: var(--seal-size);
  height: var(--seal-size);
  border-radius: 50%;
}

.seal {
  translate: calc(var(--pointer-x) * 12px) calc(var(--pointer-y) * 8px);
  filter: drop-shadow(0 12px 14px rgba(30, 10, 6, 0.5));
}

.seal::after {
  content: '';
  position: absolute;
  inset: -6%;
  border: 1px solid rgba(242, 221, 184, 0.55);
  border-radius: 50%;
  animation: halo 2.6s ease-out infinite;
}

.seal svg {
  width: 100%;
  height: 100%;
  overflow: visible;
  animation: float 4.5s ease-in-out infinite alternate;
}

.ring {
  border: 2px solid rgba(242, 221, 184, 0.8);
  opacity: 0;
}

.below {
  top: calc(var(--middle) + var(--seal-size) / 2 + 34px);
  left: 32px;
  right: 32px;
  display: grid;
}

.sealed-for {
  font: italic 400 19px/1.2 var(--serif);
  color: var(--champagne-text);
}

.guest {
  margin: 6px 0 20px;
  /* Shrinks for long names, so the prompt below stays inside the frame on small phones. */
  font: 400 clamp(24px, calc(10vw - var(--name-length) * 0.2px), 52px) / 1.3 var(--script);
  overflow-wrap: anywhere;
  text-wrap: balance;
}

.prompt {
  font-weight: 400;
  letter-spacing: 0.22em;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes rise {
  10% {
    opacity: 0.9;
  }
  85% {
    opacity: 0.5;
  }
  to {
    transform: translate3d(var(--drift), -75vh, 0);
    opacity: 0;
  }
}

@keyframes shine {
  0%,
  30% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(360%);
  }
}

@keyframes halo {
  from {
    transform: scale(0.9);
    opacity: 0.8;
  }
  to {
    transform: scale(1.45);
    opacity: 0;
  }
}

@keyframes float {
  from {
    transform: translateY(-3px) rotate(-1.5deg);
  }
  to {
    transform: translateY(4px) rotate(1.5deg);
  }
}
</style>
