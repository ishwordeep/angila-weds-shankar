<script setup>
import { ref } from 'vue'
import { gsap, useMotion } from '../composables/useMotion.js'
import DiyaRow from './DiyaRow.vue'
import SectionHeading from './SectionHeading.vue'

defineProps({ moments: { type: Array, required: true } })

// Loose, uneven shapes behind each picture. Every chapter pairs two others than the one its picture is cut to.
const SHAPES = [
  'M120 84C176 50 250 78 286 118C326 160 338 210 318 262C302 306 322 344 270 380C214 414 150 386 100 396C44 404 8 352 16 292C22 248 2 214 22 164C38 122 78 108 120 84Z',
  'M96 96C146 60 196 84 246 76C306 68 340 130 328 188C320 232 344 270 318 322C292 376 232 372 184 396C130 420 62 396 34 342C10 296 30 258 14 210C0 160 48 130 96 96Z',
  'M152 72C214 56 240 96 290 120C340 146 330 210 326 256C322 312 310 372 248 390C196 404 162 380 110 390C52 398 14 350 18 296C22 250 -2 214 20 168C46 116 92 88 152 72Z',
]
const shapeBehind = (index, step) => SHAPES[(index + step) % SHAPES.length]

const story = ref(null)

useMotion(story, () => {
  gsap.utils.toArray('.moment').forEach((moment, index) => {
    const lean = index % 2 ? -1 : 1
    const find = gsap.utils.selector(moment)
    // `moment` itself never moves, so the trigger is measured where the picture will rest.
    gsap
      .timeline({
        // Side by side on wide screens, the photos are laid down one after another.
        delay: (moment.offsetLeft / moment.parentElement.offsetWidth) * 0.5,
        defaults: { ease: 'power3.out' },
        scrollTrigger: { trigger: moment, start: 'top 85%' },
      })
      .from(find('.wash'), { scale: 0.7, opacity: 0, rotation: -30 * lean, transformOrigin: '50% 50%', duration: 1.5 })
      .from(
        find('.thread'),
        { scale: 0.85, opacity: 0, rotation: 24 * lean, transformOrigin: '50% 50%', duration: 1.7 },
        0.1,
      )
      .from(find('img'), { opacity: 0, y: 46, duration: 1.3 }, 0.25)
      .from(find('.words > *'), { opacity: 0, y: 20, stagger: 0.1, duration: 0.9 }, 0.45)
  })
})
</script>

<template>
  <section ref="story" class="section">
    <SectionHeading title="How we became us" tagline="a love story, told slowly" />
    <div class="moments">
      <article v-for="(moment, index) in moments" :key="moment.title" class="moment">
        <figure>
          <div class="picture">
            <svg viewBox="-14 20 368 410" aria-hidden="true">
              <g class="tilt-wash"><path class="wash" :d="shapeBehind(index, 1)" /></g>
              <g class="tilt-thread"><path class="thread" :d="shapeBehind(index, 2)" /></g>
            </svg>
            <img v-bind="moment.photo" width="880" height="980" loading="lazy" />
          </div>
          <figcaption>{{ moment.caption }}</figcaption>
        </figure>
        <div class="words">
          <p class="devanagari nepali" lang="ne">{{ moment.nepaliTitle }}</p>
          <h3>{{ moment.title }}</h3>
          <p class="text">{{ moment.text }}</p>
        </div>
        <!-- More light with every chapter: 3, 5, then 7 lamps. -->
        <DiyaRow class="lamps" :count="3 + index * 2" />
      </article>
    </div>
  </section>
</template>

<style scoped>
.moments {
  display: grid;
  gap: 80px;
  max-width: 1120px;
  margin: 50px auto 0;
  justify-items: center;
}

.moment {
  display: flex;
  flex-direction: column;
  width: min(100%, 360px);
}

/* Level with each other when the chapters sit side by side, however long their texts are. */
.lamps {
  margin-top: auto;
  padding-top: 18px;
}

figure {
  margin: 0;
}

.picture {
  position: relative;
  /* The heads and hands reach out of the shape, so nothing here is clipped. */
  aspect-ratio: 368/410;
}

.picture svg,
img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.picture svg {
  overflow: visible;
}

img {
  filter: drop-shadow(0 16px 18px rgba(20, 6, 3, 0.34));
}

.tilt-wash,
.tilt-thread {
  transform-origin: 170px 236px;
}

.tilt-wash {
  transform: translate(9px, 9px) rotate(22deg) scale(1.03);
}

.tilt-thread {
  transform: rotate(-16deg) scale(1.08);
}

.moment:nth-child(even) .tilt-wash {
  transform: translate(-9px, 9px) rotate(-26deg) scale(1.03);
}

.moment:nth-child(even) .tilt-thread {
  transform: rotate(18deg) scale(1.08);
}

.wash {
  fill: var(--terracotta);
  opacity: 0.8;
}

.thread {
  fill: none;
  stroke: var(--champagne);
  stroke-width: 1.2;
}

figcaption {
  margin-top: 14px;
  font: italic 400 20px var(--serif);
  color: var(--champagne-text);
}

.nepali {
  margin-top: 26px;
  color: var(--champagne-text);
}

h3 {
  font-size: clamp(34px, 9vw, 42px);
}

.text {
  margin-top: 6px;
  font: 400 21px/1.4 var(--serif);
}

@media (min-width: 900px) {
  .moments {
    grid-template-columns: repeat(3, 1fr);
    gap: 48px;
  }
}
</style>
