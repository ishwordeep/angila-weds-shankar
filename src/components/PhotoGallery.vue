<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { gsap, prefersReducedMotion } from '../composables/useMotion.js'
import SectionHeading from './SectionHeading.vue'

// Three photos or more: one waits on each side of the middle.
const props = defineProps({
  photos: { type: Array, required: true },
  isStill: { type: Boolean, required: true },
})

const REST_SECONDS = 2.4
const GLIDE_SECONDS = 1.8
const EDGE = 1.5

const stage = ref(null)
const isOnScreen = ref(false)
// Counts endlessly in either direction. Whole numbers put a photo exactly in the middle.
const ring = { position: 1 }
const toNearestSide = gsap.utils.wrap(-props.photos.length / 2, props.photos.length / 2)

let drag = null
let observer

/** Turns each photo away by its distance from the middle. It changes sides at the edge, where it has faded out. */
function arrange() {
  ;[...stage.value.children].forEach((photo, index) => {
    const distance = toNearestSide(index - ring.position)
    const depth = Math.min(Math.abs(distance), EDGE)
    const turn = `perspective(800px) rotateY(${-distance * 34}deg) translateZ(${-depth * 70}px)`
    photo.style.transform = `translateX(${distance * 100}%) ${turn}`
    photo.style.opacity = String(depth <= 1 ? 1 - depth * 0.3 : (0.7 * (EDGE - depth)) / (EDGE - 1))
    photo.style.zIndex = String(10 - Math.round(depth * 3))
  })
}

function rest() {
  if (isOnScreen.value && !props.isStill && !prefersReducedMotion()) gsap.delayedCall(REST_SECONDS, showNext)
}

function stop() {
  gsap.killTweensOf(ring)
  gsap.killTweensOf(showNext)
}

function glideTo(position, duration = GLIDE_SECONDS) {
  stop()
  gsap.to(ring, {
    position,
    duration: prefersReducedMotion() ? 0 : duration,
    ease: 'sine.inOut',
    onUpdate: arrange,
    onComplete: rest,
  })
}

const showNext = () => glideTo(Math.round(ring.position) + 1)
const showPrevious = () => glideTo(Math.round(ring.position) - 1)

function startDrag(event) {
  stop()
  stage.value.setPointerCapture(event.pointerId)
  drag = { x: event.clientX, position: ring.position, width: stage.value.firstElementChild.offsetWidth }
}

function followDrag(event) {
  if (!drag) return
  ring.position = drag.position - (event.clientX - drag.x) / drag.width
  arrange()
}

function endDrag() {
  if (!drag) return
  const moved = ring.position - drag.position
  // A short flick is enough to turn to the next photo.
  const target = Math.abs(moved) > 0.12 ? drag.position + Math.sign(moved) * Math.ceil(Math.abs(moved)) : drag.position
  drag = null
  glideTo(Math.round(target), 0.7)
}

watch([isOnScreen, () => props.isStill], () => glideTo(Math.round(ring.position), 0.4))

onMounted(() => {
  arrange()
  observer = new IntersectionObserver(([entry]) => (isOnScreen.value = entry.isIntersecting), { threshold: 0.3 })
  observer.observe(stage.value)
})
onUnmounted(() => {
  observer.disconnect()
  stop()
})
</script>

<template>
  <section class="gallery" aria-label="Photo gallery">
    <SectionHeading title="Light we kept" nepali-title="क्षणहरू" />
    <div
      ref="stage"
      class="stage"
      tabindex="0"
      role="group"
      aria-label="Photos, turn them with the arrow keys"
      @pointerdown="startDrag"
      @pointermove="followDrag"
      @pointerup="endDrag"
      @pointercancel="endDrag"
      @keydown.left.prevent="showPrevious"
      @keydown.right.prevent="showNext"
    >
      <figure v-for="photo in photos" :key="photo.src">
        <img :src="photo.src" :alt="photo.alt" loading="lazy" draggable="false" />
        <figcaption>{{ photo.caption }}</figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.gallery {
  padding: 40px 0 80px;
}

.stage {
  display: grid;
  justify-content: center;
  grid-template-columns: clamp(220px, 24vw, 300px);
  overflow: hidden;
  padding: 34px 0 20px;
  /* Sideways drags turn the photos, while up and down still scrolls the page. */
  touch-action: pan-y;
  user-select: none;
  cursor: grab;
}

.stage:active {
  cursor: grabbing;
}

.stage:focus-visible {
  outline-offset: -3px;
}

figure {
  grid-area: 1 / 1;
  margin: 0;
}

img {
  display: block;
  width: calc(100% - 16px);
  aspect-ratio: 3/4;
  margin: 0 auto;
  border-radius: 999px 999px 8px 8px;
  object-fit: cover;
  object-position: 50% 20%;
  box-shadow:
    0 0 0 5px var(--paper),
    0 0 0 6px var(--champagne),
    0 24px 40px -18px rgba(20, 6, 3, 0.7);
}

figcaption {
  margin-top: 16px;
  font: italic 400 18px var(--serif);
  color: var(--champagne-text);
}
</style>
