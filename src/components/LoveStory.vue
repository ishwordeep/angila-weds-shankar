<script setup>
import { ref } from 'vue'
import { gsap, useMotion } from '../composables/useMotion.js'
import DiyaRow from './DiyaRow.vue'
import ParallaxPhoto from './ParallaxPhoto.vue'
import SectionHeading from './SectionHeading.vue'

defineProps({ moments: { type: Array, required: true } })

const story = ref(null)

useMotion(story, () => {
  gsap.utils.toArray('.moment').forEach((moment, index) => {
    const lean = index % 2 ? -1 : 1
    const find = gsap.utils.selector(moment)
    // `moment` itself never moves, so the trigger is measured where the photo will rest.
    gsap
      .timeline({
        // Side by side on wide screens, the photos are laid down one after another.
        delay: (moment.offsetLeft / moment.parentElement.offsetWidth) * 0.5,
        defaults: { ease: 'power3.out' },
        scrollTrigger: { trigger: moment, start: 'top 85%' },
      })
      .fromTo(
        find('.polaroid'),
        { rotateX: 16, rotateZ: -4 * lean, y: 60, opacity: 0, transformPerspective: 1100 },
        { rotateX: 0, rotateZ: 1.5 * lean, y: 0, opacity: 1, duration: 1.2 },
      )
      // The picture develops on its paper, like a real polaroid.
      .from(find('img'), { opacity: 0, duration: 1.4, ease: 'power1.inOut' }, 0.15)
      .from(find('.words > *'), { opacity: 0, y: 20, stagger: 0.1, duration: 0.9 }, 0.45)
  })
})
</script>

<template>
  <section ref="story" class="section">
    <SectionHeading title="How we became us" tagline="a love story, told slowly" />
    <div class="moments">
      <article v-for="(moment, index) in moments" :key="moment.title" class="moment">
        <figure class="polaroid">
          <ParallaxPhoto class="photo" v-bind="moment.photo" />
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

.polaroid {
  margin: 0;
  padding: 12px 12px 10px;
  background: var(--paper);
  box-shadow: 0 34px 60px -24px rgba(20, 6, 3, 0.75);
}

.photo {
  aspect-ratio: 4/5;
  border-radius: 160px 160px 2px 2px;
}

.photo::after {
  content: '';
  position: absolute;
  inset: 6px;
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: 154px 154px 0 0;
}

figcaption {
  margin-top: 6px;
  font: italic 400 19px var(--serif);
  color: var(--brown);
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
