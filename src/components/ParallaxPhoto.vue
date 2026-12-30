<script setup>
import { ref } from 'vue'
import { gsap, prefersReducedMotion, useMotion } from '../composables/useMotion.js'

defineProps({
  src: { type: String, required: true },
  alt: { type: String, required: true },
  // A silent loop that starts on the same picture as `src`.
  loop: { type: String, default: '' },
  isPriority: { type: Boolean, default: false },
})

const frame = ref(null)
const isPlaying = ref(false)
const canLoop = !prefersReducedMotion()

useMotion(frame, (root) => {
  gsap.fromTo(
    '.picture',
    { yPercent: -6 },
    {
      yPercent: 6,
      ease: 'none',
      // Eased towards the scroll position, because a mouse wheel moves the page in steps.
      scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
    },
  )
})
</script>

<template>
  <div ref="frame" class="frame">
    <div class="picture">
      <img
        :src="src"
        :alt="alt"
        :loading="isPriority ? 'eager' : 'lazy'"
        :fetchpriority="isPriority ? 'high' : 'auto'"
      />
      <!-- Hidden until it plays, because a phone saving power blocks it and would show a play button. -->
      <video
        v-if="loop && canLoop"
        :class="{ 'is-playing': isPlaying }"
        :src="loop"
        autoplay
        muted
        loop
        playsinline
        disablepictureinpicture
        aria-hidden="true"
        tabindex="-1"
        @playing="isPlaying = true"
      />
    </div>
  </div>
</template>

<style scoped>
.frame {
  position: relative;
  overflow: hidden;
}

/* Taller than its frame, so the parallax never shows an edge. */
.picture {
  position: absolute;
  left: 0;
  top: -8%;
  width: 100%;
  height: 116%;
}

img,
video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 20%;
}

video {
  opacity: 0;
  pointer-events: none;
}

video.is-playing {
  opacity: 1;
}
</style>
