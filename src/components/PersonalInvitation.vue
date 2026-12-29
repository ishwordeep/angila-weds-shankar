<script setup>
import { computed, nextTick, onUnmounted, ref } from 'vue'
import { wedding } from '../config/wedding.js'
import { useGuestName } from '../composables/useGuestName.js'
import { gsap, prefersReducedMotion } from '../composables/useMotion.js'
import { dayOfMonth, monthName, time, weekday } from '../utils/dates.js'
import BeadSwag from './BeadSwag.vue'
import GaneshaMark from './GaneshaMark.vue'
import MandalaMark from './MandalaMark.vue'
import SectionHeading from './SectionHeading.vue'
import WaxSeal from './WaxSeal.vue'

const PETAL_COUNT = 34
const PETAL_COLORS = ['#e9c9a6', '#c98a74', '#b8483f', '#e8a24a']

const guestName = useGuestName()
const guest = computed(() => guestName.value || wedding.defaultGuest)
const longestWord = computed(() => Math.max(...guest.value.split(' ').map((word) => word.length)))
const gatefold = ref(null)
const card = ref(null)
const isOpen = ref(false)
let opening

async function showCard() {
  isOpen.value = true
  await nextTick()
  card.value.focus({ preventScroll: true })
}

/** Petals leap out from behind the seal, then float down. Gone before `showCard` removes the cover they sit on. */
function petalBurst(petals) {
  const { random } = gsap.utils
  const reach = Math.min(innerWidth * 0.44, 380)
  return gsap
    .timeline({ defaults: { stagger: { amount: 0.35, from: 'random' } } })
    .set(petals, { opacity: 1, scale: () => random(0.8, 1.7), stagger: 0 }, 0)
    .to(petals, { x: () => random(-reach, reach), duration: 2.7, ease: 'power3.out' }, 0)
    .to(petals, { y: () => random(-300, -60), duration: 0.8, ease: 'power2.out' }, 0)
    .to(petals, { y: () => random(120, 380), duration: 1.9, ease: 'sine.in' }, 0.8)
    .to(
      petals,
      { rotation: () => random(-540, 540), rotationX: () => random(-360, 360), duration: 2.7, ease: 'sine.out' },
      0,
    )
    .to(petals, { opacity: 0, duration: 0.6 }, 2.1)
}

/** Slow on purpose: the seal lifts, the doors part, then the words arrive one after another. */
function open() {
  if (opening) return
  gatefold.value.scrollIntoView({ block: 'center', behavior: prefersReducedMotion() ? 'instant' : 'smooth' })
  if (prefersReducedMotion()) return showCard()

  const find = gsap.utils.selector(gatefold.value)
  opening = gsap
    .timeline({ defaults: { ease: 'power2.inOut' } })
    .to(find('.seal'), { scale: 0.92, duration: 0.3 })
    .to(find('.hint'), { opacity: 0, duration: 0.6 }, 0)
    .to(find('.seal'), { scale: 1.2, y: -36, rotation: -12, opacity: 0, duration: 1.2 }, 0.3)
    .add(petalBurst(find('.petal')), 0.9)
    .to(find('.flap-left'), { rotateY: -100, duration: 3.6 }, 0.9)
    .to(find('.flap-right'), { rotateY: 100, duration: 3.6 }, 0.9)
    .from(find('.card > *'), { opacity: 0, y: 26, duration: 1.5, stagger: 0.24, ease: 'power2.out' }, 2.5)
    .call(showCard, null, 4.5)
}

onUnmounted(() => opening?.kill())
</script>

<template>
  <section class="section">
    <SectionHeading title="Your invitation" tagline="the rest was for everyone, this is for you" />
    <div ref="gatefold" class="gatefold">
      <article ref="card" class="card" tabindex="-1" :inert="!isOpen">
        <header>
          <GaneshaMark class="ganesha" />
          <p class="devanagari accent" lang="ne">॥ सादर निमन्त्रण ॥</p>
        </header>
        <div class="addressee">
          <MandalaMark class="halo" />
          <p class="aside">Dearest</p>
          <p class="guest" translate="no" :style="{ '--longest-word': longestWord, '--name-length': guest.length }">
            {{ guest }}
          </p>
        </div>
        <p class="message">
          There are a few faces we look for in every crowd. On this day, we will be looking for yours.
        </p>
        <BeadSwag class="swag" />
        <div class="days">
          <div v-for="event in wedding.events" :key="event.id" class="day">
            <span class="devanagari accent" lang="ne">{{ event.nepaliTitle }}</span>
            <b class="number">{{ dayOfMonth(event.startsAt) }}</b>
            <span class="when">{{ monthName(event.startsAt) }} · {{ weekday(event.startsAt) }}</span>
            <span>{{ event.invitationTime.label }} {{ time(event.invitationTime.at) }}</span>
          </div>
        </div>
        <p class="from">
          with folded hands,<br />the {{ wedding.bride.family }} and {{ wedding.groom.family }} families
        </p>
      </article>

      <button v-if="!isOpen" class="cover" type="button" :aria-label="`Open the invitation for ${guest}`" @click="open">
        <span class="flap flap-left"><MandalaMark /></span>
        <span class="flap flap-right"><MandalaMark /></span>
        <span class="burst">
          <i
            v-for="n in PETAL_COUNT"
            :key="n"
            class="petal"
            :style="{ '--petal': PETAL_COLORS[n % PETAL_COLORS.length] }"
          />
        </span>
        <span class="seal">
          <WaxSeal>
            <span class="initials" translate="no"
              >{{ wedding.bride.firstName[0] }}&amp;{{ wedding.groom.firstName[0] }}</span
            >
          </WaxSeal>
        </span>
        <span class="hint">
          <span class="for">for {{ guest }}</span>
          <span class="label">Tap to open</span>
        </span>
      </button>
    </div>
  </section>
</template>

<style scoped>
.gatefold {
  position: relative;
  width: min(100%, 420px);
  margin: 40px auto 0;
}

.card {
  position: relative;
  overflow: hidden;
  padding: 34px 0 32px;
  border-radius: 220px 220px 14px 14px;
  background: radial-gradient(ellipse 90% 50% at 50% 24%, #fffdf9, var(--paper) 60%, #f4ebe1);
  color: var(--brown);
  box-shadow: 0 50px 90px -40px rgba(10, 3, 2, 0.9);
}

.card:focus {
  outline: none;
}

.card::before,
.card::after {
  content: '';
  position: absolute;
  z-index: 1;
  inset: 10px;
  border: 1px solid var(--champagne);
  border-radius: 210px 210px 6px 6px;
  pointer-events: none;
}

.card::after {
  inset: 15px;
  border-color: rgba(217, 177, 142, 0.45);
  border-radius: 205px 205px 3px 3px;
}

.accent {
  color: var(--terracotta-text);
}

.ganesha {
  width: 46px;
  height: auto;
  margin: 0 auto 4px;
}

.addressee {
  position: relative;
  padding: 12px 22px 10px;
}

.halo {
  --size: 230px;
  position: absolute;
  left: calc(50% - var(--size) / 2);
  top: calc(50% - var(--size) / 2);
  width: var(--size);
  height: var(--size);
  opacity: 0.3;
}

.halo :deep(use) {
  animation: turn 140s linear infinite;
}

.aside {
  position: relative;
  font: italic 400 19px/1.3 var(--serif);
}

.guest {
  position: relative;
  /* Shrinks for long names, so none is split in two and the card still fits on a phone screen. */
  --by-word: min(148vw / var(--longest-word), 800px / var(--longest-word));
  --on-one-line: min(148vw / var(--name-length), 800px / var(--name-length));
  --on-two-lines: min(36px, 1000px / var(--name-length));
  font: 400 min(50px, 13vw, var(--by-word), max(var(--on-one-line), var(--on-two-lines))) / 1.1 var(--script);
  overflow-wrap: anywhere;
  text-wrap: balance;
}

.message {
  max-width: 17em;
  margin: 0 auto;
  padding-inline: 32px;
  font: 400 19px/1.35 var(--serif);
  text-wrap: balance;
}

.swag {
  width: min(100% - 72px, 290px);
  margin: 8px auto 0;
}

.days {
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin: 0 28px;
}

.day {
  display: grid;
  justify-items: center;
  align-content: start;
  font-size: 14px;
  line-height: 1.4;
  text-wrap: balance;
}

.day + .day {
  border-left: 1px solid var(--champagne);
}

.number {
  font: 300 60px/0.95 var(--serif);
  font-variant-numeric: lining-nums;
}

.when {
  font: 400 17px/1.3 var(--serif);
}

.from {
  margin-top: 20px;
  padding-inline: 24px;
  font: italic 400 19px/1.35 var(--serif);
  color: var(--terracotta-text);
}

.cover {
  --seal-middle: 44%;
  position: absolute;
  inset: 0;
  z-index: 2;
  width: 100%;
  padding: 0;
  border: 0;
  border-radius: 220px 220px 14px 14px;
  background: none;
  color: var(--ivory);
  font: inherit;
  perspective: 1600px;
  cursor: pointer;
}

.flap {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 50%;
  overflow: hidden;
  background: linear-gradient(160deg, #b98472, #8a5243 45%, var(--deep));
  backface-visibility: hidden;
}

.flap::after {
  content: '';
  position: absolute;
  inset: 10px;
  border: 1px solid rgba(217, 177, 142, 0.6);
}

.flap svg {
  --size: 520px;
  position: absolute;
  top: calc(var(--seal-middle) - var(--size) / 2);
  width: var(--size);
  height: var(--size);
  opacity: 0.32;
}

.flap-left {
  left: 0;
  border-radius: 220px 0 0 14px;
  transform-origin: 0 50%;
  box-shadow: inset -1px 0 rgba(217, 177, 142, 0.7);
}

.flap-left::after {
  right: 0;
  border-right: 0;
  border-radius: 210px 0 0 6px;
}

.flap-left svg {
  right: calc(var(--size) / -2);
}

.flap-right {
  right: 0;
  border-radius: 0 220px 14px 0;
  transform-origin: 100% 50%;
}

.flap-right::after {
  left: 0;
  border-left: 0;
  border-radius: 0 210px 6px 0;
}

.flap-right svg {
  left: calc(var(--size) / -2);
}

.seal {
  --seal-size: 116px;
  position: absolute;
  left: calc(50% - var(--seal-size) / 2);
  top: calc(var(--seal-middle) - var(--seal-size) / 2);
}

.burst {
  position: absolute;
  left: 50%;
  top: var(--seal-middle);
}

.burst .petal {
  margin: -8px 0 0 -6px;
  background: linear-gradient(135deg, #f3dcc0, var(--petal) 60%);
  opacity: 0;
}

.initials {
  font: 400 34px/1 var(--script);
}

.hint {
  position: absolute;
  left: 24px;
  right: 24px;
  top: calc(var(--seal-middle) + 88px);
  display: grid;
  gap: 10px;
}

.for {
  font: italic 400 24px/1.3 var(--serif);
  overflow-wrap: anywhere;
}

.hint .label {
  color: var(--champagne-text);
}

/* Phones with their browser bars showing, and small laptops. */
@media (max-height: 700px) {
  .card {
    padding-block: 26px 28px;
  }

  .ganesha {
    width: 38px;
  }

  .message {
    font-size: 18px;
  }

  .number {
    font-size: 52px;
  }
}

@media (max-width: 350px) {
  .message {
    padding-inline: 24px;
    font-size: 17px;
  }

  .days {
    margin-inline: 18px;
  }

  .day {
    font-size: 13px;
  }

  .when {
    font-size: 15px;
  }
}

@keyframes turn {
  to {
    transform: rotate(360deg);
  }
}
</style>
