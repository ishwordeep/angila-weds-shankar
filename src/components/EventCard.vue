<script setup>
import { nextTick, ref } from 'vue'
import { gsap, useMotion } from '../composables/useMotion.js'
import { fullDate, time, weekday } from '../utils/dates.js'
import WaxSeal from './WaxSeal.vue'
import { mapLink } from '../utils/links.js'

const props = defineProps({
  event: { type: Object, required: true },
  artwork: { type: String, required: true },
  swingsFrom: { type: String, required: true },
})

const card = ref(null)
const detailsButton = ref(null)
const returnButton = ref(null)
const isTurned = ref(false)

async function turn() {
  isTurned.value = !isTurned.value
  // The face that turns away becomes inert, so focus has to follow the card.
  await nextTick()
  const visibleButton = isTurned.value ? returnButton : detailsButton
  visibleButton.value.focus({ preventScroll: true })
}

useMotion(card, (root) => {
  // Only the outer element is animated here: the flip needs `.sheet`'s transform for itself.
  gsap.from(root, {
    rotateY: props.swingsFrom === 'left' ? -28 : 28,
    rotateX: 12,
    transformPerspective: 1400,
    ease: 'none',
    scrollTrigger: { trigger: root, start: 'top bottom', end: 'center 55%', scrub: 0.5 },
  })
  // Rest the flames and lights while the card is off screen, to spare phone batteries.
  const observer = new IntersectionObserver(([entry]) => root.toggleAttribute('data-resting', !entry.isIntersecting))
  observer.observe(root)
  return () => observer.disconnect()
})
</script>

<template>
  <article ref="card" class="event-card">
    <div class="sheet" :class="{ 'is-turned': isTurned }">
      <div class="face front" :inert="isTurned">
        <svg class="artwork" viewBox="0 0 300 250" aria-hidden="true" v-html="artwork" />
        <p class="devanagari nepali" lang="ne">{{ event.nepaliTitle }}</p>
        <h3>{{ event.title }}</h3>
        <div class="facts">
          <p>{{ weekday(event.startsAt) }} · {{ fullDate(event.date) }}</p>
          <p>{{ time(event.startsAt) }}</p>
          <p class="place">{{ event.venue }}</p>
        </div>
        <button ref="detailsButton" class="turn" type="button" @click="turn">
          <WaxSeal class="turn-seal">
            <svg class="lotus" viewBox="56 1 48 28" aria-hidden="true">
              <path d="M80 3C88 10 88 20 80 27C72 20 72 10 80 3Z" />
              <path d="M80 27C70 25 62 19 58 11C70 11 77 18 80 27ZM80 27C90 25 98 19 102 11C90 11 83 18 80 27Z" />
            </svg>
          </WaxSeal>
          <span class="turn-hint">find the way</span>
        </button>
      </div>

      <div class="face back" :inert="!isTurned">
        <h3>{{ event.title }}</h3>
        <dl>
          <div>
            <dt>Starts at</dt>
            <dd>{{ time(event.startsAt) }}</dd>
          </div>
          <div>
            <dt>{{ event.venueLabel }}</dt>
            <dd>{{ event.venue }}</dd>
          </div>
        </dl>
        <p class="links">
          <a class="pill" :href="mapLink(event.venue)" target="_blank" rel="noopener">Open map</a>
        </p>
        <button ref="returnButton" class="turn turn-back" type="button" aria-label="Turn back" @click="turn">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9H15A5 5 0 0 1 15 19H9M8 5L4 9L8 13" /></svg>
        </button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.sheet {
  display: grid;
  height: 100%;
  transform-style: preserve-3d;
  transform: perspective(1400px);
  transition: transform 1.1s cubic-bezier(0.2, 0.75, 0.2, 1);
}

.sheet.is-turned {
  transform: perspective(1400px) rotateY(180deg);
}

/* Both faces share one grid cell, so the card grows to fit whichever is taller. */
.face {
  position: relative;
  grid-area: 1 / 1;
  display: grid;
  align-content: start;
  justify-items: center;
  overflow: hidden;
  border-radius: 190px 190px 14px 14px;
  box-shadow: 0 34px 60px -26px rgba(20, 6, 3, 0.8);
  backface-visibility: hidden;
}

.face::after {
  content: '';
  position: absolute;
  inset: 10px;
  border: 1px solid var(--hairline);
  border-radius: 182px 182px 8px 8px;
  pointer-events: none;
}

.front {
  /* The flexible rows share spare height when the back needs a taller card. */
  grid-template-rows: auto 1fr auto auto 1fr;
  align-content: stretch;
  padding-bottom: 34px;
  background: var(--paper);
  color: var(--brown);
}

.artwork {
  width: 100%;
  height: auto;
  aspect-ratio: 300 / 250;
}

.nepali {
  align-self: end;
  margin-top: 12px;
  color: var(--terracotta-text);
}

h3 {
  font-size: clamp(38px, 11vw, 50px);
}

.facts {
  padding: 0 20px;
  text-wrap: balance;
}

.place {
  font: italic 400 19px/1.35 var(--serif);
  color: var(--terracotta-text);
}

.turn {
  align-self: start;
  display: grid;
  justify-items: center;
  gap: 8px;
  margin-top: 16px;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  cursor: pointer;
}

.turn-seal {
  --seal-size: 58px;
  transition: scale 0.4s cubic-bezier(0.2, 0.75, 0.2, 1);
}

.turn:hover .turn-seal {
  scale: 1.08;
}

.turn:active .turn-seal {
  scale: 0.94;
}

.lotus {
  width: 52%;
  fill: currentColor;
}

.turn-hint {
  font: italic 400 17px/1.3 var(--serif);
  color: var(--terracotta-text);
}

.turn-back {
  place-items: center;
  width: 44px;
  height: 44px;
  color: var(--champagne-text);
}

.turn-back svg {
  width: 24px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* The whole card is the tap target, while the button stays the one real control. */
.turn::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
}

.back {
  align-content: center;
  padding: 72px 24px 30px;
  background: linear-gradient(160deg, #7e4637, var(--deep));
  transform: rotateY(180deg);
}

.back h3 {
  font-size: 34px;
  color: var(--champagne-text);
}

dl {
  display: grid;
  gap: 8px;
  margin: 14px 0 18px;
}

dt {
  font: italic 400 17px/1.4 var(--serif);
  color: var(--champagne-text);
}

dd {
  margin: 0;
}

.links {
  position: relative;
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.links .pill {
  padding-inline: 14px;
  letter-spacing: 0.06em;
}

[data-resting] :deep(*) {
  animation-play-state: paused !important;
}

.artwork :deep(.flm) {
  transform-box: fill-box;
  transform-origin: 50% 100%;
  animation: flicker 1.3s ease-in-out infinite alternate;
}

.artwork :deep(.bulb) {
  animation: twinkle 1.8s ease-in-out infinite alternate;
}

.artwork :deep(.smk) {
  transform-box: fill-box;
  transform-origin: 50% 100%;
  animation: smoke 4s ease-in-out infinite alternate;
}

.artwork :deep(.bnl),
.artwork :deep(.bnr) {
  transform-box: fill-box;
  transform-origin: 50% 100%;
  animation: bamboo 5s ease-in-out infinite alternate;
}

.artwork :deep(.bnr) {
  animation-delay: -2.5s;
}

.artwork :deep(.mgs) {
  transform-box: fill-box;
  transform-origin: 50% 0;
  animation: garland 4.5s ease-in-out infinite alternate;
}

.artwork :deep(.chandelier) {
  transform-origin: 150px 0;
  animation: chandelier 3s ease-in-out infinite alternate;
}

@keyframes flicker {
  50% {
    transform: scale(0.94, 1.08) skewX(3deg);
  }
  100% {
    transform: scale(1.04, 0.96) skewX(-3deg);
  }
}

@keyframes twinkle {
  from {
    opacity: 0.25;
  }
}

@keyframes smoke {
  to {
    transform: translate(4px, -6px) scaleX(1.15);
    opacity: 0.6;
  }
}

@keyframes bamboo {
  to {
    transform: rotate(1.6deg);
  }
}

@keyframes garland {
  to {
    transform: skewX(2deg);
  }
}

@keyframes chandelier {
  from {
    transform: rotate(-2deg);
  }
  to {
    transform: rotate(2deg);
  }
}
</style>
