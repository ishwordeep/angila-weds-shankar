<script setup>
import { ref } from 'vue'
import { gsap, useMotion } from '../composables/useMotion.js'

const card = ref(null)

useMotion(card, (root) => {
  gsap.from(root, {
    y: 70,
    rotateX: 14,
    opacity: 0,
    transformPerspective: 900,
    transformOrigin: '50% 0%',
    duration: 1.2,
    ease: 'power3.out',
    scrollTrigger: { trigger: root, start: 'top 88%' },
  })
  gsap.from('.lace', {
    scale: 0,
    transformOrigin: (index) => (index === 0 ? '0% 0%' : '100% 0%'),
    duration: 1.1,
    ease: 'back.out(1.3)',
    scrollTrigger: { trigger: root, start: 'top 80%' },
  })
})
</script>

<template>
  <article ref="card" class="paper-card">
    <slot name="background" />
    <!-- The mirror sits on the inner svg because GSAP owns the transform of the wrapper. -->
    <span class="lace lace-left" aria-hidden="true"
      ><svg><use href="#lace" /></svg
    ></span>
    <span class="lace lace-right" aria-hidden="true"
      ><svg><use href="#lace" /></svg
    ></span>
    <div class="content"><slot /></div>
  </article>
</template>

<style scoped>
.paper-card {
  --notch: 20px;
  --cut: #0000 var(--notch), #000 calc(var(--notch) + 0.5px);
  position: relative;
  width: min(100% - 32px, 620px);
  margin: 0 auto 64px;
  padding: 72px 24px 44px;
  overflow: hidden;
  background: var(--paper);
  color: var(--brown);
  mask:
    radial-gradient(circle at 0 0, var(--cut)) 0 0 / 51% 51% no-repeat,
    radial-gradient(circle at 100% 0, var(--cut)) 100% 0 / 51% 51% no-repeat,
    radial-gradient(circle at 0 100%, var(--cut)) 0 100% / 51% 51% no-repeat,
    radial-gradient(circle at 100% 100%, var(--cut)) 100% 100% / 51% 51% no-repeat;
}

.paper-card::before {
  content: '';
  position: absolute;
  inset: 12px;
  border: 1px solid var(--hairline);
  pointer-events: none;
}

.content {
  position: relative;
}

.lace {
  position: absolute;
  top: 0;
  width: 88px;
  height: 88px;
  pointer-events: none;
}

.lace svg {
  width: 100%;
  height: 100%;
}

.lace-left {
  left: 0;
}

.lace-right {
  right: 0;
}

.lace-right svg {
  transform: scaleX(-1);
}
</style>
